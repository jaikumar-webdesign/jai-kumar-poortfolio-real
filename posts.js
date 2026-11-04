/* =========================================================
   BLOG POSTS LIST
   ---------------------------------------------------------
   Naya post add karne ke 3 steps:

   1. blog/post-template.html ki copy banayein aur naam
      rakhein, jaise:  blog/how-to-add-size-chart.html
      (sirf chhote letters aur "-" use karein)

   2. Us file mein title, description aur article likhein.

   3. Neeche list mein SAB SE UPAR naya { ... } block add karein.
      "slug" bilkul file ke naam jaisa ho (bina .html ke).

   Image (optional): blog/images/ folder mein .webp rakhein,
   phir  image: "blog/images/aap-ki-image.webp"  likhein.
   Image na ho to card par khud design wala cover banega.

   Har block ke aakhir mein comma (,) zaroor lagayein.
   ========================================================= */

window.BLOG_POSTS = [
    {
        slug: "how-to-build-a-skincare-store-on-shopify",
        title: "How to Build a Skincare Store on Shopify: Step-by-Step Guide",
        excerpt: "Plan collections, add products with sizes and ingredients, build routines and earn trust, using Bee Naturals, a real store I built, as the example.",
        category: "Shopify Store",
        date: "2026-11-04",
        readTime: "9 min read",
        image: "blog/images/how-to-build-a-skincare-store-on-shopify.webp"
    },
    {
        slug: "what-are-shopify-app-extensions",
        title: "What Are Shopify App Extensions? A Simple Guide for Store Owners",
        excerpt: "Learn what Shopify app extensions are, the main types, and how they add custom features to your store without touching theme code.",
        category: "Shopify Apps",
        date: "2026-11-03",
        readTime: "8 min read",
        image: "blog/images/what-are-shopify-app-extensions.webp"
    }
];