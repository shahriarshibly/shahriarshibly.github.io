// EDIT translations here if you want to change the wording.
const languageToggle = document.getElementById("languageToggle");
let currentLanguage = "en";

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-fi]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  const cvPath = language === "fi"
    ? "assets/Md-Sultan-Shahriar-CV-Finnish.pdf"
    : "assets/Md-Sultan-Shahriar-CV-English.pdf";
  document.getElementById("headerCv").href = cvPath;
  document.getElementById("heroCv").href = cvPath;
  languageToggle.textContent = language === "en" ? "FI" : "EN";
  languageToggle.setAttribute("aria-label", language === "en" ? "Vaihda kieleksi suomi" : "Switch language to English");
}

languageToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "fi" : "en");
});
document.getElementById("year").textContent = new Date().getFullYear();
