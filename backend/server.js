const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const XLSX = require("xlsx");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../frontend")));

const dataDir = path.join(__dirname, "data");
const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const usersPath = path.join(dataDir, "users.json");
const quizzesPath = path.join(dataDir, "quizzes.json");

if (!fs.existsSync(usersPath)) {
  fs.writeFileSync(
    usersPath,
    JSON.stringify(
      [
        {
          id: 1,
          username: "aziz",
          password: "12345",
          role: "superadmin",
          adminBy: "",
          name: "Азиз"
        },
        {
          id: 2,
          username: "admin",
          password: "admin123",
          role: "admin",
          adminBy: "superadmin",
          name: "admin"
        },
        {
          id: 3,
          username: "student",
          password: "1111",
          role: "user",
          adminBy: "",
          name: "student"
        }
      ],
      null,
      2
    ),
    "utf8"
  );
}

if (!fs.existsSync(quizzesPath)) {
  fs.writeFileSync(quizzesPath, "{}", "utf8");
}

const upload = multer({
  dest: uploadDir
});

function readJson(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;

    const raw = fs.readFileSync(filePath, "utf8");

    if (!raw.trim()) return fallback;

    return JSON.parse(raw);
  } catch (e) {
    console.error("JSON read error:", filePath, e);
    return fallback;
  }
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
}

function readUsers() {
  return readJson(usersPath, []);
}

function saveUsers(users) {
  writeJson(usersPath, users);
}

function readQuizzes() {
  return readJson(quizzesPath, {});
}

function saveQuizzes(quizzes) {
  writeJson(quizzesPath, quizzes);
}

function publicUser(user) {
  return {
    id: user.id,
    username: user.username,
    role: user.role,
    adminBy: user.adminBy || "",
    name: user.name || user.username,
    password: user.password
  };
}

function isAdminRole(role) {
  return role === "admin" || role === "superadmin";
}

function isSuperAdminRole(role) {
  return role === "superadmin";
}

function normalizeCell(value) {
  if (value === undefined || value === null) return "";
  return String(value).trim();
}

function normalizeQuestion(question) {
  const q = normalizeCell(question.q || question.question || question.text);

  const options = Array.isArray(question.options)
    ? question.options
        .map(opt => {
          if (typeof opt === "string") {
            return { text: normalizeCell(opt), img: "" };
          }

          return {
            text: normalizeCell(opt?.text),
            img: opt?.img || ""
          };
        })
        .filter(opt => opt.text)
    : [];

  const answer = Number(question.answer ?? question.correct ?? 0);

  return {
    q,
    answer: Number.isNaN(answer) ? 0 : answer,
    options
  };
}

function findCorrectAnswerIndex(options, correctRaw) {
  const correct = normalizeCell(correctRaw);

  if (!correct) return 0;

  const asNumber = Number(correct);

  if (!Number.isNaN(asNumber)) {
    if (asNumber >= 1 && asNumber <= 4) return asNumber - 1;
    if (asNumber >= 0 && asNumber <= 3) return asNumber;
  }

  const lowerCorrect = correct.toLowerCase();

  const index = options.findIndex(opt =>
    normalizeCell(opt.text).toLowerCase() === lowerCorrect
  );

  return index >= 0 ? index : 0;
}

/* ================= LOGIN ================= */

app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  const users = readUsers();

  const user = users.find(
    u =>
      String(u.username).toLowerCase() === String(username).toLowerCase() &&
      String(u.password) === String(password)
  );

  if (!user) {
    return res.status(401).json({
      message: "Неверный логин или пароль"
    });
  }

  res.json(publicUser(user));
});

/* ================= USERS ================= */

app.get("/api/users", (req, res) => {
  const users = readUsers();
  res.json(users.map(publicUser));
});

app.post("/api/users", (req, res) => {
  const currentRole = req.headers["x-role"];
  const { username, password, role, name, adminBy } = req.body;

  if (!isAdminRole(currentRole)) {
    return res.status(403).json({ message: "Нет доступа" });
  }

  if (!username || !password) {
    return res.status(400).json({ message: "Логин и пароль обязательны" });
  }

  if (!["user", "admin", "superadmin"].includes(role)) {
    return res.status(400).json({ message: "Неверная роль" });
  }

  if (currentRole === "admin" && role === "superadmin") {
    return res.status(403).json({
      message: "Admin не может создавать superadmin"
    });
  }

  const users = readUsers();

  const exists = users.find(
    u => String(u.username).toLowerCase() === String(username).toLowerCase()
  );

  if (exists) {
    return res.status(409).json({
      message: "Такой пользователь уже существует"
    });
  }

  const newUser = {
    id: Date.now(),
    username,
    password,
    role,
    adminBy: role === "admin" ? (adminBy || currentRole) : "",
    name: name || username
  };

  users.push(newUser);
  saveUsers(users);

  res.status(201).json(publicUser(newUser));
});

app.patch("/api/users/:username", (req, res) => {
  const currentRole = req.headers["x-role"];
  const targetUsername = req.params.username;
  const { password, role, name, adminBy } = req.body;

  if (!isAdminRole(currentRole)) {
    return res.status(403).json({ message: "Нет доступа" });
  }

  const users = readUsers();

  const user = users.find(
    u => String(u.username).toLowerCase() === String(targetUsername).toLowerCase()
  );

  if (!user) {
    return res.status(404).json({ message: "Пользователь не найден" });
  }

  if (role !== undefined) {
    if (!["user", "admin", "superadmin"].includes(role)) {
      return res.status(400).json({ message: "Неверная роль" });
    }

    if (currentRole === "admin" && role === "superadmin") {
      return res.status(403).json({
        message: "Admin не может назначать superadmin"
      });
    }

    if (user.role === "superadmin" && currentRole !== "superadmin") {
      return res.status(403).json({
        message: "Admin не может менять superadmin"
      });
    }

    if (
      currentRole === "admin" &&
      user.role === "admin" &&
      (user.adminBy || "superadmin") === "superadmin" &&
      role === "user"
    ) {
      return res.status(403).json({
        message: "Admin не может понизить админа, назначенного superadmin"
      });
    }

    user.role = role;
  }

  if (adminBy !== undefined) {
    user.adminBy = adminBy;
  }

  if (password !== undefined) {
    user.password = password;
  }

  if (name !== undefined) {
    user.name = name;
  }

  saveUsers(users);

  res.json(publicUser(user));
});

app.delete("/api/users/:username", (req, res) => {
  const currentRole = req.headers["x-role"];
  const currentUsername = req.headers["x-username"];
  const targetUsername = req.params.username;

  if (!isSuperAdminRole(currentRole)) {
    return res.status(403).json({
      message: "Удалять пользователей может только superadmin"
    });
  }

  if (
    String(currentUsername).toLowerCase() ===
    String(targetUsername).toLowerCase()
  ) {
    return res.status(400).json({
      message: "Нельзя удалить самого себя"
    });
  }

  const users = readUsers();

  const target = users.find(
    u => String(u.username).toLowerCase() === String(targetUsername).toLowerCase()
  );

  if (!target) {
    return res.status(404).json({ message: "Пользователь не найден" });
  }

  const filtered = users.filter(
    u => String(u.username).toLowerCase() !== String(targetUsername).toLowerCase()
  );

  saveUsers(filtered);

  res.json({ message: "Пользователь удалён" });
});

/* ================= QUIZZES ================= */

app.get("/api/quizzes", (req, res) => {
  const quizzes = readQuizzes();
  res.json(quizzes);
});

app.get("/api/quizzes/:quizId", (req, res) => {
  const { quizId } = req.params;
  const quizzes = readQuizzes();

  res.json({
    quizId,
    questions: quizzes[quizId] || []
  });
});

app.post("/api/quizzes/:quizId/questions", (req, res) => {
  const currentRole = req.headers["x-role"];
  const { quizId } = req.params;

  if (!isAdminRole(currentRole)) {
    return res.status(403).json({ message: "Нет доступа" });
  }

  const question = normalizeQuestion(req.body);

  if (!question.q) {
    return res.status(400).json({ message: "Текст вопроса обязателен" });
  }

  if (!Array.isArray(question.options) || question.options.length < 2) {
    return res.status(400).json({
      message: "Нужно минимум 2 варианта ответа"
    });
  }

  const quizzes = readQuizzes();

  if (!quizzes[quizId]) {
    quizzes[quizId] = [];
  }

  quizzes[quizId].push(question);

  saveQuizzes(quizzes);

  res.status(201).json({
    success: true,
    quizId,
    question,
    count: quizzes[quizId].length
  });
});

app.post("/api/quizzes/:quizId/bulk", (req, res) => {
  const currentRole = req.headers["x-role"];
  const { quizId } = req.params;
  const { questions } = req.body;

  if (!isAdminRole(currentRole)) {
    return res.status(403).json({ message: "Нет доступа" });
  }

  if (!Array.isArray(questions)) {
    return res.status(400).json({
      message: "questions должен быть массивом"
    });
  }

  const cleanQuestions = questions
    .map(normalizeQuestion)
    .filter(q => q.q && q.options.length >= 2);

  const quizzes = readQuizzes();

  if (!quizzes[quizId]) {
    quizzes[quizId] = [];
  }

  quizzes[quizId].push(...cleanQuestions);

  saveQuizzes(quizzes);

  res.json({
    success: true,
    quizId,
    added: cleanQuestions.length,
    count: quizzes[quizId].length
  });
});

app.delete("/api/quizzes/:quizId", (req, res) => {
  const currentRole = req.headers["x-role"];
  const { quizId } = req.params;

  if (!isSuperAdminRole(currentRole)) {
    return res.status(403).json({
      message: "Удалять тесты может только superadmin"
    });
  }

  const quizzes = readQuizzes();

  delete quizzes[quizId];

  saveQuizzes(quizzes);

  res.json({
    success: true,
    message: "Тест удалён"
  });
});

app.delete("/api/quizzes/:quizId/questions/:questionIndex", (req, res) => {
  const currentRole = req.headers["x-role"];
  const { quizId, questionIndex } = req.params;

  if (!isSuperAdminRole(currentRole)) {
    return res.status(403).json({
      message: "Удалять вопросы может только superadmin"
    });
  }

  const quizzes = readQuizzes();

  if (!Array.isArray(quizzes[quizId])) {
    return res.status(404).json({
      message: "Тест не найден"
    });
  }

  const index = Number(questionIndex);

  if (Number.isNaN(index) || index < 0 || index >= quizzes[quizId].length) {
    return res.status(400).json({
      message: "Неверный индекс вопроса"
    });
  }

  quizzes[quizId].splice(index, 1);

  saveQuizzes(quizzes);

  res.json({
    success: true,
    message: "Вопрос удалён",
    count: quizzes[quizId].length
  });
});

/* ================= EXCEL IMPORT ================= */

app.post("/api/import-excel", upload.single("file"), (req, res) => {
  try {
    const currentRole = req.headers["x-role"];

    if (!isAdminRole(currentRole)) {
      return res.status(403).json({ message: "Нет доступа" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Файл не загружен" });
    }

    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    const rows = XLSX.utils.sheet_to_json(sheet, {
      header: 1,
      defval: ""
    });

    const questions = [];

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];

      const q = normalizeCell(row[0]);
      const v1 = normalizeCell(row[1]);
      const v2 = normalizeCell(row[2]);
      const v3 = normalizeCell(row[3]);
      const v4 = normalizeCell(row[4]);
      const correct = normalizeCell(row[5]);

      if (!q) continue;

      const options = [
        { text: v1, img: "" },
        { text: v2, img: "" },
        { text: v3, img: "" },
        { text: v4, img: "" }
      ];

      const cleanOptions = options.filter(o => o.text);

      if (cleanOptions.length < 2) {
        questions.push({
          q,
          answer: 0,
          options: [{ text: "Ответ не указан", img: "" }]
        });

        continue;
      }

      const answer = findCorrectAnswerIndex(cleanOptions, correct);

      questions.push({
        q,
        answer,
        options: cleanOptions
      });
    }

    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      count: questions.length,
      questions
    });

  } catch (error) {
    console.error(error);

    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      message: "Ошибка при чтении Excel файла"
    });
  }
});

app.get("/health", (req, res) => {
  res.json({ ok: true, app: "Azra-Quiz" });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});