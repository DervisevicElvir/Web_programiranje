// Tamni mod (localStorage) + Zajednicke akcije: PNG, PDF i mailto
(function () {
    const THEME_KEY = "ipi_wp1_dark_mode";

    function applyTheme(isDark) {
        document.documentElement.classList.toggle("dark-theme", isDark);
        const btn = document.getElementById("themeToggleBtn");
        if (btn) {
            btn.innerHTML = isDark ? "☀️ Svijetli mod" : "🌙 Tamni mod";
            btn.setAttribute("aria-pressed", isDark ? "true" : "false");
        }
    }

    // Primijeni sacuvanu temu odmah pri ucitavanju
    applyTheme(localStorage.getItem(THEME_KEY) === "1");

    function setupThemeButton() {
        const btn = document.getElementById("themeToggleBtn");
        if (!btn) return;
        applyTheme(localStorage.getItem(THEME_KEY) === "1");
        btn.addEventListener("click", function () {
            const nextDark = !document.documentElement.classList.contains("dark-theme");
            localStorage.setItem(THEME_KEY, nextDark ? "1" : "0");
            applyTheme(nextDark);
        });
    }

    function injectMailModal() {
        if (document.getElementById("projMailModal")) return;
        const wrap = document.createElement("div");
        wrap.id = "projMailModal";
        wrap.className = "proj-modal";
        wrap.innerHTML = `
            <div class="proj-modal-box">
                <h3>Pošalji mailom</h3>
                <p style="margin:0;font-size:13px;color:var(--muted);">Unesite adresu primaoca za otvaranje e-mail klijenta (mailto):</p>
                <input type="email" id="projMailInput" placeholder="primjer@ipi-akademija.ba" required>
                <div class="proj-modal-actions">
                    <button type="button" class="btn-proj btn-mail" id="projMailSend">Pošalji</button>
                    <button type="button" class="btn-proj btn-sec" id="projMailCancel">Poništi</button>
                </div>
            </div>
        `;
        document.body.appendChild(wrap);

        const modal = document.getElementById("projMailModal");
        const input = document.getElementById("projMailInput");
        const sendBtn = document.getElementById("projMailSend");
        const cancelBtn = document.getElementById("projMailCancel");

        document.addEventListener("click", function (e) {
            if (e.target && e.target.matches("[data-open-mail]")) {
                modal.style.display = "block";
                input.value = "";
                input.focus();
            }
        });

        cancelBtn.addEventListener("click", function () {
            modal.style.display = "none";
        });

        window.addEventListener("click", function (e) {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });

        sendBtn.addEventListener("click", function () {
            const addr = input.value.trim();
            if (!addr || !addr.includes("@")) {
                alert("Molimo unesite ispravnu e-mail adresu.");
                input.focus();
                return;
            }
            const pageTitle = document.title || "IPI Akademija - Student Fun Zone";
            const subject = encodeURIComponent("Web Programiranje Projekat 1 - " + pageTitle);
            const body = encodeURIComponent(
                "Poštovani,\n\nŠaljem sadržaj sa stranice: " + pageTitle +
                "\nIzvezite PNG/PDF prilog sa stranice i priložite ga uz ovu poruku."
            );
            window.location.href = `mailto:${encodeURIComponent(addr)}?subject=${subject}&body=${body}`;
            modal.style.display = "none";
        });
    }

    window.exportElementAsPNG = function (elementId, filename) {
        const el = document.getElementById(elementId);
        if (!el || typeof html2canvas === "undefined") {
            alert("html2canvas nije učitan.");
            return;
        }
        html2canvas(el, { useCORS: true, scale: 2 }).then(function (canvas) {
            const link = document.createElement("a");
            link.download = filename || "izvoz.png";
            link.href = canvas.toDataURL("image/png");
            link.click();
        });
    };

    window.exportElementAsPDF = function (elementId, filename) {
        const el = document.getElementById(elementId);
        if (!el || typeof html2canvas === "undefined" || !window.jspdf) {
            alert("Biblioteke za PDF izvoz nisu učitane.");
            return;
        }
        html2canvas(el, { useCORS: true, scale: 2 }).then(function (canvas) {
            const imgData = canvas.toDataURL("image/png");
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({
                orientation: canvas.width > canvas.height ? "landscape" : "portrait",
                unit: "pt",
                format: "a4"
            });
            const pageW = pdf.internal.pageSize.getWidth() - 40;
            const pageH = pdf.internal.pageSize.getHeight() - 40;
            const ratio = Math.min(pageW / canvas.width, pageH / canvas.height);
            const w = canvas.width * ratio;
            const h = canvas.height * ratio;
            const x = (pdf.internal.pageSize.getWidth() - w) / 2;
            pdf.addImage(imgData, "PNG", x, 20, w, h);
            pdf.save(filename || "izvoz.pdf");
        });
    };


    function setupNavigationDropdown() {
        document.querySelectorAll('nav li.dropdown').forEach(function (dropdown) {
            const toggle = dropdown.querySelector(':scope > .dropdown-toggle');
            if (!toggle) return;
            toggle.addEventListener('click', function (event) {
                event.preventDefault();
                const willOpen = !dropdown.classList.contains('open');
                document.querySelectorAll('nav li.dropdown.open').forEach(function (item) {
                    item.classList.remove('open');
                    const itemToggle = item.querySelector(':scope > .dropdown-toggle');
                    if (itemToggle) itemToggle.setAttribute('aria-expanded', 'false');
                });
                if (willOpen) {
                    dropdown.classList.add('open');
                    toggle.setAttribute('aria-expanded', 'true');
                } else {
                    toggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
        document.addEventListener('click', function (event) {
            if (event.target.closest('nav li.dropdown')) return;
            document.querySelectorAll('nav li.dropdown.open').forEach(function (item) {
                item.classList.remove('open');
                const toggle = item.querySelector(':scope > .dropdown-toggle');
                if (toggle) toggle.setAttribute('aria-expanded', 'false');
            });
        });
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                document.querySelectorAll('nav li.dropdown.open').forEach(function (item) {
                    item.classList.remove('open');
                    const toggle = item.querySelector(':scope > .dropdown-toggle');
                    if (toggle) toggle.setAttribute('aria-expanded', 'false');
                });
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () {
            setupThemeButton();
            setupNavigationDropdown();
            injectMailModal();
        });
    } else {
        setupThemeButton();
        setupNavigationDropdown();
        injectMailModal();
    }
})();
