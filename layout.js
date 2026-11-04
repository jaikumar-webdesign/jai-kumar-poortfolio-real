/* =========================================================
   SITE LAYOUT: header + footer (sab pages ke liye ek jagah)
   ---------------------------------------------------------
   Menu ya footer badalna ho to SIRF is file mein badlein,
   saare pages par khud badal jayega.

   Page par istemal:
     <body data-page="home">              -> home page
     <body data-page="services" data-service="shopify-app-extensions">
     <body data-page="blog" data-base="../">  -> blog/ folder ke andar

     <div id="site-header"></div>
     <script src="layout.js"></script>      (blog/ ke andar: ../layout.js)
     ... page ka content ...
     <div id="site-footer"></div>
     <script>renderSiteFooter();</script>

   Optional: data-wa="WhatsApp ka pehle se likha message"
   ========================================================= */
(function () {
    "use strict";

    const body = document.body;
    const BASE = body.dataset.base || "";
    const PAGE = body.dataset.page || "";
    const IS_HOME = PAGE === "home";
    const SERVICE = body.dataset.service || "";
    const NEW_TAB = 'target="_blank" rel="noopener"';

    // home page par "#about", baaqi pages par "index.html#about"
    const home = (id) => (IS_HOME ? "#" + id : BASE + "index.html#" + id);

    const waText = body.dataset.wa || "Hi Jai, I visited your portfolio and would like to discuss a project.";
    const WA = "https://wa.me/923033355927?text=" + encodeURIComponent(waText);

    const SERVICES = [
        ["shopify-store-development", "bx-store-alt", "Shopify Store"],
        ["liquid-theme-customization", "bx-code-curly", "Liquid &amp; Themes"],
        ["shopify-app-extensions", "bx-extension", "App Extensions"],
        ["speed-seo-optimization", "bx-tachometer", "Speed &amp; SEO"],
        ["wordpress-websites", "bxl-wordpress", "WordPress Sites"]
    ];

    const MENU = [
        ["home", "Home"],
        ["about", "About"],
        ["services", "Services"],
        ["skills", "Skills"],
        ["portfolio", "Portfolio"],
        ["blog", "Blog"],
        ["contact", "Contact"]
    ];

    const link = (id) => (id === "blog" ? BASE + "blog.html" : home(id));

    /* ---------- Header ---------- */
    function headerHTML() {
        const items = MENU.map(([id, name], i) => {
            const active = (id === "services" && PAGE === "services") || (id === "blog" && PAGE === "blog") ? ' class="active"' : "";
            const a = `<a href="${link(id)}" style="--i:${i + 1};"${active}>${name}</a>`;
            if (id !== "services") return `<li>${a}</li>`;
            return `<li class="has-dropdown">
                    ${a}
                    <button class="dropdown-toggle" type="button" aria-label="Show services" aria-expanded="false"><i class='bx bx-chevron-down'></i></button>
                    <ul class="dropdown">
                        ${SERVICES.map(([slug, icon, label]) => `<li><a href="${BASE}${slug}.html"><i class='bx ${icon}'></i>${label}</a></li>`).join("")}
                    </ul>
                </li>`;
        }).join("");

        return `<header${IS_HOME ? "" : ' class="sticky"'}>
            <a href="${IS_HOME ? "#home" : BASE + "index.html"}" class="logo">
                <img src="${BASE}logo.webp" alt="Jai Kumar – Shopify Expert &amp; Web Designer logo" width="1200" height="314" fetchpriority="high">
            </a>
            <ul class="navlist">${items}</ul>
            <button id="menu-icon" type="button" aria-label="Open menu" aria-expanded="false"><i class='bx bx-menu'></i></button>
        </header>`;
    }

    /* ---------- Footer + WhatsApp button ---------- */
    function footerHTML() {
        const quick = MENU.map(([id, name]) => `<li><a href="${link(id)}" ${NEW_TAB}>${name}</a></li>`).join("");
        const svc = SERVICES.map(([slug, , label]) => {
            const cur = slug === SERVICE ? ' class="current"' : "";
            return `<li><a href="${BASE}${slug}.html"${cur} ${NEW_TAB}>${label}</a></li>`;
        }).join("");

        return `<footer class="site-footer">
            <div class="footer-top">
                <div class="footer-brand">
                    <a href="${IS_HOME ? "#home" : BASE + "index.html"}" class="footer-logo"><img loading="lazy" src="${BASE}logo.webp" alt="Jai Kumar - Web Designer" width="1200" height="314"></a>
                    <p>Shopify expert with 7+ years of experience in Liquid, custom themes and Shopify app extensions. I build fast stores that sell.</p>
                    <div class="footer-social">
                        <a href="https://www.facebook.com/jaikumar3355" ${NEW_TAB} aria-label="Facebook"><i class='bx bxl-facebook'></i></a>
                        <a href="https://github.com/Jaikumar112/" ${NEW_TAB} aria-label="GitHub"><i class='bx bxl-github'></i></a>
                        <a href="https://www.behance.net/jairam14" ${NEW_TAB} aria-label="Behance"><i class='bx bxl-behance'></i></a>
                        <a href="https://www.linkedin.com/in/jai-kumar112/" ${NEW_TAB} aria-label="LinkedIn"><i class='bx bxl-linkedin'></i></a>
                        <a href="https://www.youtube.com/@webpro110" ${NEW_TAB} aria-label="YouTube"><i class='bx bxl-youtube'></i></a>
                    </div>
                </div>

                <div class="footer-col">
                    <h3>Quick Links</h3>
                    <ul>${quick}</ul>
                </div>

                <div class="footer-col">
                    <h3>Services</h3>
                    <ul>${svc}</ul>
                </div>

                <div class="footer-col footer-contact">
                    <h3>Get In Touch</h3>
                    <ul>
                        <li><i class='bx bx-map'></i><a href="https://www.google.com/maps/search/?api=1&amp;query=Hyderabad%2C%20Sindh%2C%20Pakistan" ${NEW_TAB}>Hyderabad, Sindh, Pakistan</a></li>
                        <li><i class='bx bxl-whatsapp'></i><a href="${WA}" ${NEW_TAB}>+92 303 3355927</a></li>
                    </ul>
                    <a href="${WA}" ${NEW_TAB} class="footer-cta">Start a Project</a>
                </div>
            </div>

            <div class="footer-bottom">
                <p>&copy; <span id="year">${new Date().getFullYear()}</span> Jai Kumar. All rights reserved.</p>
                <a href="${IS_HOME ? "#home" : "#top"}" class="back-top" aria-label="Back to top"><i class='bx bx-up-arrow-alt'></i></a>
            </div>
        </footer>

        <a href="${WA}" class="wa-float" ${NEW_TAB} aria-label="Chat on WhatsApp">
            <span class="wa-float-icon"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" d="M16 3.5C9.1 3.5 3.5 9 3.5 15.8c0 2.4.7 4.6 1.9 6.5L3.8 28.5l6.4-1.6c1.8 1 3.8 1.5 5.8 1.5 6.9 0 12.5-5.5 12.5-12.3S22.9 3.5 16 3.5z"/><path fill="#fff" d="M12.3 9.6c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.9c.2.2 2.6 4.1 6.4 5.6 3.2 1.2 3.8 1 4.5.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5l-2.5-1.2c-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.8-1.1-1-1.8-2.2-2-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.1-.3.1-.5 0-.7l-1.2-2.8z"/></svg></span>
        </a>`;
    }

    // Header foran (script header ke theek neeche laga hai)
    const headerSlot = document.querySelector("#site-header");
    if (headerSlot) headerSlot.outerHTML = headerHTML();

    /* ---------- Scroll progress line (top par) ----------
       Blog article par blog.js apni line chalata hai,
       baaqi sab pages par ye line poore page ka scroll dikhati hai. */
    if (!document.querySelector(".post-progress")) {
        const style = document.createElement("style");
        style.textContent =
            ".site-progress{position:fixed;top:0;left:0;right:0;height:3px;z-index:1100;pointer-events:none}" +
            ".site-progress span{display:block;width:0;height:100%;background:linear-gradient(90deg,var(--hover-color,#ffbc00),#12f7ff);box-shadow:0 0 10px rgba(18,247,255,.6)}";
        document.head.appendChild(style);

        const wrap = document.createElement("div");
        wrap.className = "site-progress";
        wrap.setAttribute("aria-hidden", "true");
        wrap.innerHTML = "<span></span>";
        body.prepend(wrap);

        const bar = wrap.firstChild;
        let ticking = false;
        const update = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.width = (max > 0 ? Math.min(window.scrollY / max, 1) * 100 : 0) + "%";
            ticking = false;
        };
        const onScroll = () => {
            if (!ticking) { ticking = true; requestAnimationFrame(update); }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        window.addEventListener("load", update);
        update();
    }

    // Footer: page ke neeche <script>renderSiteFooter();</script> se
    window.renderSiteFooter = function () {
        const footerSlot = document.querySelector("#site-footer");
        if (footerSlot) footerSlot.outerHTML = footerHTML();
    };
})();