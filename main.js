const body = document.body;
const nav = document.querySelector(".navbar");

const btn = document.createElement("button");
btn.className = "theme-btn";
nav.appendChild(btn);

function toggleTheme(isDark) {
    const icons = document.querySelectorAll(".social-links img, .pay-box img, .search-container button img, .overlay-left img, .overlay-right img");

    if (isDark) {
        body.classList.add("dark-mode");
        btn.innerHTML = "☀️ Light";
        for (let i = 0; i < icons.length; i++) {
            icons[i].style.filter = "invert(1) brightness(2)";
        }
    } else {
        body.classList.remove("dark-mode");
        btn.innerHTML = "🌙 Dark";
        for (let i = 0; i < icons.length; i++) {
            icons[i].style.filter = "invert(0) brightness(0)";
        }
    }
    localStorage.setItem("mode", isDark ? "dark" : "light");
}

btn.onclick = () => {
    const isDark = !body.classList.contains("dark-mode");
    toggleTheme(isDark);
};

const savedMode = localStorage.getItem("mode") === "dark";
toggleTheme(savedMode);