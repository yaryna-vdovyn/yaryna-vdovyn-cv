document.addEventListener("DOMContentLoaded", () => {
    // Темна та світла тема
    const htmlElement = document.documentElement;
    const themeToggleBtn = document.getElementById("theme-toggle");

    function setTheme(themeName) {
        htmlElement.setAttribute("data-theme", themeName);
        themeToggleBtn.textContent = themeName === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
    }

    // Встановлюємо тему за замовчуванням
    setTheme('light');

    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = htmlElement.getAttribute("data-theme");
        if (currentTheme === 'light') {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    });
});