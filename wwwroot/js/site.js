document.addEventListener("DOMContentLoaded", () => {
    const normalizePath = (value) => {
        if (!value) {
            return "/";
        }

        const normalized = value.toLowerCase().replace(/\/+$/, "");
        return normalized === "" ? "/" : normalized;
    };

    const currentPath = normalizePath(window.location.pathname === "/" ? "/index" : window.location.pathname);

    document.querySelectorAll("[data-nav-link]").forEach((link) => {
        const linkPath = normalizePath(new URL(link.href, window.location.origin).pathname === "/" ? "/index" : new URL(link.href, window.location.origin).pathname);

        if (linkPath === currentPath) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
            const target = document.querySelector(anchor.getAttribute("href"));
            if (!target) {
                return;
            }

            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

    document.querySelectorAll("form.needs-validation").forEach((form) => {
        form.addEventListener("submit", (event) => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }

            form.classList.add("was-validated");
        });
    });
});
