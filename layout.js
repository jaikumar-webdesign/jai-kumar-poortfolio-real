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

    /* =====================================================
       VIDEO REELS (service pages par "Watch My Work" section)
       -----------------------------------------------------
       Har reel ka YouTube link "url" mein paste karein.
       Koi bhi link chalega: youtube.com/shorts/...,
       youtube.com/watch?v=... ya youtu.be/...
       "url" khaali ho to wo reel nahi dikhegi.
       Saari reels khaali hon to section hi nahi dikhega.

       Optional: services: ["shopify-app-extensions"]
       likhein to wo reel sirf un pages par dikhegi.
       ===================================================== */
    const REELS = [
        { url: "https://www.youtube.com/shorts/MJa7fPkxygc", title: "Custom Shopify Stores That Sell" },
        { url: "https://www.youtube.com/shorts/1FLzKxmO8QM", title: "Shopify Expert | Jai Kumar" },
        { url: "https://www.youtube.com/shorts/s5baQJPADHo", title: "Shopify & WordPress Developer" }
    ];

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
                        <a href="https://www.instagram.com/jaikumar.webdesign/" ${NEW_TAB} aria-label="Instagram"><i class='bx bxl-instagram'></i></a>
                        <a href="https://github.com/jaikumar-webdesign" ${NEW_TAB} aria-label="GitHub"><i class='bx bxl-github'></i></a>
                        <a href="https://www.behance.net/jaikumar-webdesign" ${NEW_TAB} aria-label="Behance"><i class='bx bxl-behance'></i></a>
                        <a href="https://www.linkedin.com/in/jaikumar-webdesign/" ${NEW_TAB} aria-label="LinkedIn"><i class='bx bxl-linkedin'></i></a>
                        <a href="https://www.youtube.com/@jaikumar-webdesign" ${NEW_TAB} aria-label="YouTube"><i class='bx bxl-youtube'></i></a>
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

    /* ---------- Video reels: home page + service pages ----------
       Mobile: 1 reel + slider | Tablet: 2 | Laptop: 4
       Jitni reels screen par aa sakti hain us se zyada hon,
       tab hi arrows aur dots (slider) dikhte hain. */
    const ytId = (url) => {
        const m = String(url).match(/(?:shorts\/|embed\/|youtu\.be\/|[?&]v=)([\w-]{11})/);
        return m ? m[1] : "";
    };

    /* HD thumbnail: pehle poori khadi (9:16) HD image, na mile to
       agli best quality. YouTube ki 120px wali khaali image bhi skip. */
    const THUMBS = ["oardefault", "maxresdefault", "sddefault", "hqdefault"];
    window.__reelThumb = function (img, failed) {
        if (!failed && img.naturalWidth > 120) return;
        const q = +img.dataset.q + 1;
        if (q >= THUMBS.length) return;
        img.dataset.q = q;
        img.src = img.src.replace(/\/[a-z0-9]+\.jpg$/i, "/" + THUMBS[q] + ".jpg");
    };

    function renderReels() {
        if (PAGE !== "services" && !IS_HOME) return;
        const reels = REELS
            .map((r) => ({ ...r, id: ytId(r.url) }))
            .filter((r) => r.id && (IS_HOME || !r.services || r.services.includes(SERVICE)));
        if (!reels.length) return;

        // Home: "My Services" ke baad | Service page: CTA box se pehle
        let anchor;
        if (IS_HOME) {
            const svc = document.querySelector("#services");
            anchor = (svc && svc.nextElementSibling) || document.querySelector("#contact") || document.querySelector("#site-footer, footer.site-footer");
        } else {
            const cta = document.querySelector(".svc-cta");
            anchor = cta ? cta.closest("section") : document.querySelector("#site-footer, footer.site-footer");
        }
        if (!anchor) return;

        const style = document.createElement("style");
        style.textContent = `
            .svc-reels{--per:4;--gap:1.5rem}
            .svc-reels-home .svc-reels-wrap,.svc-reels-home .svc-reels-dots{width:100%}
            .svc-reels-wrap{position:relative;max-width:1200px;margin:0 auto}
            .svc-reels-track{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - (var(--per) - 1) * var(--gap)) / var(--per));gap:var(--gap);overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;padding:8px 2px 12px}
            .svc-reels-track::-webkit-scrollbar{display:none}
            .svc-reels-track.is-centered{justify-content:center}
            .svc-reel-slide{scroll-snap-align:start;display:flex;justify-content:center}
            .svc-reel{position:relative;width:100%;max-width:300px;aspect-ratio:9/16;border-radius:18px;overflow:hidden;background:#111;border:1px solid rgba(255,255,255,.08);box-shadow:0 14px 35px rgba(0,0,0,.4);cursor:pointer;padding:0;transition:transform .3s,border-color .3s}
            .svc-reel:hover{transform:translateY(-6px);border-color:var(--hover-color,#ffbc00)}
            .svc-reel img,.svc-reel iframe{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0;display:block}
            .svc-reel::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.85),transparent 45%);pointer-events:none}
            .svc-reel.playing::after,.svc-reel.playing .svc-reel-play,.svc-reel.playing .svc-reel-title{display:none}
            .svc-reel-play{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2;width:66px;height:66px;border-radius:50%;background:var(--hover-color,#ffbc00);color:#111;display:grid;place-items:center;font-size:2.4rem;box-shadow:0 0 0 10px rgba(255,188,0,.2);transition:transform .3s}
            .svc-reel:hover .svc-reel-play{transform:translate(-50%,-50%) scale(1.1)}
            .svc-reel-title{position:absolute;left:1rem;right:1rem;bottom:1rem;z-index:2;color:#fff;font:600 1rem/1.4 Poppins,sans-serif;text-align:left}
            .svc-reels-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.15);background:rgba(20,5,18,.85);color:#fff;font-size:1.8rem;display:grid;place-items:center;cursor:pointer;transition:background .3s,color .3s,opacity .3s}
            .svc-reels-arrow:hover{background:var(--hover-color,#ffbc00);color:#111}
            .svc-reels-arrow:disabled{opacity:.3;cursor:default;background:rgba(20,5,18,.85);color:#fff}
            .svc-reels-prev{left:-23px}.svc-reels-next{right:-23px}
            .svc-reels-dots{display:flex;justify-content:center;gap:.5rem;margin-top:1rem}
            .svc-reels-dots button{width:10px;height:10px;border-radius:10px;border:0;padding:0;background:rgba(255,255,255,.25);cursor:pointer;transition:width .3s,background .3s}
            .svc-reels-dots button.active{width:28px;background:var(--hover-color,#ffbc00)}
            .svc-reels:not(.has-slider) .svc-reels-arrow,.svc-reels:not(.has-slider) .svc-reels-dots{display:none}
            @media (max-width:1000px){.svc-reels{--per:2}}
            @media (max-width:640px){
                .svc-reels{--per:1}
                .svc-reel{max-width:290px}
                .svc-reels-prev{left:0}.svc-reels-next{right:0}
                .svc-reels-arrow{width:40px;height:40px}
            }`;
        document.head.appendChild(style);

        const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
        const thumb = (r) => `
                    <img src="https://i.ytimg.com/vi/${r.id}/oardefault.jpg" data-q="0" alt="${esc(r.title)}" loading="lazy" decoding="async" width="720" height="1280" onload="window.__reelThumb&&window.__reelThumb(this,0)" onerror="window.__reelThumb&&window.__reelThumb(this,1)">
                    <span class="svc-reel-play"><i class='bx bx-play'></i></span>
                    <span class="svc-reel-title">${esc(r.title)}</span>`;

        const section = document.createElement("section");
        section.className = IS_HOME ? "svc-reels svc-reels-home" : "svc-section svc-reels";
        if (IS_HOME) section.id = "reels";
        section.innerHTML = `
            ${IS_HOME
                ? `<div class="main-text"><span>Watch My Work</span><h2>Video Reels</h2></div>`
                : `<div class="svc-heading"><span>Watch My Work</span><h2>Video Reels</h2></div>`}
            <div class="svc-reels-wrap">
                <button type="button" class="svc-reels-arrow svc-reels-prev" aria-label="Previous video"><i class='bx bx-chevron-left'></i></button>
                <div class="svc-reels-track">
                    ${reels.map((r, i) => `
                    <div class="svc-reel-slide">
                        <button type="button" class="svc-reel" data-i="${i}" aria-label="Play video: ${esc(r.title)}">${thumb(r)}</button>
                    </div>`).join("")}
                </div>
                <button type="button" class="svc-reels-arrow svc-reels-next" aria-label="Next video"><i class='bx bx-chevron-right'></i></button>
            </div>
            <div class="svc-reels-dots"></div>`;
        anchor.parentNode.insertBefore(section, anchor);

        const track = section.querySelector(".svc-reels-track");
        const slides = [...track.children];
        const prev = section.querySelector(".svc-reels-prev");
        const next = section.querySelector(".svc-reels-next");
        const dotsBox = section.querySelector(".svc-reels-dots");

        const perView = () => parseInt(getComputedStyle(section).getPropertyValue("--per"), 10) || 1;
        const step = () => (slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth);
        const current = () => Math.round(track.scrollLeft / step());
        const pages = () => Math.max(slides.length - perView() + 1, 1);
        const goTo = (i) => track.scrollTo({ left: Math.max(0, Math.min(i, pages() - 1)) * step() });

        // Chalti hui video band karke wapas thumbnail
        const stopAll = () => {
            track.querySelectorAll(".svc-reel.playing").forEach((btn) => {
                btn.classList.remove("playing");
                btn.innerHTML = thumb(reels[btn.dataset.i]);
            });
        };

        const update = () => {
            const slider = slides.length > perView();
            section.classList.toggle("has-slider", slider);
            track.classList.toggle("is-centered", !slider);
            if (!slider) return;
            const n = pages(), c = Math.min(current(), n - 1);
            if (dotsBox.children.length !== n) {
                dotsBox.innerHTML = Array.from({ length: n }, (_, i) => `<button type="button" aria-label="Go to video ${i + 1}"></button>`).join("");
            }
            [...dotsBox.children].forEach((d, i) => d.classList.toggle("active", i === c));
            prev.disabled = c <= 0;
            next.disabled = c >= n - 1;
        };

        prev.addEventListener("click", () => { stopAll(); goTo(current() - 1); });
        next.addEventListener("click", () => { stopAll(); goTo(current() + 1); });
        dotsBox.addEventListener("click", (e) => {
            const i = [...dotsBox.children].indexOf(e.target);
            if (i > -1) { stopAll(); goTo(i); }
        });

        let t;
        track.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(update, 80); }, { passive: true });
        window.addEventListener("resize", update);
        update();

        // Click par hi YouTube load hota hai, is se page fast rehta hai
        track.addEventListener("click", (e) => {
            const btn = e.target.closest(".svc-reel");
            if (!btn || btn.classList.contains("playing")) return;
            stopAll();
            const r = reels[btn.dataset.i];
            btn.classList.add("playing");
            btn.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${r.id}?autoplay=1&rel=0&playsinline=1" title="${esc(r.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", renderReels);
    } else {
        renderReels();
    }

    // Footer: page ke neeche <script>renderSiteFooter();</script> se
    window.renderSiteFooter = function () {
        const footerSlot = document.querySelector("#site-footer");
        if (footerSlot) footerSlot.outerHTML = footerHTML();
    };
})();