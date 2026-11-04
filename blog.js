/* Blog page + blog posts: menu, cards, search, filters, post extras */
(function () {
    "use strict";

    // blog.html par "" aur blog/ ke andar posts par "../"
    const BASE = document.body.dataset.base || "";
    const POSTS = (window.BLOG_POSTS || []).slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));

    /* ---------- Menu (mobile) ---------- */
    const menuIcon = document.querySelector("#menu-icon");
    const navlist = document.querySelector(".navlist");
    if (menuIcon && navlist) {
        const icon = menuIcon.querySelector("i");
        const setMenu = (open) => {
            navlist.classList.toggle("open", open);
            menuIcon.classList.toggle("active", open);
            if (icon) {
                icon.classList.toggle("bx-menu", !open);
                icon.classList.toggle("bx-x", open);
            }
            menuIcon.setAttribute("aria-expanded", open);
            if (!open) document.querySelectorAll(".has-dropdown.open").forEach((li) => li.classList.remove("open"));
        };
        menuIcon.addEventListener("click", () => setMenu(!navlist.classList.contains("open")));
        navlist.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    }

    /* ---------- Services dropdown ---------- */
    document.querySelectorAll(".has-dropdown").forEach((item) => {
        const toggle = item.querySelector(".dropdown-toggle");
        if (!toggle) return;
        toggle.addEventListener("click", (e) => {
            e.stopPropagation();
            const open = item.classList.toggle("open");
            toggle.setAttribute("aria-expanded", open);
        });
    });
    document.addEventListener("click", (e) => {
        document.querySelectorAll(".has-dropdown.open").forEach((item) => {
            if (!item.contains(e.target)) item.classList.remove("open");
        });
    });

    /* ---------- Footer year ---------- */
    const yearEl = document.querySelector("#year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Helpers ---------- */
    const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    const formatDate = (iso) => {
        if (!iso) return "";
        const d = new Date(iso + "T00:00:00");
        return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    };

    const categoryIcon = (cat) => {
        const c = (cat || "").toLowerCase();
        if (c.includes("wordpress") || c.includes("woo")) return "bxl-wordpress";
        if (c.includes("speed") || c.includes("seo")) return "bx-tachometer";
        if (c.includes("app")) return "bx-extension";
        if (c.includes("liquid") || c.includes("theme") || c.includes("code")) return "bx-code-curly";
        if (c.includes("shopify")) return "bxl-shopify";
        return "bx-book-open";
    };

    const coverArt = (p) => `<div class="blog-cover-art" aria-hidden="true">
                    <i class='bx ${categoryIcon(p.category)}'></i>
                    <span class="blog-cover-word">${esc(p.category || "Blog")}</span>
                </div>`;

    // Image na mile (ya abhi upload na hui ho) to design wala cover khud aa jata hai
    const cover = (p) => {
        if (p.image) {
            return `<img src="${esc(BASE + p.image)}" alt="${esc(p.title)}" loading="lazy" onerror="this.outerHTML=this.nextElementSibling.innerHTML"><template>${coverArt(p)}</template>`;
        }
        return coverArt(p);
    };

    const card = (p, featured) => {
        const url = `${BASE}blog/${encodeURIComponent(p.slug)}.html`;
        return `<article class="blog-card${featured ? " blog-card--featured" : ""}">
            <a class="blog-card-cover" href="${url}" tabindex="-1" aria-hidden="true">${cover(p)}</a>
            <div class="blog-card-body">
                <div class="blog-card-meta">
                    <span class="blog-chip">${esc(p.category)}</span>
                    <span class="blog-card-date"><i class='bx bx-calendar'></i>${formatDate(p.date)}</span>
                </div>
                <h3><a href="${url}">${esc(p.title)}</a></h3>
                <p>${esc(p.excerpt)}</p>
                <div class="blog-card-foot">
                    <span class="blog-card-time"><i class='bx bx-time-five'></i>${esc(p.readTime || "")}</span>
                    <a class="blog-card-link" href="${url}">Read Article <i class='bx bx-right-arrow-alt'></i></a>
                </div>
            </div>
        </article>`;
    };

    /* ---------- Blog listing page ---------- */
    const grid = document.querySelector("#blog-grid");
    if (grid) {
        const filtersBox = document.querySelector("#blog-filters");
        const searchInput = document.querySelector("#blog-search");
        const countEl = document.querySelector("#blog-count");
        let activeCat = "All";

        const cats = ["All", ...new Set(POSTS.map((p) => p.category).filter(Boolean))];
        filtersBox.innerHTML = cats
            .map((c) => `<button type="button" class="blog-filter${c === "All" ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`)
            .join("");

        const render = () => {
            const q = (searchInput.value || "").trim().toLowerCase();
            const list = POSTS.filter((p) => {
                const inCat = activeCat === "All" || p.category === activeCat;
                const inText = !q || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(q);
                return inCat && inText;
            });

            if (!list.length) {
                grid.innerHTML = `<div class="blog-empty">
                    <i class='bx bx-search-alt'></i>
                    <h3>No articles found</h3>
                    <p>Try a different word or category.</p>
                </div>`;
            } else {
                // sab posts barabar cards mein grid ke andar
                grid.innerHTML = list.map((p) => card(p, false)).join("");
            }
            countEl.textContent = `${list.length} ${list.length === 1 ? "article" : "articles"}`;
        };

        filtersBox.addEventListener("click", (e) => {
            const btn = e.target.closest(".blog-filter");
            if (!btn) return;
            activeCat = btn.dataset.cat;
            filtersBox.querySelectorAll(".blog-filter").forEach((b) => b.classList.toggle("active", b === btn));
            render();
        });
        searchInput.addEventListener("input", render);
        render();
    }

    /* ---------- Single post page ---------- */
    const article = document.querySelector(".post-content");
    if (article) {
        // Table of contents (h2 se khud banti hai)
        const toc = document.querySelector("#post-toc");
        // sirf article ki asal headings (CTA box wali nahi)
        const heads = [...article.querySelectorAll(":scope > h2")];
        if (toc && heads.length > 1) {
            toc.innerHTML = heads
                .map((h, i) => {
                    if (!h.id) h.id = "section-" + (i + 1);
                    return `<li><a href="#${h.id}">${esc(h.textContent)}</a></li>`;
                })
                .join("");
            toc.closest(".post-toc").hidden = false;
        }

        // Reading progress bar
        const bar = document.querySelector(".post-progress span");
        if (bar) {
            const update = () => {
                const rect = article.getBoundingClientRect();
                const total = rect.height - window.innerHeight * 0.6;
                const done = Math.min(Math.max(-rect.top + 120, 0), Math.max(total, 1));
                bar.style.width = (done / Math.max(total, 1)) * 100 + "%";
            };
            window.addEventListener("scroll", update, { passive: true });
            update();
        }

        // Share links
        const pageUrl = encodeURIComponent(location.href.split("#")[0]);
        const pageTitle = encodeURIComponent(document.title);
        const share = {
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`,
            whatsapp: `https://wa.me/?text=${pageTitle}%20${pageUrl}`,
            x: `https://twitter.com/intent/tweet?text=${pageTitle}&url=${pageUrl}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`
        };
        document.querySelectorAll("[data-share]").forEach((a) => {
            const k = a.dataset.share;
            if (share[k]) a.href = share[k];
        });
        const copyBtn = document.querySelector("[data-copy-link]");
        if (copyBtn) {
            copyBtn.addEventListener("click", async () => {
                try {
                    await navigator.clipboard.writeText(location.href.split("#")[0]);
                    copyBtn.classList.add("copied");
                    copyBtn.querySelector("span").textContent = "Copied!";
                    setTimeout(() => {
                        copyBtn.classList.remove("copied");
                        copyBtn.querySelector("span").textContent = "Copy link";
                    }, 1800);
                } catch (err) { /* clipboard band ho to kuch na karein */ }
            });
        }

        // Related posts
        const related = document.querySelector("#related-grid");
        if (related) {
            const current = document.body.dataset.slug;
            const others = POSTS.filter((p) => p.slug !== current).slice(0, 3);
            if (others.length) {
                related.innerHTML = others.map((p) => card(p, false)).join("");
            } else {
                related.closest(".post-related").hidden = true;
            }
        }
    }
})();