const API_URL = "https://quiz-app-1r2u.onrender.com/api";

const LANG_KEY = "AZRA_LANG";

const LANG = {
  ru: {
    login: "Логин",
    loadingUsers: "Загрузка пользователей...",
    superadminCantChange: "superadmin нельзя менять",
    adminAssignedBySuperadmin: "Админ назначен superadmin",
    resetPassword: "Сброс пароля",
    schedule: "Расписание",
    adminPanel: "Панель управления",
    logout: "Выйти",
    back: "← Назад",
    users: "Пользователи",
    groups: "Группы",
    teachers: "Учителя",
    subjects: "Предметы",
    tests: "Тесты",
    add: "+ Добавить",
    addPair: "+ Добавить пару",
    delete: "Удалить",
    group: "Группа",
    day: "День",
    time: "Время",
    subject: "Предмет",
    teacher: "Учитель",
    room: "Ауд.",
    morning: "До обеда",
    afternoon: "После обеда",
    evening: "Ночная смена",
    scheduleTitle: "Расписание",
    dayTime: "день / время",
    aud: "ауд:",
    Dushanba: "Понедельник",
    Seshanba: "Вторник",
    Chorshanba: "Среда",
    Payshanba: "Четверг",
    Juma: "Пятница",
    Shanba: "Суббота",
    chooseGroup: "Выбери группу",
    chooseCourse: "Выбери курс",
    chooseSemester: "Выбери семестр",
    chooseSubject: "Выбери предмет",
    selectGroup: "Выбрать группу",
    toGroups: "← К группам",
    toCourses: "← К курсам",
    toSemesters: "← К семестрам",
    adminDescription: "Управление пользователями, группами, учителями, предметами, тестами и расписанием.",
    password: "Пароль",
    role: "Роль",
    appointedBy: "Кем назначен",
    actions: "Действия",
    deleteCol: "Удаление",
    questions: "Вопросов",
    addQuestion: "+ Вопрос",
    importExcel: "Импорт Excel/Word",
    addTeacher: "+ Добавить учителя",
    addSubject: "+ Добавить предмет",
    addGroup: "+ Добавить группу"    
  },
  en: {
    login: "Login",
    loadingUsers: "Loading users...",
    superadminCantChange: "superadmin cannot be changed",
    adminAssignedBySuperadmin: "Admin assigned by superadmin",
    resetPassword: "Reset password",
    schedule: "Schedule",
    adminPanel: "Control panel",
    logout: "Logout",
    back: "← Back",
    users: "Users",
    groups: "Groups",
    teachers: "Teachers",
    subjects: "Subjects",
    tests: "Tests",
    add: "+ Add",
    addPair: "+ Add lesson",
    delete: "Delete",
    group: "Group",
    day: "Day",
    time: "Time",
    subject: "Subject",
    teacher: "Teacher",
    room: "Room",
    morning: "Morning",
    afternoon: "Afternoon",
    evening: "Evening",
    scheduleTitle: "Schedule",
    dayTime: "day / time",
    aud: "room:",
    Dushanba: "Monday",
    Seshanba: "Tuesday",
    Chorshanba: "Wednesday",
    Payshanba: "Thursday",
    Juma: "Friday",
    Shanba: "Saturday",
    chooseGroup: "Choose group",
    chooseCourse: "Choose course",
    chooseSemester: "Choose semester",
    chooseSubject: "Choose subject",
    selectGroup: "Select group",
    toGroups: "← To groups",
    toCourses: "← To courses",
    toSemesters: "← To semesters",
    adminDescription: "Manage users, groups, teachers, subjects, tests and schedule.",
    password: "Password",
    role: "Role",
    appointedBy: "Assigned by",
    actions: "Actions",
    deleteCol: "Delete",
    questions: "Questions",
    addQuestion: "+ Question",
    importExcel: "Import Excel/Word",
    addTeacher: "+ Add teacher",
    addSubject: "+ Add subject",
    addGroup: "+ Add group",
    name: "Name",
    phone: "Phone",
    telegram: "Telegram",
    course: "Course",
    semester: "Semester",
    subjectTest: "Subject / test",
    resetPassword: "Reset password",
    deleteOnlySuperadmin: "Only superadmin can delete"
  },
  uz: {
    login: "Login",
    loadingUsers: "Foydalanuvchilar yuklanmoqda...",
    superadminCantChange: "superadminni o‘zgartirib bo‘lmaydi",
    adminAssignedBySuperadmin: "Admin superadmin tomonidan tayinlangan",
    resetPassword: "Parolni tiklash",
    schedule: "Dars jadvali",
    adminPanel: "Boshqaruv paneli",
    logout: "Chiqish",
    back: "← Orqaga",
    users: "Foydalanuvchilar",
    groups: "Guruhlar",
    teachers: "O‘qituvchilar",
    subjects: "Fanlar",
    tests: "Testlar",
    add: "+ Qo‘shish",
    addPair: "+ Dars qo‘shish",
    delete: "O‘chirish",
    group: "Guruh",
    day: "Kun",
    time: "Vaqt",
    subject: "Fan",
    teacher: "O‘qituvchi",
    room: "Xona",
    morning: "Tushgacha",
    afternoon: "Tushdan keyin",
    evening: "Kechki smena",
    scheduleTitle: "Dars jadvali",
    dayTime: "kun / vaqt",
    aud: "xona:",
    Dushanba: "Dushanba",
    Seshanba: "Seshanba",
    Chorshanba: "Chorshanba",
    Payshanba: "Payshanba",
    Juma: "Juma",
    Shanba: "Shanba",
    chooseGroup: "Guruhni tanlang",
    chooseCourse: "Kursni tanlang",
    chooseSemester: "Semestrni tanlang",
    chooseSubject: "Fanni tanlang",
    selectGroup: "Guruhni tanlash",
    toGroups: "← Guruhlarga",
    toCourses: "← Kurslarga",
    toSemesters: "← Semestrlarga",
    adminDescription: "Foydalanuvchilar, guruhlar, o‘qituvchilar, fanlar, testlar va dars jadvalini boshqarish.",
    password: "Parol",
    role: "Rol",
    appointedBy: "Kim tayinlagan",
    actions: "Amallar",
    deleteCol: "O‘chirish",
    questions: "Savollar",
    addQuestion: "+ Savol",
    importExcel: "Excel/Word import",
    addTeacher: "+ O‘qituvchi qo‘shish",
    addSubject: "+ Fan qo‘shish",
    addGroup: "+ Guruh qo‘shish",
    name: "Ism",
    phone: "Telefon",
    telegram: "Telegram",
    course: "Kurs",
    semester: "Semestr",
    subjectTest: "Fan / test",
    resetPassword: "Parolni tiklash",
    deleteOnlySuperadmin: "Faqat superadmin o‘chira oladi"
  }
};

function getLang() {
  return localStorage.getItem(LANG_KEY) || "ru";
}

function t(key) {
  return LANG[getLang()]?.[key] || LANG.ru[key] || key;
}

function translateText(text) {
  const dict = {
    ru: {
      "Operatsion tizimlar (M)": "Операционные системы (Л)",
      "Operatsion tizimlar (A)": "Операционные системы (П)",
      "Veb ilovalarni ishlab chiqish (M)": "Разработка веб-приложений (Л)",
      "Veb ilovalarni ishlab chiqish (A)": "Разработка веб-приложений (П)",
      "Dasturlash uslublari va paradigmalari (M)": "Стили и парадигмы программирования (Л)",
      "Dasturlash uslublari va paradigmalari (A)": "Стили и парадигмы программирования (П)",
      "Dasturiy ta'minotni testlash (M)": "Тестирование программного обеспечения (Л)",
      "Dasturiy ta'minotni testlash (A)": "Тестирование программного обеспечения (П)",
      "C++ tilida ilova yaratish (M)": "Создание приложения на C++ (Л)"
    },
    en: {
      "Operatsion tizimlar (M)": "Operating Systems (L)",
      "Operatsion tizimlar (A)": "Operating Systems (P)",
      "Veb ilovalarni ishlab chiqish (M)": "Web Application Development (L)",
      "Veb ilovalarni ishlab chiqish (A)": "Web Application Development (P)",
      "Dasturlash uslublari va paradigmalari (M)": "Programming Styles and Paradigms (L)",
      "Dasturlash uslublari va paradigmalari (A)": "Programming Styles and Paradigms (P)",
      "Dasturiy ta'minotni testlash (M)": "Software Testing (L)",
      "Dasturiy ta'minotni testlash (A)": "Software Testing (P)",
      "C++ tilida ilova yaratish (M)": "C++ Application Development (L)"
    },
    uz: {}
  };

  const lang = getLang();

  if (lang === "uz") return text;

  return dict[lang]?.[text] || text;
}

function setLanguage(lang) {
  localStorage.setItem(LANG_KEY, lang);

  updateLangButton();
  document.getElementById("lang-menu")?.classList.add("hide");

  const select = document.getElementById("language-select");
  if (select) select.value = lang;

  applyLanguage();

  renderGroupsScreen();

  if (!scrYears.classList.contains("hide")) renderYears();
  if (!scrSems.classList.contains("hide") && state.year) selectYear(state.year);
  if (!scrSubj.classList.contains("hide") && state.sem) selectSem(state.sem);

  if (!scrAdmin.classList.contains("hide")) {
    const activeButton = document.querySelector(".admin-tabs .active-tab");
    const onclickText = activeButton?.getAttribute("onclick") || "";
    const match = onclickText.match(/showAdminTab\('(.+?)'\)/);
    const activeTab = match ? match[1] : "users";
    showAdminTab(activeTab);
  }

  if (!scrSchedule.classList.contains("hide")) {
    renderSchedule();
  }
}

function toggleLangMenu() {
  document.getElementById("lang-menu")?.classList.toggle("hide");
}

function toggleMobileMenu() {
  document.getElementById("userbox")?.classList.toggle("mobile-open");
}

function updateLangButton() {
  const current = document.getElementById("lang-current");
  if (!current) return;

  const labels = {
    ru: "Русский",
    en: "English",
    uz: "O‘zbek"
  };

  current.textContent = labels[getLang()] || "Русский";
}

function toggleNiceMenu(id) {
  document.querySelectorAll(".nice-dd-menu").forEach(menu => {
    if (menu.id !== id) menu.classList.add("hide");
  });

  document.getElementById(id)?.classList.toggle("hide");
}

function setScheduleGroup(group) {
  scheduleViewGroup = group;

  const el = document.getElementById("schedule-group-current");
  if (el) el.textContent = group;

  document.getElementById("schedule-group-menu")?.classList.add("hide");

  renderSchedule();
}

function setScheduleShift(shift) {
  scheduleViewShift = shift;

  const labels = {
    morning: t("morning"),
    afternoon: t("afternoon"),
    evening: t("evening")
  };

  const el = document.getElementById("schedule-shift-current");
  if (el) el.textContent = labels[shift] || t("afternoon");

  document.getElementById("schedule-shift-menu")?.classList.add("hide");

  renderSchedule();
}

document.addEventListener("click", (e) => {
  if (!e.target.closest(".nice-dropdown") && !e.target.closest(".lang-dropdown")) {
    document.querySelectorAll(".nice-dd-menu, .lang-menu").forEach(menu => {
      menu.classList.add("hide");
    });
  }
});

function applyLanguage() {
  updateLangButton();
  const langSelect = document.getElementById("language-select");
  if (langSelect) langSelect.value = getLang();

  const scheduleBtn = document.querySelector('[onclick="openSchedule()"]');
  if (scheduleBtn) scheduleBtn.textContent = t("schedule");

  const adminBtn = document.getElementById("btn-admin");
  if (adminBtn) adminBtn.textContent = t("adminPanel");

  const logoutBtn = document.querySelector('[onclick="logout()"]');
  if (logoutBtn) logoutBtn.textContent = t("logout");

  document.querySelectorAll('[onclick="showAdminTab(\'users\')"]')
    .forEach(el => el.textContent = t("users"));

  document.querySelectorAll('[onclick="showAdminTab(\'groups\')"]')
    .forEach(el => el.textContent = t("groups"));

  document.querySelectorAll('[onclick="showAdminTab(\'teachers\')"]')
    .forEach(el => el.textContent = t("teachers"));

  document.querySelectorAll('[onclick="showAdminTab(\'subjects\')"]')
    .forEach(el => el.textContent = t("subjects"));

  document.querySelectorAll('[onclick="showAdminTab(\'tests\')"]')
    .forEach(el => el.textContent = t("tests"));

  document.querySelectorAll('[onclick="showAdminTab(\'schedule\')"]')
    .forEach(el => el.textContent = t("schedule"));

  const adminTitle = document.querySelector("#screen-admin h2");
  if (adminTitle) adminTitle.textContent = t("adminPanel");

  const adminDesc = document.querySelector("#screen-admin .muted");
  if (adminDesc) adminDesc.textContent = t("adminDescription");

  const groupsTitle = document.querySelector("#screen-groups h2");
  if (groupsTitle) groupsTitle.textContent = t("chooseGroup");

  const yearsTitle = document.querySelector("#screen-years h2");
  if (yearsTitle) yearsTitle.textContent = t("chooseCourse");

  const semsTitle = document.querySelector("#screen-sems h2");
  if (semsTitle) semsTitle.textContent = t("chooseSemester");

  const subjectsTitle = document.querySelector("#screen-subjects h2");
  if (subjectsTitle) subjectsTitle.textContent = t("chooseSubject");

  const shiftCurrent = document.getElementById("schedule-shift-current");

if (shiftCurrent) {
  const labels = {
    morning: t("morning"),
    afternoon: t("afternoon"),
    evening: t("evening")
  };

  shiftCurrent.textContent =
    labels[scheduleViewShift] || t("afternoon");
}

  const shiftMenu = document.getElementById("schedule-shift-menu");

  if (shiftMenu) {
    shiftMenu.innerHTML = `
      <button type="button" onclick="setScheduleShift('morning')">
        ${t("morning")}
      </button>

      <button type="button" onclick="setScheduleShift('afternoon')">
        ${t("afternoon")}
      </button>

      <button type="button" onclick="setScheduleShift('evening')">
        ${t("evening")}
      </button>
    `;
  }
}

/* ============ КАТАЛОГ ============ */
const CATALOG = {
  "1 курс": {
    "1 семестр": [
      { name: "Линейная Алгебра, Calculus (Практика)", teacher: "Ахат Азаматов", phone: "+998 97 333 84 69", quizId: "y1s1_linear_algebra_calculus_practice" },
      { name: "Calculus (Теория)", teacher: "Обит", phone: "", quizId: "y1s1_calculus_theory" },
      { name: "Философия", teacher: "Ольга Ивановна", phone: "+998 90 989 92 02", quizId: "y1s1_philosophy" },
      { name: "История", teacher: "Гулчехра Абдурахмоновна", phone: "+998 90 930 47 70", quizId: "y1s1_history" },
      { name: "Программирование (1 семестр)", teacher: "Anvar Abbasovich", phone: "+998 90 977 00 05", quizId: "y1s1_programming_1" },
      { name: "Физика (1 семестр)", teacher: "Axmedjonov Nodirbek", phone: "+998 99 554 84 40 (@Nodirbek8440)", quizId: "y1s1_physics_1" },
    ],
    "2 семестр": [
      { name: "Программирование (2 семестр)", teacher: "Anvar Abbasovich", phone: "+998 90 977 00 05", quizId: "y1s2_programming_2" },
      { name: "Английский язык", teacher: "Dilnoza Xalikova", phone: "+998 94 071 22 01", quizId: "y1s2_english" },
      { name: "Узбекский язык", teacher: "Nazokat Jurayeva", phone: "+998 97 133 66 75", quizId: "y1s2_uzbek" },
      { name: "Дифференциальные уравнения", teacher: "Гулнора Ғойибназарова", phone: "", quizId: "y1s2_differential_equations" },
      { name: "Религоведение", teacher: "Зарина Абдуазимова", phone: "+998 90 960 32 70", quizId: "y1s2_religious_studies" },
      { name: "Физика (2 семестр)", teacher: "Axmedjonov Nodirbek", phone: "+998 99 554 84 40 (@Nodirbek8440)", quizId: "y1s2_physics_2" },
    ],
  },

  "2 курс": {
    "3 семестр": [
      { name: "Структуры данных и алгоритмы", teacher: "Жалолидин", phone: "+998 99 850 15 51 (@Ijaloliddin)", quizId: "y2s1_dsa" },
      { name: "Базы данных", teacher: "Хуршида Бахриева", phone: "(@Adisha422)", quizId: "y2s1_databases" },
      { name: "Организация компьютера", teacher: "Хуршида Бахриева", phone: "(@Adisha422)", quizId: "y2s1_computer_organization" },
      { name: "Электроника и схемотехника", teacher: "Жасур Джалилов", phone: "+998 90 190 27 23 (@Dj2723)", quizId: "y2s1_electronics_circuitry" },
      { name: "Кибербезопасность", teacher: "Даулетмурат Жаксимов", phone: "+998 93 552 86 22 (@jaksimovich)", quizId: "y2s1_cybersecurity" },
    ],
    "4 семестр": [
      { name: "Структуры данных и алгоритмы", teacher: "Жалолидин", phone: "+998 99 850 15 51 (@Ijaloliddin)", quizId: "y2s2_dsa" },
      { name: "Компьютерные сети", teacher: "Хуршида Бахриева", phone: "(@Adisha422)", quizId: "y2s2_computer_networks" },
      { name: "Web-программирование", teacher: "Хуршида Бахриева", phone: "(@Adisha422)", quizId: "y2s2_web_programming" },
      { name: "Введение в программную инженерию", teacher: "Мухаммадали Бахромов", phone: "(@bahramovBME)", quizId: "y2s2_software_engineering_intro" },
      { name: "Вероятность и статистика", teacher: "Рахим Шамсиев", phone: "(@Rahim1961)", quizId: "y2s2_probability_statistics" },
    ],
  },

  "3 курс": {
    "5 семестр": [
      { name: "QA-тестирования", teacher: "Аскар Мукимов", phone: "(@Marquicks)", quizId: "y3s1_qa_testing" },
      { name: "Операционные системы", teacher: "Хуршида Бахриева", phone: "+998 90 926 92 92 +998 99 055 31 31 +998 90 809 19 85 (@Adisha422)", quizId: "y3s1_operating_systems" },
      { name: "Создания программы на С++", teacher: "Аскар Мукимов", phone: "(@Marquicks)", quizId: "y3s1_cplusplus_app_dev" },
      { name: "Создание web-приложения", teacher: "Мухаммадали Бахромов", phone: "(@bahramovBME)", quizId: "y3s1_web_app_creation" },
      { name: "Виды программирования и парадигмы", teacher: "Мухаммадали Бахромов", phone: "(@bahramovBME)", quizId: "y3s1_programming_paradigms" },
    ],
    "6 семестр": [
      { name: "Обеспечение качества программного обеспечения", teacher: "Хуршида Бахриева", phone: "+998 90 926 92 92 +998 99 055 31 31 +998 90 809 19 85 (@Adisha422)", quizId: "y2s2_software_quality_assurance" },
      { name: "Cистематический анализ", teacher: "Хуршида Бахриева", phone: "+998 90 926 92 92 +998 99 055 31 31 +998 90 809 19 85 (@Adisha422)", quizId: "y2s1_system_analysis" },
      { name: "Интеллектуальные средства обработки данных", teacher: "Хуршида Бахриева", phone: "+998 90 926 92 92 +998 99 055 31 31 +998 90 809 19 85 (@Adisha422)", quizId: "y3s1_intelligent_data_processing" },
      { name: "Разработка мобильных приложений (Практика)", teacher: "Аскар Мукимов", phone: "(@Marquicks)", quizId: "development_mobile_apps" },
      { name: "Разработка мобильных приложений (Лекция)", teacher: "Anvar Abbasovich", phone: "+998 90 977 00 05", quizId: "development_mobile_apps" },
    ],
  },
};

/* ============ ТЕСТЫ ============ */
const QUIZZES = (() => {
  const bank = typeof window !== "undefined" && window.quizSets ? window.quizSets : {};

  if (!bank.calculusTheory && typeof quiz !== "undefined") {
    bank.calculusTheory = Array.isArray(quiz) ? quiz : [];
  }

  if (!bank.y1s1_calculus_theory && typeof quiz !== "undefined") {
    bank.y1s1_calculus_theory = Array.isArray(quiz) ? quiz : [];
  }

  return bank;
})();

/* ============ ЭКРАНЫ ============ */
const scrLogin = document.getElementById("screen-login");
const scrGroups = document.getElementById("screen-groups");
const scrYears = document.getElementById("screen-years");
const scrSems = document.getElementById("screen-sems");
const scrSubj = document.getElementById("screen-subjects");
const scrHome = document.getElementById("screen-home");
const scrQuiz = document.getElementById("screen-quiz");
const scrRes = document.getElementById("screen-result");
const scrAdmin = document.getElementById("screen-admin");
const scrSchedule = document.getElementById("screen-schedule");
const scrTemplate = document.getElementById("screen-template");

const crumbsTemplate = document.getElementById("crumbs-template");
const questionsTemplateList = document.getElementById("questions-template-list");
const questionSearch = document.getElementById("question-search");

function show(el) {
  [
    scrLogin,
    scrGroups,
    scrYears,
    scrSems,
    scrSubj,
    scrHome,
    scrQuiz,
    scrRes,
    scrAdmin,
    scrTemplate,
    scrSchedule
  ].forEach(s => s?.classList.add("hide"));

  el?.classList.remove("hide");

  if (el === scrLogin) {
    document.body.classList.add("login-mode");
    userbox?.classList.add("hide");
  } else {
    document.body.classList.remove("login-mode");

    const sess = getSession();
    if (sess) {
      userbox?.classList.remove("hide");
    }
  }
}

/* ============ DOM ============ */
const crumbsSems = document.getElementById("crumbs-sems");
const crumbsSubj = document.getElementById("crumbs-subj");
const crumbsHome = document.getElementById("crumbs-home");

const userbox = document.getElementById("userbox");
const userLabel = document.getElementById("user-label");
const btnAdmin = document.getElementById("btn-admin");

const groupsList = document.getElementById("groups-list");
const yearsList = document.getElementById("years-list");
const subjectsList = document.getElementById("subjects-list");

const homeTitle = document.getElementById("home-title");
const homeTotal = document.querySelector("#screen-home .total-question");
const subjectMeta = document.getElementById("subject-meta");

const usersTable = document.getElementById("users-table");
const adminMsg = document.getElementById("admin-msg");

const questionNumber = document.querySelector(".question-number");
const questionText = document.querySelector(".question-text");
const optionContainer = document.querySelector(".option-container");
const answersIndicatorContainer = document.querySelector(".answers-indicator");
const btnNext = document.getElementById("btn-next");
const quizTimer = document.getElementById("quiz-timer");

const scheduleTable = document.getElementById("schedule-table");

/* ============ SESSION ============ */
const LS_SESSION = "QUIZ_APP_SESSION";

function setSession(user) {
  localStorage.setItem(LS_SESSION, JSON.stringify(user));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(LS_SESSION)) || null;
  } catch {
    return null;
  }
}

function clearSession() {
  localStorage.removeItem(LS_SESSION);
}

function norm(s) {
  return String(s || "").trim().toLowerCase();
}

function isSuperAdmin() {
  const sess = getSession();
  return sess && sess.role === "superadmin";
}

function isAdmin() {
  const sess = getSession();
  return sess && (sess.role === "admin" || sess.role === "superadmin");
}

/* ============ DATA: GROUPS / TEACHERS / TIME ============ */
let GROUPS = ["DI-R-23-1"];

let TEACHERS = [
  { id: "teacher_askar_muqimov", name: "Аскар Мукимов", phone: "", username: "@Marquicks" },
  { id: "teacher_bahriyeva_xurshida", name: "Хуршида Бахриева", phone: "+998 90 926 92 92", username: "@Adisha422" },
  { id: "teacher_bahramov_muhammadali", name: "Мухаммадали Бахромов", phone: "", username: "@bahramovBME" },
  { id: "teacher_anvar_abbasovich", name: "Anvar Abbasovich", phone: "+998 90 977 00 05", username: "" },
  { id: "teacher_axmedjonov_nodirbek", name: "Axmedjonov Nodirbek", phone: "+998 99 554 84 40", username: "@Nodirbek8440" },
  { id: "teacher_dilnoza_xalikova", name: "Dilnoza Xalikova", phone: "+998 94 071 22 01", username: "" },
  { id: "teacher_nazokat_jurayeva", name: "Nazokat Jurayeva", phone: "+998 97 133 66 75", username: "" }
];

const SHIFT_SLOTS = {
  morning: {
    label: "До обеда",
    slots: ["09:00–10:20", "10:30–11:50", "12:00–13:20"]
  },
  afternoon: {
    label: "После обеда",
    slots: ["13:30–14:50", "15:00–16:20", "16:30–17:50"]
  },
  evening: {
    label: "Ночная смена",
    slots: ["18:00–19:20"]
  }
};

const TIME_SLOTS = [
  ...SHIFT_SLOTS.morning.slots,
  ...SHIFT_SLOTS.afternoon.slots,
  ...SHIFT_SLOTS.evening.slots
];

function getShiftByTime(time) {
  if (["09:00–10:20", "10:30–11:50", "12:00–13:20"].includes(time)) {
    return "morning";
  }

  if (["13:30–14:50", "15:00–16:20", "16:30–17:50"].includes(time)) {
    return "afternoon";
  }

  if (["18:00–19:20"].includes(time)) {
    return "evening";
  }

  return "morning";
}

/* ============ HELPERS ============ */
function toggleAdminForm(id) {
  const form = document.getElementById(id);
  if (!form) return;
  form.classList.toggle("hide");
}

function closeTestForms() {
  ["question-add-form", "import-test-form"].forEach(id => {
    document.getElementById(id)?.classList.add("hide");
  });
}

function openTestForm(id) {
  const form = document.getElementById(id);
  if (!form) return;

  const isOpen = !form.classList.contains("hide");

  closeTestForms();

  if (!isOpen) {
    form.classList.remove("hide");
  }

  fillSubjectSelects();
}

function makeTeacherId(name) {
  return "teacher_" + String(name || "")
    .toLowerCase()
    .replace(/[^a-zа-яё0-9]+/gi, "_")
    .replace(/^_+|_+$/g, "") + "_" + Date.now();
}

function getTeacherById(id) {
  return TEACHERS.find(t => t.id === id) || null;
}

function fillTeacherSelects() {
  const selects = [
    document.getElementById("subject-teacher-select"),
    document.getElementById("schedule-teacher-select")
  ];

  selects.forEach(select => {
    if (!select) return;

    select.innerHTML = `
      <option value="">Выбери учителя</option>
      ${TEACHERS.map(t => `
        <option value="${t.id}">${t.name}${t.username ? " — " + t.username : ""}</option>
      `).join("")}
    `;
  });
}

function fillTimeSelects() {
  const select = document.getElementById("schedule-time");
  if (!select) return;

  select.innerHTML = `
    <option value="">Выбери время</option>
    ${TIME_SLOTS.map(time => `
      <option value="${time}">${time}</option>
    `).join("")}
  `;
}

function fillSubjectSelects() {
  const selects = [
    document.getElementById("question-subject-select"),
    document.getElementById("import-subject-select")
  ];

  const subjects = [];

  Object.keys(CATALOG).forEach(course => {
    Object.keys(CATALOG[course]).forEach(semester => {
      CATALOG[course][semester].forEach(subject => {
        subjects.push({
          label: `${course} / ${semester} / ${subject.name}`,
          quizId: subject.quizId
        });
      });
    });
  });

  selects.forEach(select => {
    if (!select) return;

    select.innerHTML = `
      <option value="">Выбери предмет</option>
      ${subjects.map(s => `
        <option value="${s.quizId}">${s.label}</option>
      `).join("")}
    `;
  });
}

function makeQuizId(course, semester, subjectName) {
  const ruMap = {
    а:"a", б:"b", в:"v", г:"g", д:"d", е:"e", ё:"e", ж:"zh", з:"z", и:"i",
    й:"y", к:"k", л:"l", м:"m", н:"n", о:"o", п:"p", р:"r", с:"s", т:"t",
    у:"u", ф:"f", х:"h", ц:"c", ч:"ch", ш:"sh", щ:"sh", ъ:"", ы:"y", ь:"",
    э:"e", ю:"yu", я:"ya"
  };

  const translit = String(subjectName || "")
    .toLowerCase()
    .split("")
    .map(ch => ruMap[ch] ?? ch)
    .join("")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

  const c = String(course || "").replace(/\D/g, "") || "x";
  const s = String(semester || "").replace(/\D/g, "") || "x";

  let base = `y${c}s${s}_${translit || "subject"}`;
  let id = base;
  let i = 2;

  while (QUIZZES[id]) {
    id = `${base}_${i}`;
    i++;
  }

  return id;
}

async function loadQuizzesFromServer() {
  try {
    const res = await fetch(`${API_URL}/quizzes`);
    const serverQuizzes = await res.json();

    Object.keys(serverQuizzes).forEach(quizId => {
      QUIZZES[quizId] = serverQuizzes[quizId];
    });
  } catch (e) {
    console.error("Не удалось загрузить тесты:", e);
  }
}

/* ============ LOGIN ============ */
async function login() {
  const username = document.getElementById("login-username")?.value.trim();
  const password = document.getElementById("login-password")?.value.trim();
  const err = document.getElementById("login-error");

  if (err) err.textContent = "";

  if (!username || !password) {
    if (err) err.textContent = "Введите логин и пароль.";
    return;
  }

  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (!res.ok) {
      if (err) err.textContent = "Неверный логин или пароль.";
      return;
    }

    const data = await res.json();
    const user = data.user ? data.user : data;

    setSession(user);
    afterLogin();

  } catch (e) {
    console.error(e);
    if (err) err.textContent = "Сервер не работает. Запусти backend: node server.js";
  }
}

function afterLogin() {
  const sess = getSession();

  if (!sess) {
    userbox?.classList.add("hide");
    show(scrLogin);
    return;
  }

  if (userLabel) {
    userLabel.textContent = `${sess.name || sess.username} (${sess.role})`;
  }

  userbox?.classList.remove("hide");

  if (btnAdmin) {
    btnAdmin.style.display = isAdmin() ? "inline-flex" : "none";
  }

  renderGroupsScreen();
  show(scrGroups);
}

function logout() {
  clearSession();

  userbox?.classList.add("hide");

  const u = document.getElementById("login-username");
  const p = document.getElementById("login-password");

  if (u) u.value = "";
  if (p) p.value = "";

  show(scrLogin);
}

/* ============ USERS API ============ */
async function apiGetUsers() {
  const res = await fetch(`${API_URL}/users`);

  if (!res.ok) {
    throw new Error("Не удалось получить пользователей.");
  }

  return await res.json();
}

async function apiAddUser(user) {
  const sess = getSession();

  const res = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-role": sess?.role || "",
      "x-username": sess?.username || ""
    },
    body: JSON.stringify(user)
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Не удалось добавить пользователя.");
  }

  return data;
}

async function apiDeleteUser(username) {
  const sess = getSession();

  const res = await fetch(`${API_URL}/users/${encodeURIComponent(username)}`, {
    method: "DELETE",
    headers: {
      "x-role": sess?.role || "",
      "x-username": sess?.username || ""
    }
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Не удалось удалить пользователя.");
  }

  return data;
}

async function apiUpdateUser(username, updates) {
  const sess = getSession();

  const res = await fetch(`${API_URL}/users/${encodeURIComponent(username)}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "x-role": sess?.role || "",
      "x-username": sess?.username || ""
    },
    body: JSON.stringify(updates)
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Не удалось обновить пользователя.");
  }

  return data;
}

function updateRoleSelectByAccess() {
  const roleSelect = document.getElementById("new-role");
  if (!roleSelect) return;

  roleSelect.innerHTML = isSuperAdmin()
    ? `
      <option value="user">Пользователь</option>
      <option value="admin">Админ</option>
      <option value="superadmin">Суперпользователь</option>
    `
    : `
      <option value="user">Пользователь</option>
      <option value="admin">Админ</option>
    `;
}

/* ============ ПАНЕЛЬ УПРАВЛЕНИЯ ============ */
async function openAdmin() {
  if (!isAdmin()) {
    alert("Доступ только администратору.");
    return;
  }

  updateRoleSelectByAccess();

  show(scrAdmin);
  showAdminTab("users");
}

function closeAdmin() {
  renderGroupsScreen();
  show(scrGroups);
}

function showAdminTab(tab) {
  document.querySelectorAll(".admin-section").forEach(section => {
    section.classList.add("hide");
  });

  document.querySelectorAll(".admin-tabs button").forEach(btn => {
    btn.classList.remove("active-tab");
  });

  const currentTab = document.getElementById(`admin-tab-${tab}`);
  if (currentTab) currentTab.classList.remove("hide");

  const activeButton = document.querySelector(`[onclick="showAdminTab('${tab}')"]`);
  if (activeButton) activeButton.classList.add("active-tab");

  if (tab === "users") renderUsersTable();
  if (tab === "groups") renderGroupsTable();
  if (tab === "teachers") renderTeachersTable();
  if (tab === "subjects") renderSubjectsAdminTable();

  if (tab === "tests") {
    fillSubjectSelects();
    renderTestsTable();
  }

  if (tab === "schedule") {
    fillTeacherSelects();
    fillTimeSelects();
    renderScheduleAdminTable();
  }
}

function canResetUserPassword(targetUser) {
  const sess = getSession();

  if (!sess || !targetUser) return false;

  if (sess.role === "superadmin") return true;

  if (sess.role !== "admin") return false;

  if (targetUser.role === "superadmin") return false;

  const currentAdminIsTrusted = sess.adminBy === "superadmin";

  if (targetUser.role === "admin" && !currentAdminIsTrusted) {
    return false;
  }

  return true;
}

function canViewPasswords() {
  return isSuperAdmin();
}

/* ============ USERS ADMIN ============ */
async function renderUsersTable() {
  if (!usersTable) return;

  usersTable.innerHTML = `<p class="muted">${t("loadingUsers")}</p>`;

  try {
    const users = await apiGetUsers();

    usersTable.innerHTML = "";

    const head = document.createElement("div");
    head.className = "thead";
    head.innerHTML = `
      <div class="cell">${t("login")}</div>
      <div class="cell">${t("role")}</div>
      <div class="cell">${t("appointedBy")}</div>
      <div class="cell">${t("password")}</div>
      <div class="cell">${t("actions")}</div>
      <div class="cell">${t("deleteCol")}</div>
    `;
    usersTable.appendChild(head);

    users.forEach(u => {
      const row = document.createElement("div");
      row.className = "row";

      const adminBy = u.adminBy || "";
      const passwordText = canViewPasswords() ? (u.password || "******") : "******";

      let roleControls = "";

      if (isSuperAdmin()) {
        roleControls = `
          <button class="btn ghost sm" onclick="adminChangeRole('${u.username}', 'superadmin')">superadmin</button>
          <button class="btn ghost sm" onclick="adminChangeRole('${u.username}', 'admin')">admin</button>
          <button class="btn ghost sm" onclick="adminChangeRole('${u.username}', 'user')">user</button>
        `;
      } else {
        const protectedAdmin =
          u.role === "admin" && (u.adminBy || "superadmin") === "superadmin";

        if (u.role === "superadmin") {
          roleControls = `<span class="muted">${t("superadminCantChange")}</span>`;
        } else if (protectedAdmin) {
          roleControls = `<span class="muted">${t("adminAssignedBySuperadmin")}</span>`;
        } else {
          roleControls = `
            <button class="btn ghost sm" onclick="adminChangeRole('${u.username}', 'admin')">admin</button>
            <button class="btn ghost sm" onclick="adminChangeRole('${u.username}', 'user')">user</button>
          `;
        }
      }

      const resetAllowed = canResetUserPassword(u);

      const deleteDisabled =
        !isSuperAdmin() ||
        norm(getSession()?.username) === norm(u.username);

      row.innerHTML = `
        <div class="cell"><strong>${u.username}</strong></div>
        <div class="cell">${u.role}</div>
        <div class="cell">${adminBy || "—"}</div>
        <div class="cell"><code>${passwordText}</code></div>
        <div class="cell">
          ${roleControls}
          ${
            resetAllowed
              ? `<button class="btn sm" onclick="adminResetPassword('${u.username}')">${t("resetPassword")}</button>`
              : `<span class="muted">Нет доступа к сбросу</span>`
          }
        </div>
        <div class="cell">
          <button class="btn sm danger" ${deleteDisabled ? "disabled" : ""} onclick="adminDeleteUser('${u.username}')">${t("delete")}</button>
        </div>
      `;

      usersTable.appendChild(row);
    });

  } catch (e) {
    usersTable.innerHTML = `<p class="error">${e.message}</p>`;
  }
}

async function adminAddUser() {
  const username = document.getElementById("new-username")?.value.trim();
  const password = document.getElementById("new-password")?.value.trim();
  const role = document.getElementById("new-role")?.value || "user";

  if (adminMsg) adminMsg.textContent = "";

  if (!isAdmin()) {
    if (adminMsg) adminMsg.textContent = "Нет доступа.";
    return;
  }

  if (!isSuperAdmin() && role === "superadmin") {
    if (adminMsg) adminMsg.textContent = "Admin не может создавать superadmin.";
    return;
  }

  if (!username || !password) {
    if (adminMsg) adminMsg.textContent = "Заполни логин и пароль.";
    return;
  }

  try {
    await apiAddUser({
      username,
      password,
      role,
      adminBy: role === "admin"
        ? (isSuperAdmin() ? "superadmin" : "admin")
        : ""
    });

    const u = document.getElementById("new-username");
    const p = document.getElementById("new-password");

    if (u) u.value = "";
    if (p) p.value = "";

    document.getElementById("user-add-form")?.classList.add("hide");

    await renderUsersTable();

    if (adminMsg) adminMsg.textContent = "Пользователь добавлен.";

  } catch (e) {
    if (adminMsg) adminMsg.textContent = e.message;
  }
}

async function adminDeleteUser(username) {
  if (!isSuperAdmin()) {
    alert("Удалять пользователей может только superadmin.");
    return;
  }

  if (norm(getSession()?.username) === norm(username)) {
    alert("Нельзя удалить самого себя.");
    return;
  }

  if (!confirm(`Удалить пользователя ${username}?`)) return;

  try {
    await apiDeleteUser(username);
    await renderUsersTable();
  } catch (e) {
    alert(e.message);
  }
}

async function adminResetPassword(username) {
  try {
    const users = await apiGetUsers();
    const target = users.find(u => norm(u.username) === norm(username));

    if (!canResetUserPassword(target)) {
      alert("Нет доступа к сбросу пароля этого пользователя.");
      return;
    }

    const newPassword = prompt(`Новый пароль для ${username}:`, "123456");

    if (newPassword === null) return;

    await apiUpdateUser(username, { password: newPassword });
    await renderUsersTable();

  } catch (e) {
    alert(e.message);
  }
}

async function adminChangeRole(username, role) {
  try {
    const users = await apiGetUsers();
    const target = users.find(u => norm(u.username) === norm(username));

    if (!target) {
      alert("Пользователь не найден.");
      return;
    }

    if (!isAdmin()) {
      alert("Нет доступа.");
      return;
    }

    if (!isSuperAdmin()) {
      if (role === "superadmin") {
        alert("Admin не может назначать superadmin.");
        return;
      }

      if (target.role === "superadmin") {
        alert("Admin не может менять superadmin.");
        return;
      }

      const protectedAdmin =
        target.role === "admin" &&
        (target.adminBy || "superadmin") === "superadmin";

      if (protectedAdmin && role === "user") {
        alert("Этого админа назначил superadmin. Обычный admin не может его понизить.");
        return;
      }
    }

    const updates = {
      role,
      adminBy: role === "admin"
        ? (isSuperAdmin() ? "superadmin" : "admin")
        : ""
    };

    await apiUpdateUser(username, updates);
    await renderUsersTable();

  } catch (e) {
    alert(e.message);
  }
}

/* ============ GROUPS ADMIN ============ */
function adminAddGroup() {
  const input = document.getElementById("new-group-name");
  const name = input?.value.trim();

  if (!name) {
    alert("Введите название группы.");
    return;
  }

  if (GROUPS.includes(name)) {
    alert("Такая группа уже есть.");
    return;
  }

  GROUPS.push(name);
  input.value = "";

  document.getElementById("group-add-form")?.classList.add("hide");

  renderGroupsTable();
  updateGroupSelects();

  if (document.getElementById("screen-groups") && !scrGroups.classList.contains("hide")) {
    renderGroupsScreen();
  }
}

function renderGroupsTable() {
  const box = document.getElementById("groups-table");
  if (!box) return;

  box.innerHTML = `
    <div class="thead">
      <div class="cell">Группа</div>
      <div class="cell">Действия</div>
    </div>
  `;

  GROUPS.forEach(group => {
    const row = document.createElement("div");
    row.className = "row";

    row.innerHTML = `
      <div class="cell"><strong>${group}</strong></div>
      <div class="cell">
        ${isSuperAdmin()
          ? `<button class="btn sm danger" onclick="adminDeleteGroup('${group}')">Удалить</button>`
          : `<span class="muted">Удаление только superadmin</span>`
        }
      </div>
    `;

    box.appendChild(row);
  });
}

function adminDeleteGroup(group) {
  if (!isSuperAdmin()) {
    alert("Удалять группы может только superadmin.");
    return;
  }

  if (!confirm(`Удалить группу ${group}?`)) return;

  GROUPS = GROUPS.filter(g => g !== group);

  if (state.group === group) {
    state.group = null;
  }

  renderGroupsTable();
  updateGroupSelects();
  renderGroupsScreen();
}

function updateGroupSelects() {
  const selects = [
    document.getElementById("schedule-admin-group"),
    document.getElementById("schedule-group")
  ];

  selects.forEach(sel => {
    if (!sel) return;

    sel.innerHTML = GROUPS.map(g => `
      <option value="${g}">${g}</option>
    `).join("");
  });
}

/* ============ TEACHERS ADMIN ============ */
function adminAddTeacher() {
  const name = document.getElementById("teacher-name")?.value.trim();
  const phone = document.getElementById("teacher-phone")?.value.trim();
  const username = document.getElementById("teacher-username")?.value.trim();

  if (!name) {
    alert("Введите имя учителя.");
    return;
  }

  TEACHERS.push({
    id: makeTeacherId(name),
    name,
    phone: phone || "",
    username: username || ""
  });

  ["teacher-name", "teacher-phone", "teacher-username"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });

  document.getElementById("teacher-add-form")?.classList.add("hide");

  renderTeachersTable();
  fillTeacherSelects();
}

function adminDeleteTeacher(id) {
  if (!isSuperAdmin()) {
    alert("Удалять учителей может только superadmin.");
    return;
  }

  if (!confirm("Удалить учителя?")) return;

  TEACHERS = TEACHERS.filter(t => t.id !== id);

  renderTeachersTable();
  fillTeacherSelects();
}

function renderTeachersTable() {
  const box = document.getElementById("teachers-table");
  if (!box) return;

  box.innerHTML = `
    <div class="thead">
      <div class="cell">Имя</div>
      <div class="cell">Телефон</div>
      <div class="cell">Telegram</div>
      <div class="cell">Действия</div>
    </div>
  `;

  TEACHERS.forEach(t => {
    const row = document.createElement("div");
    row.className = "row";

    row.innerHTML = `
      <div class="cell"><strong>${t.name}</strong></div>
      <div class="cell">${t.phone || "—"}</div>
      <div class="cell">${t.username || "—"}</div>
      <div class="cell">
        ${isSuperAdmin()
          ? `<button class="btn sm danger" onclick="adminDeleteTeacher('${t.id}')">Удалить</button>`
          : `<span class="muted">Удаление только superadmin</span>`
        }
      </div>
    `;

    box.appendChild(row);
  });
}

/* ============ SUBJECTS ADMIN ============ */
function adminAddSubject() {
  const course = document.getElementById("subject-course")?.value;
  const semester = document.getElementById("subject-semester")?.value;
  const name = document.getElementById("subject-name")?.value.trim();

  const teacherId = document.getElementById("subject-teacher-select")?.value;
  const teacherObj = getTeacherById(teacherId);

  const teacher = teacherObj ? teacherObj.name : "";
  const phone = teacherObj
    ? [teacherObj.phone, teacherObj.username].filter(Boolean).join(" ")
    : "";

  if (!course || !semester || !name) {
    alert("Курс, семестр и название предмета обязательны.");
    return;
  }

  const quizId = makeQuizId(course, semester, name);

  if (!CATALOG[course]) CATALOG[course] = {};
  if (!CATALOG[course][semester]) CATALOG[course][semester] = [];

  CATALOG[course][semester].push({
    name,
    teacher,
    phone,
    teacherId: teacherId || "",
    quizId
  });

  if (!QUIZZES[quizId]) {
    QUIZZES[quizId] = [];
  }

  const nameInput = document.getElementById("subject-name");
  if (nameInput) nameInput.value = "";

  const teacherSelect = document.getElementById("subject-teacher-select");
  if (teacherSelect) teacherSelect.value = "";

  document.getElementById("subject-add-form")?.classList.add("hide");

  renderSubjectsAdminTable();
  renderYears();
  fillSubjectSelects();

  alert("Предмет добавлен. Технический quizId создан автоматически.");
}

function renderSubjectsAdminTable() {
  const box = document.getElementById("subjects-admin-table");
  if (!box) return;

  box.innerHTML = `
    <div class="thead">
      <div class="cell">Курс</div>
      <div class="cell">Семестр</div>
      <div class="cell">Предмет</div>
      <div class="cell">Учитель</div>
      <div class="cell">Действия</div>
    </div>
  `;

  Object.keys(CATALOG).forEach(course => {
    Object.keys(CATALOG[course]).forEach(semester => {
      CATALOG[course][semester].forEach((subject, index) => {
        const row = document.createElement("div");
        row.className = "row";

        const teacherText = subject.teacher
          ? `${subject.teacher}${subject.phone ? " — " + subject.phone : ""}`
          : "—";

        row.innerHTML = `
          <div class="cell">${course}</div>
          <div class="cell">${semester}</div>
          <div class="cell"><strong>${subject.name}</strong></div>
          <div class="cell">${teacherText}</div>
          <div class="cell">
            <button class="btn ghost sm" onclick="adminOpenSubjectTest('${subject.quizId}')">+ Вопрос</button>
            ${isSuperAdmin()
              ? `<button class="btn sm danger" onclick="adminDeleteSubject('${course}', '${semester}', ${index})">Удалить</button>`
              : `<span class="muted">Удаление только superadmin</span>`
            }
          </div>
        `;

        box.appendChild(row);
      });
    });
  });
}

function adminDeleteSubject(course, semester, index) {
  if (!isSuperAdmin()) {
    alert("Удалять предметы может только superadmin.");
    return;
  }

  if (!confirm("Удалить предмет вместе с его тестом?")) return;

  const subject = CATALOG?.[course]?.[semester]?.[index];

  if (!subject) return;

  if (subject.quizId && QUIZZES[subject.quizId]) {
    delete QUIZZES[subject.quizId];
  }

  CATALOG[course][semester].splice(index, 1);

  renderSubjectsAdminTable();
  renderYears();
  fillSubjectSelects();
}

function adminOpenSubjectTest(quizId) {
  showAdminTab("tests");
  openTestForm("question-add-form");

  const qInput = document.getElementById("question-quiz-id");
  const subjectSelect = document.getElementById("question-subject-select");

  if (qInput) qInput.value = quizId;
  if (subjectSelect) subjectSelect.value = quizId;
}

/* ============ TESTS ADMIN ============ */
async function adminAddQuestion() {
  const quizId =
    document.getElementById("question-subject-select")?.value ||
    document.getElementById("question-quiz-id")?.value.trim();

  const q = document.getElementById("question-text-input")?.value.trim();

  const options = [
    document.getElementById("option-1")?.value.trim(),
    document.getElementById("option-2")?.value.trim(),
    document.getElementById("option-3")?.value.trim(),
    document.getElementById("option-4")?.value.trim()
  ];

  const answer = Number(document.getElementById("correct-answer")?.value || 0);

  if (!quizId) {
    alert("Сначала выбери предмет.");
    return;
  }

  if (!q || options.some(o => !o)) {
    alert("Заполни вопрос и 4 варианта.");
    return;
  }

  const question = {
    q,
    answer,
    options: options.map(text => ({ text, img: "" }))
  };

  const sess = getSession();

  try {
    const res = await fetch(`${API_URL}/quizzes/${encodeURIComponent(quizId)}/questions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-role": sess?.role || "",
        "x-username": sess?.username || ""
      },
      body: JSON.stringify(question)
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Не удалось сохранить вопрос.");
    }

    if (!QUIZZES[quizId]) QUIZZES[quizId] = [];
    QUIZZES[quizId].push(data.question);

    ["question-text-input", "option-1", "option-2", "option-3", "option-4"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });

    renderTestsTable();
    alert("Вопрос сохранён в базе.");

  } catch (e) {
    alert(e.message);
  }
}

function renderTestsTable() {
  const box = document.getElementById("tests-table");
  if (!box) return;

  box.innerHTML = `
    <div class="thead">
      <div class="cell">Предмет / тест</div>
      <div class="cell">Вопросов</div>
      <div class="cell">Действия</div>
    </div>
  `;

  Object.keys(QUIZZES).forEach(quizId => {
    const subject = findSubjectByQuizId(quizId);
    if (!subject) return;

    const row = document.createElement("div");
    row.className = "row";

    row.innerHTML = `
      <div class="cell"><strong>${subject.name}</strong></div>
      <div class="cell">${Array.isArray(QUIZZES[quizId]) ? QUIZZES[quizId].length : 0}</div>
      <div class="cell">
        <button class="btn ghost sm" onclick="adminOpenSubjectTest('${quizId}')">+ Вопрос</button>
        ${isSuperAdmin()
          ? `<button class="btn sm danger" onclick="adminDeleteTest('${quizId}')">Удалить</button>`
          : `<span class="muted">Удаление только superadmin</span>`
        }
      </div>
    `;

    box.appendChild(row);
  });
}

function findSubjectByQuizId(quizId) {
  for (const course of Object.keys(CATALOG)) {
    for (const semester of Object.keys(CATALOG[course])) {
      const found = CATALOG[course][semester].find(s => s.quizId === quizId);
      if (found) return found;
    }
  }

  return null;
}

async function adminDeleteTest(quizId) {
  if (!isSuperAdmin()) {
    alert("Удалять тесты может только superadmin.");
    return;
  }

  if (!confirm("Удалить тест?")) return;

  const sess = getSession();

  try {
    const res = await fetch(`${API_URL}/quizzes/${encodeURIComponent(quizId)}`, {
      method: "DELETE",
      headers: {
        "x-role": sess?.role || "",
        "x-username": sess?.username || ""
      }
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Не удалось удалить тест.");
    }

    delete QUIZZES[quizId];
    renderTestsTable();

    alert("Тест удалён из базы.");
  } catch (e) {
    alert(e.message);
  }
}

async function adminImportTestFile() {
  const quizId = document.getElementById("import-subject-select")?.value;
  const file = document.getElementById("test-import-file")?.files?.[0];

  if (!quizId) {
    alert("Сначала выбери предмет.");
    return;
  }

  if (!file) {
    alert("Выбери файл Excel или Word.");
    return;
  }

  const sess = getSession();

  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await fetch(`${API_URL}/import-excel`, {
      method: "POST",
      headers: {
        "x-role": sess?.role || "",
        "x-username": sess?.username || ""
      },
      body: formData
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Ошибка импорта файла.");
    }

    const saveRes = await fetch(`${API_URL}/quizzes/${encodeURIComponent(quizId)}/bulk`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-role": sess?.role || "",
    "x-username": sess?.username || ""
  },
  body: JSON.stringify({ questions: data.questions })
});

const saveData = await saveRes.json();

if (!saveRes.ok) {
  throw new Error(saveData.message || "Файл прочитан, но вопросы не сохранились.");
}

if (!QUIZZES[quizId]) {
  QUIZZES[quizId] = [];
}

QUIZZES[quizId].push(...data.questions);

    const input = document.getElementById("test-import-file");
    if (input) input.value = "";

    const select = document.getElementById("import-subject-select");
    if (select) select.value = "";

    document.getElementById("import-test-form")?.classList.add("hide");

    renderTestsTable();

    alert(`Импорт завершён. Добавлено вопросов: ${data.count}`);

  } catch (e) {
    alert(e.message);
  }
}

/* ============ SCHEDULE ============ */
let SCHEDULE = {
  "DI-R-23-1": {
    daysOrder: ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma"],
    slots: [
      { time: "09:00–10:20" },
      { time: "10:30–11:50" },
      { time: "12:00–13:20" },
      { time: "13:30–14:50" },
      { time: "15:00–16:20" },
      { time: "16:30–17:50" },
      { time: "18:00–19:20" }
    ],
    byDay: {
      Dushanba: [
        { subj: "Operatsion tizimlar (M)", teacher: "Bahriyeva Xurshida", room: "313", time: "13:30–14:50" },
        { subj: "Veb ilovalarni ishlab chiqish (M)", teacher: "Bahramов Muhammadali", room: "313", time: "15:00–16:20" }
      ],
      Seshanba: [
        { subj: "Dasturlash uslublari va paradigmalari (M)", teacher: "Bahramov Muhammadali", room: "313", time: "13:30–14:50" },
        { subj: "Dasturiy ta'minotni testlash (A)", teacher: "Bahramov Muhammadali", room: "P-2", time: "15:00–16:20" },
        { subj: "Veb ilovalarni ishlab chiqish (A)", teacher: "Bahramov Muhammadali", room: "P-2", time: "16:30–17:50" }
      ],
      Chorshanba: [
        { subj: "Dasturlash uslublari va paradigmalari (A)", teacher: "Bahramov Muhammadali", room: "312", time: "13:30–14:50" },
        { subj: "Dasturiy ta'minotni testlash (M)", teacher: "Muqimov Askar", room: "313", time: "15:00–16:20" },
        { subj: "C++ tilida ilova yaratish (M)", teacher: "Muqimov Askar", room: "313", time: "16:30–17:50" }
      ],
      Payshanba: [
        { subj: "C++ tilida ilova yaratish (M)", teacher: "Muqimov Askar", room: "312", time: "13:30–14:50" },
        { subj: "C++ tilida ilova yaratish (M)", teacher: "Muqimov Askar", room: "313", time: "15:00–16:20" }
      ],
      Juma: [
        { subj: "Operatsion tizimlar (M)", teacher: "Bahriyeva Xurshida", room: "313", time: "13:30–14:50" },
        { subj: "Dasturiy ta'minotni testlash (A)", teacher: "Bahramov Muhammadali", room: "P-2", time: "15:00–16:20" },
        { subj: "Operatsion tizimlar (A)", teacher: "Bahriyeva Xurshida", room: "312", time: "16:30–17:50" }
      ]
    }
  }
};

function adminAddScheduleLesson() {
  const group = document.getElementById("schedule-admin-group")?.value;
  const day = document.getElementById("schedule-day")?.value;
  const time = document.getElementById("schedule-time")?.value;
  const subj = document.getElementById("schedule-subject")?.value.trim();

  const teacherId = document.getElementById("schedule-teacher-select")?.value;
  const teacherObj = getTeacherById(teacherId);
  const teacher = teacherObj ? teacherObj.name : "";

  const room = document.getElementById("schedule-room")?.value.trim();

  if (!group || !day || !time || !subj) {
    alert("Группа, день, время и предмет обязательны.");
    return;
  }

  if (!SCHEDULE[group]) {
    SCHEDULE[group] = {
      daysOrder: ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"],
      slots: TIME_SLOTS.map(time => ({ time })),
      byDay: {}
    };
  }

  if (!SCHEDULE[group].slots.find(s => s.time === time)) {
    SCHEDULE[group].slots.push({ time });
  }

  if (!SCHEDULE[group].byDay[day]) {
    SCHEDULE[group].byDay[day] = [];
  }

  SCHEDULE[group].byDay[day].push({
    subj,
    teacher,
    teacherId: teacherId || "",
    room: room || "",
    time,
    shift: getShiftByTime(time)
  });

  ["schedule-subject", "schedule-room"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });

  const teacherSelect = document.getElementById("schedule-teacher-select");
  if (teacherSelect) teacherSelect.value = "";

  const timeSelect = document.getElementById("schedule-time");
  if (timeSelect) timeSelect.value = "";

  document.getElementById("schedule-add-form")?.classList.add("hide");

  renderScheduleAdminTable();
  renderSchedule();
}

function renderScheduleAdminTable() {
  const box = document.getElementById("schedule-admin-table");
  if (!box) return;

  box.innerHTML = `
    <div class="thead">
      <div class="cell">${t("group")}</div>
      <div class="cell">${t("day")}</div>
      <div class="cell">${t("time")}</div>
      <div class="cell">${t("subject")}</div>
      <div class="cell">${t("teacher")}</div>
      <div class="cell">${t("room")}</div>
      <div class="cell">${t("delete")}</div>
    </div>
  `;

  Object.keys(SCHEDULE).forEach(group => {
    const data = SCHEDULE[group];

    Object.keys(data.byDay).forEach(day => {
      data.byDay[day].forEach((lesson, index) => {
        if (!lesson.subj) return;

        const row = document.createElement("div");
        row.className = "row";

        row.innerHTML = `
          <div class="cell">${group}</div>
          <div class="cell">${day}</div>
          <div class="cell">${lesson.time || "—"}</div>
          <div class="cell"><strong>${lesson.subj}</strong></div>
          <div class="cell">${lesson.teacher || "—"}</div>
          <div class="cell">${lesson.room || "—"}</div>
          <div class="cell">
            ${isSuperAdmin()
              ? `<button class="btn sm danger" onclick="adminDeleteScheduleLesson('${group}', '${day}', ${index})">${t("delete")}</button>`
              : `<span class="muted">Только superadmin</span>`
            }
          </div>
        `;

        box.appendChild(row);
      });
    });
  });
}

function adminDeleteScheduleLesson(group, day, index) {
  if (!isSuperAdmin()) {
    alert("Удалять расписание может только superadmin.");
    return;
  }

  if (!confirm("Удалить эту пару из расписания?")) return;

  if (!SCHEDULE[group] || !SCHEDULE[group].byDay[day]) return;

  SCHEDULE[group].byDay[day].splice(index, 1);

  renderScheduleAdminTable();
  renderSchedule();
}

function openSchedule() {
  renderSchedule();
  show(scrSchedule);
}

function closeSchedule() {
  if (state.group) {
    show(scrYears);
  } else {
    renderGroupsScreen();
    show(scrGroups);
  }
}

function renderSchedule() {
  const group = scheduleViewGroup || state.group || "DI-R-23-1";
  const data = SCHEDULE[group];

  if (!data) {
    scheduleTable.innerHTML = `<p class='muted'>${t("noData") || "Нет данных"}</p>`;
    return;
  }

  const viewShift = scheduleViewShift || "afternoon";

  const shiftTimes = {
    morning: ["09:00–10:20", "10:30–11:50", "12:00–13:20"],
    afternoon: ["13:30–14:50", "15:00–16:20", "16:30–17:50"],
    evening: ["18:00–19:20"]
  };

  const slots = shiftTimes[viewShift].map(time => ({ time }));

  const title = document.querySelector("#screen-schedule h2");
  if (title) title.textContent = t("scheduleTitle");

  const head = `
    <div class="thead schedule-grid-row">
      <div class="cell schedule-day-cell">${t("dayTime")}</div>
      ${slots.map(s => `
        <div class="cell schedule-time-cell">${s.time}</div>
      `).join("")}
    </div>
  `;

  const rows = data.daysOrder.map(day => {
    const lessons = data.byDay[day] || [];

    const cells = slots.map(slot => {
      const lesson = lessons.find(l => l.time === slot.time) || {};

      if (!lesson.subj) {
        return `<div class="cell schedule-empty">—</div>`;
      }

      return `
        <div class="cell schedule-lesson">
          <strong>${translateText(lesson.subj)}</strong>
          <div class="muted">${lesson.teacher || ""}</div>
          <div class="muted">${lesson.room ? `${t("aud")} ${lesson.room}` : ""}</div>
        </div>
      `;
    }).join("");

    return `
      <div class="row schedule-grid-row">
        <div class="cell schedule-day-cell">${t(day)}</div>
        ${cells}
      </div>
    `;
  }).join("");

  scheduleTable.innerHTML = head + rows;

  const shiftCurrent = document.getElementById("schedule-shift-current");
  if (shiftCurrent) {
    const labels = {
      morning: t("morning"),
      afternoon: t("afternoon"),
      evening: t("evening")
    };

    shiftCurrent.textContent = labels[scheduleViewShift] || t("afternoon");
  }

  const shiftMenu = document.getElementById("schedule-shift-menu");
  if (shiftMenu) {
    shiftMenu.innerHTML = `
      <button type="button" onclick="setScheduleShift('morning')">${t("morning")}</button>
      <button type="button" onclick="setScheduleShift('afternoon')">${t("afternoon")}</button>
      <button type="button" onclick="setScheduleShift('evening')">${t("evening")}</button>
    `;
  }
}

/* ============ НАВИГАЦИЯ ============ */
let state = {
  group: null,
  year: null,
  sem: null,
  subject: null,
  quizId: null
};

let scheduleViewGroup = "DI-R-23-1";
let scheduleViewShift = "afternoon";

function renderGroupsScreen() {
  if (!groupsList) return;

  groupsList.innerHTML = "";

  GROUPS.forEach(group => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h4>${group}</h4>
      <small>Выбрать группу</small>
    `;

    card.onclick = () => selectGroup(group);
    groupsList.appendChild(card);
  });
}

function selectGroup(group) {
  state.group = group;
  renderYears();
  show(scrYears);
}

function goBackToGroups() {
  state.group = null;
  renderGroupsScreen();
  show(scrGroups);
}

function renderYears() {
  if (!yearsList) return;

  yearsList.innerHTML = "";

  Object.keys(CATALOG).forEach(year => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h4>${year}</h4>
      <small>${Object.keys(CATALOG[year]).length} семестра(ов)</small>
    `;

    card.onclick = () => selectYear(year);
    yearsList.appendChild(card);
  });
}

function selectYear(year) {
  state.year = year;
  state.sem = null;
  state.subject = null;
  state.quizId = null;

  const semsList = document.getElementById("sems-list");
  if (!semsList) return;

  semsList.innerHTML = "";

  Object.keys(CATALOG[year]).forEach(sem => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h4>${sem}</h4>
      <small>${CATALOG[year][sem].length} предмет(ов)</small>
    `;

    card.onclick = () => selectSem(sem);
    semsList.appendChild(card);
  });

  if (crumbsSems) {
    crumbsSems.textContent = `${state.group || "Группа"} › ${year}`;
  }

  show(scrSems);
}

function goBackToYears() {
  renderYears();
  show(scrYears);
}

function selectSem(sem) {
  state.sem = sem;
  state.subject = null;
  state.quizId = null;

  if (!subjectsList) return;

  subjectsList.innerHTML = "";

  CATALOG[state.year][state.sem].forEach((s, idx) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h4>${idx + 1}. ${s.name}</h4>
    `;

    card.onclick = () => openSubject(s);
    subjectsList.appendChild(card);
  });

  if (crumbsSubj) {
    crumbsSubj.textContent = `${state.group || "Группа"} › ${state.year} › ${state.sem}`;
  }

  show(scrSubj);
}

function goBackToSems() {
  if (state.year) {
    selectYear(state.year);
  } else {
    renderYears();
    show(scrYears);
  }
}

function goBackToSubjects() {
  show(scrSubj);
}

function openSubject(s) {
  state.subject = s.name;
  state.quizId = s.quizId || null;

  if (crumbsHome) {
    crumbsHome.textContent = `${state.group || "Группа"} › ${state.year} › ${state.sem} › ${state.subject}`;
  }

  if (homeTitle) homeTitle.textContent = state.subject;

  const hasQuiz = !!state.quizId && !!QUIZZES[state.quizId] && Array.isArray(QUIZZES[state.quizId]);
  const total = hasQuiz ? QUIZZES[state.quizId].length : 0;

  if (homeTotal) homeTotal.textContent = total;

  if (subjectMeta) {
    subjectMeta.textContent = s.teacher
      ? `Преподаватель: ${s.teacher}${s.phone ? ` — ${s.phone}` : ""}`
      : "";
  }

  show(scrHome);
}

/* ============ ВИКТОРИНА ============ */
let answeredCurrent = false;
let questionLimit = 0;
let questionCounter = 0;
let currentQuestion;
let availableQuestions = [];
let availableOptions = [];
let correctAnswers = 0;
let attempt = 0;

let quizReview = [];
let quizMode = "all";
let timerInterval = null;
let timeLeft = 0;

let quizQuestions = [];
let currentViewIndex = 0;

function setNextEnabled(on) {
  if (!btnNext) return;

  btnNext.disabled = !on;
  btnNext.classList.toggle("disabled", !on);
}

function normalizeOption(opt) {
  if (typeof opt === "string") {
    return {
      text: opt,
      img: null
    };
  }

  if (opt && typeof opt === "object") {
    return {
      text: opt.text ?? "",
      img: opt.img ?? null
    };
  }

  return {
    text: String(opt ?? ""),
    img: null
  };
}

function shuffleArray(arr) {
  return arr
    .map(item => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item);
}

function setAvailableQuestions(limit = null) {
  const src = state.quizId && Array.isArray(QUIZZES[state.quizId])
    ? QUIZZES[state.quizId].map(q => ({
        ...q,
        shuffledOptions: null,
        shuffledCorrectAnswer: null
      }))
    : [];

  const shuffled = src.sort(() => Math.random() - 0.5);
  quizQuestions = limit ? shuffled.slice(0, limit) : shuffled;

  questionLimit = quizQuestions.length;
  availableQuestions = [...quizQuestions];
}

function startAllQuiz() {
  quizMode = "all";
  stopTimer();
  startQuiz(null);
}

function startRealQuiz() {
  const total = QUIZZES[state.quizId]?.length || 0;

  if (total < 25) {
    alert(`Для реального теста нужно минимум 25 вопросов. Сейчас есть: ${total}`);
    return;
  }

  quizMode = "real";
  startQuiz(25);
  startTimer(25 * 60);
}

function openQuestionsTemplate() {
  if (!state.quizId || !QUIZZES[state.quizId]) {
    alert("Для этого предмета вопросы ещё не добавлены.");
    return;
  }

  if (crumbsTemplate) {
    crumbsTemplate.textContent = `${state.group || "Группа"} › ${state.year} › ${state.sem} › ${state.subject}`;
  }

  if (questionSearch) questionSearch.value = "";

  renderQuestionsTemplate();
  show(scrTemplate);
}

function renderQuestionsTemplate() {
  if (!questionsTemplateList) return;

  const questions = QUIZZES[state.quizId] || [];
  const search = String(questionSearch?.value || "").toLowerCase().trim();

  const filtered = questions.filter(item => {
    const qText = String(item.q || "").toLowerCase();

    const optionsText = Array.isArray(item.options)
      ? item.options.map(o => String(o.text || o || "")).join(" ").toLowerCase()
      : "";

    return qText.includes(search) || optionsText.includes(search);
  });

  if (filtered.length === 0) {
    questionsTemplateList.innerHTML = `<p class="muted">Ничего не найдено.</p>`;
    return;
  }

  questionsTemplateList.innerHTML = filtered.map((item, index) => {
    const options = Array.isArray(item.options) ? item.options : [];
    const answerIndex = Number(item.answer || 0);

    return `
      <div class="question-card">
        <div class="question-card-head">
          <strong>${index + 1}. ${item.q || "Без текста вопроса"}</strong>
        </div>

        <div class="question-options">
          ${options.map((opt, i) => {
            const text = typeof opt === "string" ? opt : opt.text;
            const isCorrect = i === answerIndex;

            return `
              <div class="question-option ${isCorrect ? "right-answer" : ""}">
                <span>${i + 1}) ${text || ""}</span>
                ${isCorrect ? `<b>Правильный</b>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }).join("");
}

function getQuestionText(q) {
  return q.q || q.question || q.savol || q.text || "";
}

function getQuestionOptions(q) {
  if (Array.isArray(q.options)) return q.options;

  const arr = [
    q.option1 || q.variant1 || q.a,
    q.option2 || q.variant2 || q.b,
    q.option3 || q.variant3 || q.c,
    q.option4 || q.variant4 || q.d
  ].filter(Boolean);

  return arr.map(text => ({ text, img: "" }));
}

function getNewQuestion() {
  if (questionCounter >= questionLimit) {
    quizOver();
    return;
  }

  currentViewIndex = questionCounter;
  currentQuestion = quizQuestions[currentViewIndex];

  renderQuestion(currentViewIndex, false);

  questionCounter++;
}

function renderQuestion(index, reviewMode = false) {
  const q = quizQuestions[index];
  if (!q) return;

  currentViewIndex = index;
  currentQuestion = q;

  const saved = quizReview[index];

  answeredCurrent = !!saved;

  questionNumber.innerHTML = reviewMode
    ? `Просмотр вопроса ${index + 1} из ${questionLimit}`
    : `Вопрос ${index + 1} из ${questionLimit}`;

  questionText.innerHTML = getQuestionText(q) || "Вопрос без текста";
  optionContainer.innerHTML = "";

  const originalOptions = getQuestionOptions(q).map(normalizeOption);
  const originalCorrectAnswer = Number(q.answer ?? q.correct ?? 0);

  if (!q.shuffledOptions) {
    q.shuffledOptions = shuffleArray(
      originalOptions.map((opt, index) => ({
        ...opt,
        originalIndex: index
      }))
    );

    q.shuffledCorrectAnswer = q.shuffledOptions.findIndex(
      opt => opt.originalIndex === originalCorrectAnswer
    );
  }

  const options = q.shuffledOptions;
  const correctAnswer = q.shuffledCorrectAnswer;

  options.forEach((opt, i) => {
    const option = document.createElement("div");
    option.className = "option";
    option.id = i;
    option.innerHTML = opt.text || "Вариант пустой";

    if (saved) {
      option.classList.add("already-answered");

      if (i === correctAnswer) {
        option.classList.add("correct");
      }

      if (i === saved.selected && i !== correctAnswer) {
        option.classList.add("wrong");
      }
    } else {
      option.onclick = () => getResult(option);
    }

    optionContainer.appendChild(option);
  });

  highlightCurrentDot(index);
  setNextEnabled(true);
}

function getResult(el) {
  const id = parseInt(el.id, 10);
  const correctAnswer = Number(
    currentQuestion.shuffledCorrectAnswer ??
    currentQuestion.answer ??
    currentQuestion.correct ??
    0
  );

  if (quizReview[currentViewIndex]) return;

  if (id === correctAnswer) {
    el.classList.add("correct");
    updateAnswerIndicator("correct", currentViewIndex);
    correctAnswers++;
  } else {
    el.classList.add("wrong");
    updateAnswerIndicator("wrong", currentViewIndex);

    for (let i = 0; i < optionContainer.children.length; i++) {
      if (parseInt(optionContainer.children[i].id, 10) === correctAnswer) {
        optionContainer.children[i].classList.add("correct");
      }
    }
  }

  attempt++;

  quizReview[currentViewIndex] = {
    question: currentQuestion,
    selected: id,
    correct: correctAnswer
  };

  answeredCurrent = true;
  unclickableOptions();
  setNextEnabled(true);
}

function unclickableOptions() {
  const optionLen = optionContainer.children.length;

  for (let i = 0; i < optionLen; i++) {
    optionContainer.children[i].classList.add("already-answered");
  }
}

function answersIndicator() {
  answersIndicatorContainer.innerHTML = "";

  for (let i = 0; i < questionLimit; i++) {
    const dot = document.createElement("button");
    dot.className = "answer-dot";
    dot.textContent = i + 1;
    dot.onclick = () => renderQuestion(i, true);

    answersIndicatorContainer.appendChild(dot);
  }
}

function updateAnswerIndicator(t, index = currentViewIndex) {
  const dot = answersIndicatorContainer.children[index];
  if (!dot) return;

  dot.classList.remove("correct", "wrong");
  dot.classList.add(t);
}

function highlightCurrentDot(index) {
  [...answersIndicatorContainer.children].forEach((dot, i) => {
    dot.classList.toggle("current", i === index);
  });
}

function next() {
  const nextUnansweredIndex = quizQuestions.findIndex((_, i) => !quizReview[i]);

  if (nextUnansweredIndex === -1) {
    quizOver();
    return;
  }

  if (nextUnansweredIndex < questionCounter) {
    renderQuestion(nextUnansweredIndex, false);
    return;
  }

  getNewQuestion();
}

function quizOver() {
  stopTimer();
  show(scrRes);
  quizResult();
}

function quizResult() {
  const el = scrRes;
  if (!el) return;

  el.querySelector(".total-question").innerHTML = questionLimit;
  el.querySelector(".total-attempt").innerHTML = attempt;
  el.querySelector(".total-correct").innerHTML = correctAnswers;
  el.querySelector(".total-wrong").innerHTML = Math.max(0, attempt - correctAnswers);

  const percentage = questionLimit ? (correctAnswers / questionLimit) * 100 : 0;

  el.querySelector(".percentage").innerHTML = percentage.toFixed(2) + "%";
  el.querySelector(".total-score").innerHTML = `${correctAnswers} / ${questionLimit}`;
}

function resetQuiz() {
  questionCounter = 0;
  correctAnswers = 0;
  attempt = 0;
  availableQuestions = [];
  availableOptions = [];
  quizQuestions = [];
  currentViewIndex = 0;
  answeredCurrent = false;
  quizReview = [];

  setNextEnabled(false);
}

function startQuiz(limit = null) {
  if (
    !state.quizId ||
    !QUIZZES[state.quizId] ||
    !Array.isArray(QUIZZES[state.quizId]) ||
    QUIZZES[state.quizId].length === 0
  ) {
    alert("Для этого предмета тест ещё не добавлен.");
    return;
  }

  resetQuiz();
  setAvailableQuestions(limit);
  answersIndicator();
  show(scrQuiz);
  getNewQuestion();
}

function tryAgainQuiz() {
  const isRealTest = quizMode === "real";

  resetQuiz();
  setAvailableQuestions(isRealTest ? 25 : null);
  answersIndicator();
  show(scrQuiz);
  getNewQuestion();

  if (isRealTest) {
    startTimer(25 * 60);
  }
}

function goToHome() {
  stopTimer();
  show(scrHome);
}

function startTimer(seconds) {
  stopTimer();

  timeLeft = seconds;

  if (quizTimer) {
    quizTimer.classList.remove("hide");
  }

  updateTimerView();

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerView();

    if (timeLeft <= 0) {
      stopTimer();
      alert("Время вышло. Тест завершён.");
      quizOver();
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  if (quizTimer) {
    quizTimer.classList.add("hide");
  }
}

function updateTimerView() {
  if (!quizTimer) return;

  const min = Math.floor(timeLeft / 60);
  const sec = timeLeft % 60;

  quizTimer.textContent =
    String(min).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
}

/* ============ START ============ */
window.addEventListener("load", async () => {
  document.body.classList.add("login-mode");
  userbox?.classList.add("hide");

  updateGroupSelects();
  fillSubjectSelects();
  fillTeacherSelects();
  fillTimeSelects(); 

  await loadQuizzesFromServer();

  applyLanguage();

  const sess = getSession();

  if (sess) {
    afterLogin();
  } else {
    show(scrLogin);
  }
});