// Sidebar toggle (mobile)
document.getElementById("sidebarToggle").addEventListener("click", function () {
    document.querySelector(".sidebar").classList.toggle("open");
});

// Submenu toggles
document.querySelectorAll(".submenu-toggle").forEach(function (toggle) {
    toggle.addEventListener("click", function (e) {
        e.preventDefault();
        this.closest(".has-submenu").classList.toggle("open");
    });
});

// Active nav link highlighting
document.querySelectorAll(".nav-link").forEach(function (link) {
    if (link.getAttribute("href") === window.location.pathname) {
        document.querySelectorAll(".nav-link.active").forEach(function (el) {
            el.classList.remove("active");
        });
        link.classList.add("active");
    }
});
