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
       DARK / LIGHT MODE
       -----------------------------------------------------
       Header mein chaand/suraj wala button.
       Website hamesha DARK mode mein khulti hai. Visitor light
       chune to sirf usi visit mein (pages badalne par) yaad rehta hai;
       browser band karke dobara aaye to phir dark.
       Light mode ke rang neeche LIGHT_CSS mein badal sakte hain.
       ===================================================== */
    const root = document.documentElement;
    const getSaved = () => { try { return sessionStorage.getItem("theme"); } catch (e) { return null; } };
    const save = (v) => { try { sessionStorage.setItem("theme", v); } catch (e) { /* private mode */ } };
    root.dataset.theme = getSaved() === "light" ? "light" : "dark";

    const L = 'html[data-theme="light"]';
    const LIGHT_CSS = `
        ${L}{--text-color:#2b1029;--bg-color:#fbf6f9;--second-bg-color:#ffffff;--hover-color:#d98e00;--on-accent:#1b0618;--muted:#5f4c5c;--line:rgba(43,16,41,.12);--non-box-shadow:0 6px 20px rgba(60,20,55,.12);--font-nen-text-shadow:none;color-scheme:light}
        ${L} body{background:var(--bg-color);color:var(--text-color)}
        ${L} :is(p,li,td,figcaption,label,small,blockquote){color:var(--muted)}
        ${L} :is(h1,h2,h3,h4,h5,h6,strong,b,th){text-shadow:none}
        ${L} .post-content strong{color:var(--text-color)}
        ${L} :is(.info-box span,.main-text span,.svc-heading span,.about-content span,.svc-back,.svc-hero-stats span,.blog-hero-tag){color:var(--muted)}
        ${L} :is(.about-content p,.home-content p,.service-box p,.svc-hero p,.svc-step p,.svc-cta p,.svc-link-card p,.footer-brand p,.footer-col ul a,.footer-bottom p,.blog-hero p,.blog-card p,.post-lead,.post-bio p,.post-toc a,.post-crumbs a){color:var(--muted)}
        ${L} :is(.post-toc a:hover,.post-toc a.active,.footer-col ul a:hover,.footer-col ul a.current,.svc-back:hover){color:var(--hover-color)}
        ${L} :is(.logo img,.footer-logo img){filter:brightness(0) saturate(100%)}
        ${L} header,${L} header.sticky{background:rgba(251,246,249,.92);box-shadow:0 1px 0 var(--line),0 6px 20px rgba(60,20,55,.06);backdrop-filter:blur(10px)}
        ${L} .navlist a{color:var(--text-color)}
        ${L} .navlist a:hover,${L} .navlist a.active{color:var(--hover-color)}
        ${L} .dropdown{background:#fff;box-shadow:0 12px 30px rgba(60,20,55,.15);border:1px solid var(--line)}
        ${L} .dropdown a{color:var(--text-color)}
        ${L} :is(#menu-icon,.btn-box .btn:not(:nth-child(2)),.btn:hover,.btn-box .btn:nth-child(2):hover,.social-icons a:hover,.port-content a i,.footer-social a:hover,.footer-cta,.back-top,.svc-btn:not(.svc-btn-outline),.svc-btn-outline:hover,.blog-filter.active,.post-content .post-btn,.post-content .post-btn--ghost:hover,.post-related-all a:hover,.svc-reel-play,.svc-reels-arrow:hover){color:var(--on-accent)}
        ${L} :is(.services-box,.svc-card,.svc-step,.svc-other,.blog-card,.post-toc,.post-bio,.post-faq details,.review-card,.svc-cta,.post-cta,.contact form,.port-box){box-shadow:0 6px 24px rgba(60,20,55,.08);border-color:var(--line)}
        ${L} .site-footer{background:#f3eaf1;border-top:1px solid var(--line)}
        ${L} :is(.footer-col a,.footer-bottom p,.footer-brand p){color:var(--muted)}
        ${L} :is(.footer-col a:hover,.footer-col a.current){color:var(--hover-color)}
        ${L} :is(input,textarea,select){background:#fff;color:var(--text-color);border-color:var(--line)}
        ${L} :is(input,textarea)::placeholder{color:#9a8797}
        ${L} pre,${L} pre code{background:#1e1b2e;color:#f1f1f1}
        ${L} :not(pre)>code{background:rgba(217,142,0,.12);color:#7a3f00}
        ${L} .svc-reels-arrow:hover{background:var(--text-color);border-color:var(--text-color);color:#fff}
        ${L} .svc-reels-dots button:not(.active){background:rgba(43,16,41,.2)}
        ${L} .site-progress span{box-shadow:none}
        .theme-toggle{width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:transparent;color:var(--text-color);display:inline-grid;place-items:center;font-size:1.5rem;cursor:pointer;flex-shrink:0;margin-left:1.5rem;transition:background .3s,color .3s,border-color .3s,transform .4s}
        .theme-toggle:hover{background:var(--hover-color);color:var(--on-accent,#1b0618);border-color:var(--hover-color);transform:rotate(-20deg)}
        ${L} .theme-toggle{border-color:var(--line)}
        /* Header: neeche wale content jitni chaurai + bada logo */
        /* Sticky aur bina sticky dono mein header ka size bilkul same */
        header,header.sticky{padding:16px 4.5%}
        header .logo{display:inline-flex;align-items:center;flex-shrink:0}
        header .logo img,header.sticky .logo img{width:180px;max-width:none;max-height:none;height:auto;image-rendering:auto}
        @media (max-width:1090px){header .logo img,header.sticky .logo img{width:170px}}
        @media (max-width:480px){header .logo img,header.sticky .logo img{width:150px}}
        @media (max-width:1090px){header,header.sticky{padding:14px 4.5%}}
        header .theme-toggle{order:2}
        header #menu-icon{order:3}
        @media (max-width:1090px){.theme-toggle{margin-left:auto;margin-right:1rem}}`;
    const themeStyle = document.createElement("style");
    themeStyle.id = "theme-style";
    themeStyle.textContent = LIGHT_CSS;
    document.head.appendChild(themeStyle);

    const themeMeta = () => {
        let m = document.querySelector('meta[name="theme-color"]');
        if (!m) { m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); }
        m.content = root.dataset.theme === "light" ? "#fbf6f9" : "#250821";
    };
    themeMeta();
    const themeIcon = () => (root.dataset.theme === "light" ? "bx-moon" : "bx-sun");
    const themeLabel = () => (root.dataset.theme === "light" ? "Switch to dark mode" : "Switch to light mode");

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
    /* =====================================================
       ABOUT SECTION VIDEO (home page)
       -----------------------------------------------------
       About Me ki gol photo ki jagah ye YouTube video chalti hai
       (bina awaaz, loop). Play button dabane par poori video
       awaaz ke saath popup mein khulti hai. "7+ / 100+ / 90+"
       wale box waise hi rehte hain.
       Wapas photo chahiye to link khaali kar dein: ""
       ===================================================== */
    const ABOUT_VIDEO = "https://youtu.be/ma-M3H6Z1gM";

    /* =====================================================
       SERVICE PAGE VIDEO (page ke upar, right side)
       -----------------------------------------------------
       Kisi aur service page par bhi video lagani ho to yahan
       us page ka naam aur YouTube link add karein, jaise:
       "shopify-store-development": "https://youtu.be/XXXX",
       ===================================================== */
    const SERVICE_VIDEOS = {
        "shopify-app-extensions": "https://youtu.be/r97Q38DfBBw",
        "liquid-theme-customization": "https://youtu.be/wIgjggxRKtg",
        "speed-seo-optimization": "https://youtu.be/fChOwrKcyW0",
        "shopify-store-development": "https://youtu.be/CFA2GvGX3Rc",
        "wordpress-websites": "https://www.youtube.com/watch?v=PWAPlRncXFQ"
    };

    const REELS = [
        { url: "https://www.youtube.com/shorts/MJa7fPkxygc", title: "Custom Shopify Stores That Sell" },
        { url: "https://www.youtube.com/shorts/IpabudyoVLo", title: "Portfolio project video" },
        { url: "https://www.youtube.com/shorts/2mJNiVDO_GA", title: "Portfolio project video" },
        { url: "https://www.youtube.com/shorts/FLaGTe6f4jI", title: "Portfolio project video" },
        { url: "https://www.youtube.com/shorts/s5baQJPADHo", title: "Shopify & WordPress Developer" },
        { url: "https://www.youtube.com/shorts/Db8rWX8bE3g", title: "Portfolio project video" },
        { url: "https://www.youtube.com/shorts/1FLzKxmO8QM", title: "Shopify Expert | Jai Kumar" }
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
            <button class="theme-toggle" type="button" aria-label="${themeLabel()}" title="${themeLabel()}"><i class='bx ${themeIcon()}'></i></button>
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

    // Dark/Light button click
    document.addEventListener("click", (e) => {
        const btn = e.target.closest(".theme-toggle");
        if (!btn) return;
        root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
        save(root.dataset.theme);
        themeMeta();
        btn.innerHTML = `<i class='bx ${themeIcon()}'></i>`;
        btn.setAttribute("aria-label", themeLabel());
        btn.title = themeLabel();
    });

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

    /* Thumbnail: wahi jo YouTube par video ka thumbnail hai.
       Pehle HD (maxres), na mile to agli best quality.
       YouTube ki 120px wali khaali image bhi skip hoti hai. */
    const THUMBS = ["maxresdefault", "sddefault", "hqdefault"];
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
            .svc-reels-track{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - (var(--per) - 1) * var(--gap)) / var(--per));gap:var(--gap);overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:2px;scroll-behavior:smooth;scrollbar-width:none;padding:8px 2px 12px}
            .svc-reels-track::-webkit-scrollbar{display:none}
            .svc-reels-track.is-centered{justify-content:center}
            .svc-reel-slide{scroll-snap-align:start;display:flex;justify-content:center}
            .svc-reel{position:relative;width:100%;max-width:300px;aspect-ratio:9/16;border-radius:18px;overflow:hidden;background:#111;border:1px solid rgba(255,255,255,.08);box-shadow:0 14px 35px rgba(0,0,0,.4);cursor:pointer;padding:0;transition:transform .3s,border-color .3s}
            .svc-reel:hover{transform:translateY(-6px);border-color:var(--hover-color,#ffbc00)}
            .svc-reel img,.svc-reel iframe{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0;display:block}
            .svc-reel.playing .svc-reel-play{display:none}
            .svc-reel-play{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2;width:58px;height:58px;border-radius:50%;background:rgba(255,188,0,.92);color:#111;display:grid;place-items:center;font-size:2.2rem;box-shadow:0 0 0 8px rgba(255,188,0,.18),0 6px 18px rgba(0,0,0,.35);transition:transform .3s}
            .svc-reel:hover .svc-reel-play{transform:translate(-50%,-50%) scale(1.1)}
            .svc-reels-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:50px;height:50px;border-radius:50%;border:2px solid var(--hover-color,#ffbc00);background:var(--hover-color,#ffbc00);color:#111;box-shadow:0 0 0 6px rgba(255,188,0,.18),0 8px 22px rgba(0,0,0,.45);font-size:1.8rem;display:grid;place-items:center;cursor:pointer;transition:background .3s,color .3s,opacity .3s}
            .svc-reels-arrow:hover{background:#fff;border-color:#fff;color:#111}
            .svc-reels-arrow:disabled{opacity:.35;cursor:default;background:var(--hover-color,#ffbc00);color:#111;box-shadow:none}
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
                    <img src="https://i.ytimg.com/vi/${r.id}/maxresdefault.jpg" data-q="0" alt="${esc(r.title)}" decoding="async" width="720" height="1280" onload="window.__reelThumb&&window.__reelThumb(this,0)" onerror="window.__reelThumb&&window.__reelThumb(this,1)">
                    <span class="svc-reel-play"><i class='bx bx-play'></i></span>`;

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

    /* ---------- About section: photo ki jagah video ---------- */
    function renderAboutVideo() {
        if (!IS_HOME) return;
        const id = ytId(ABOUT_VIDEO);
        const img = document.querySelector("#about .img-about > img");
        if (!id || !img) return;

        const style = document.createElement("style");
        style.textContent = `
            .about-video{position:relative;display:block;line-height:0}
            .about-video > img{object-fit:cover}
            .about-video-frame{position:absolute;inset:4px;border-radius:50%;overflow:hidden;opacity:0;transition:opacity .8s;pointer-events:none;background:#000}
            .about-video-frame.ready{opacity:1}
            .about-video-frame iframe{position:absolute;top:50%;left:50%;height:100%;width:177.78%;transform:translate(-50%,-50%);border:0}
            .about-video-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;width:78px;height:78px;border-radius:50%;border:0;cursor:pointer;background:var(--hover-color,#ffbc00);color:#111;display:grid;place-items:center;font-size:2.8rem;box-shadow:0 0 0 0 rgba(255,188,0,.55);animation:aboutPulse 2s infinite;transition:transform .3s}
            .about-video-play:hover{transform:translate(-50%,-50%) scale(1.08)}
            @keyframes aboutPulse{70%{box-shadow:0 0 0 22px rgba(255,188,0,0)}100%{box-shadow:0 0 0 0 rgba(255,188,0,0)}}
            .video-modal{position:fixed;inset:0;z-index:3000;background:rgba(10,2,9,.88);display:grid;place-items:center;padding:20px;backdrop-filter:blur(6px)}
            .video-modal-box{position:relative;width:min(960px,100%);aspect-ratio:16/9;border-radius:14px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.6);background:#000}
            .video-modal-box iframe{width:100%;height:100%;border:0;display:block}
            .video-modal-close{position:absolute;top:18px;right:18px;width:46px;height:46px;border-radius:50%;border:0;background:#fff;color:#111;font-size:1.9rem;display:grid;place-items:center;cursor:pointer}
            @media (max-width:640px){.about-video-play{width:62px;height:62px;font-size:2.2rem}}`;
        document.head.appendChild(style);

        // Photo hata kar video ka thumbnail (HD) + chalti video
        const wrap = document.createElement("div");
        wrap.className = "about-video";
        img.replaceWith(wrap);
        img.removeAttribute("srcset");
        img.alt = "Jai Kumar introduction video";
        img.dataset.q = "0";
        img.onload = () => window.__reelThumb && window.__reelThumb(img, 0);
        img.onerror = () => window.__reelThumb && window.__reelThumb(img, 1);
        img.src = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
        wrap.innerHTML = `<div class="about-video-frame"></div>
            <button type="button" class="about-video-play" aria-label="Watch Jai Kumar's video with sound"><i class='bx bx-play'></i></button>`;
        wrap.prepend(img);

        // Bina awaaz wali video tab load ho jab section screen par aaye (page fast rehta hai)
        const frame = wrap.querySelector(".about-video-frame");
        const loadPreview = () => {
            if (frame.firstChild) return;
            frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&playsinline=1&rel=0&disablekb=1&iv_load_policy=3" title="Jai Kumar video preview" allow="autoplay; encrypted-media" tabindex="-1" aria-hidden="true"></iframe>`;
            frame.firstChild.addEventListener("load", () => setTimeout(() => frame.classList.add("ready"), 900));
        };
        if ("IntersectionObserver" in window) {
            const io = new IntersectionObserver((entries) => {
                if (entries.some((e) => e.isIntersecting)) { loadPreview(); io.disconnect(); }
            }, { rootMargin: "200px" });
            io.observe(wrap);
        } else {
            loadPreview();
        }

        // Play button: poori video awaaz ke saath popup mein
        const closeModal = () => {
            const m = document.querySelector(".video-modal");
            if (m) m.remove();
            document.removeEventListener("keydown", onKey);
        };
        const onKey = (e) => { if (e.key === "Escape") closeModal(); };
        wrap.querySelector(".about-video-play").addEventListener("click", () => {
            const modal = document.createElement("div");
            modal.className = "video-modal";
            modal.setAttribute("role", "dialog");
            modal.setAttribute("aria-label", "Jai Kumar video");
            modal.innerHTML = `<button type="button" class="video-modal-close" aria-label="Close video"><i class='bx bx-x'></i></button>
                <div class="video-modal-box"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="Jai Kumar video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
            modal.addEventListener("click", (e) => { if (!e.target.closest(".video-modal-box")) closeModal(); });
            document.body.appendChild(modal);
            document.addEventListener("keydown", onKey);
            modal.querySelector(".video-modal-close").focus();
        });
    }

    /* ---------- Service page: hero ke right side video ---------- */
    function renderServiceVideo() {
        if (PAGE !== "services") return;
        const id = ytId(SERVICE_VIDEOS[SERVICE] || "");
        const hero = document.querySelector(".svc-hero");
        if (!id || !hero) return;

        const style = document.createElement("style");
        style.textContent = `
            .svc-hero.has-video{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);column-gap:4rem;row-gap:2.5rem;align-items:center}
            .svc-hero.has-video > .svc-hero-content,.svc-hero.has-video > .svc-hero-stats{grid-column:1}
            .svc-hero.has-video > .svc-hero-content{align-self:center}
            .svc-hero.has-video > .svc-hero-stats{align-self:start;grid-column:1 / -1;display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem}
            .svc-hero.has-video > .svc-hero-stats div{max-width:none}
            .svc-hero-video{grid-column:2;grid-row:1;align-self:center;position:relative;width:100%;aspect-ratio:16/9;border-radius:18px;overflow:hidden;background:#000;border:2px solid rgba(255,188,0,.55);box-shadow:0 0 0 8px rgba(255,188,0,.08),0 25px 60px rgba(0,0,0,.5);cursor:pointer;padding:0}
            .svc-hero-video img,.svc-hero-video iframe{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0;display:block}
            .svc-hero-video::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.45),transparent 50%);pointer-events:none}
            .svc-hero-video.playing::after,.svc-hero-video.playing .svc-hero-video-play,.svc-hero-video.playing .svc-hero-video-tag{display:none}
            .svc-hero-video-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;width:76px;height:76px;border-radius:50%;background:var(--hover-color,#ffbc00);color:#111;display:grid;place-items:center;font-size:2.8rem;box-shadow:0 0 0 0 rgba(255,188,0,.55);animation:svcVidPulse 2s infinite;transition:transform .3s}
            .svc-hero-video:hover .svc-hero-video-play{transform:translate(-50%,-50%) scale(1.08)}
            @keyframes svcVidPulse{70%{box-shadow:0 0 0 22px rgba(255,188,0,0)}100%{box-shadow:0 0 0 0 rgba(255,188,0,0)}}
            .svc-hero-video-tag{position:absolute;left:14px;bottom:14px;z-index:2;display:inline-flex;align-items:center;gap:.4rem;padding:.45rem .9rem;border-radius:30px;background:rgba(0,0,0,.6);color:#fff;font:600 .9rem Poppins,sans-serif;backdrop-filter:blur(4px)}
            .svc-hero-video-tag i{color:var(--hover-color,#ffbc00);font-size:1.1rem}
            @media (max-width:991px){
                .svc-hero.has-video{grid-template-columns:1fr}
                .svc-hero.has-video > .svc-hero-content,.svc-hero.has-video > .svc-hero-stats,.svc-hero-video{grid-column:1;grid-row:auto}
                .svc-hero-video{order:2;max-width:640px}
                .svc-hero.has-video > .svc-hero-stats{order:3;gap:.6rem}
            }
            @media (max-width:640px){.svc-hero-video-play{width:60px;height:60px;font-size:2.2rem}}`;
        document.head.appendChild(style);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "svc-hero-video";
        btn.setAttribute("aria-label", "Play video");
        btn.innerHTML = `<img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" data-q="0" alt="${(hero.querySelector("h1") || {}).textContent || "Service"} video" width="1280" height="720" fetchpriority="high"
                onload="window.__reelThumb&&window.__reelThumb(this,0)" onerror="window.__reelThumb&&window.__reelThumb(this,1)">
            <span class="svc-hero-video-play"><i class='bx bx-play'></i></span>
            <span class="svc-hero-video-tag"><i class='bx bxl-youtube'></i> Watch Video</span>`;
        hero.classList.add("has-video");
        hero.appendChild(btn);

        // Click par wahi jagah video awaaz ke saath chalti hai
        btn.addEventListener("click", () => {
            if (btn.classList.contains("playing")) return;
            btn.classList.add("playing");
            btn.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
        });
    }

    const onReady = () => { renderReels(); renderAboutVideo(); renderServiceVideo(); };
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", onReady);
    } else {
        onReady();
    }

    // Footer: page ke neeche <script>renderSiteFooter();</script> se
    window.renderSiteFooter = function () {
        const footerSlot = document.querySelector("#site-footer");
        if (footerSlot) footerSlot.outerHTML = footerHTML();
    };
})();