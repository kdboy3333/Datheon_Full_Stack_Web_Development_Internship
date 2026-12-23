// KDBOY TECHNOLOGIES — Main JavaScript
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    const themeToggle = document.querySelector(".theme-toggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const light = document.body.classList.toggle("light-theme");
            themeToggle.textContent = light ? "☾" : "☼";
            themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
        });
    }

    const modal = document.querySelector(".project-modal");
    const detailsButton = document.querySelector(".project-details");
    const closeButton = document.querySelector(".modal-close");

    if (modal && detailsButton && closeButton) {
        detailsButton.addEventListener("click", () => modal.showModal());
        closeButton.addEventListener("click", () => modal.close());
        modal.addEventListener("click", event => {
            if (event.target === modal) modal.close();
        });
    }
});
