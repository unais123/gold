/* ==========================================================================
   NAHACO JEWELRY — Interactions (editorial edit)
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- The Edit — curated selection ----------
     Each piece expects a photo at assets/img/<img>. If the file is
     missing, the slot shows an elegant placeholder instead. ---------- */
  var pieces = [
    { nm: "Halo Diamond Pendant", cat: "Necklaces", pr: "$1,650", img: "product-1.jpg" },
    { nm: "Éclat Drop Earrings",  cat: "Earrings",  pr: "$1,240", img: "product-2.jpg" },
    { nm: "Eternity Gold Band",   cat: "Rings",     pr: "$1,980", img: "product-3.jpg" },
    { nm: "Lumière Bracelet",     cat: "Bracelets", pr: "$3,120", img: "product-4.jpg" },
    { nm: "Celeste Studs",        cat: "Earrings",  pr: "$720",   img: "product-5.jpg" },
    { nm: "Royale Sapphire Ring", cat: "Rings",     pr: "$2,860", img: "product-6.jpg" }
  ];

  var emblem =
    '<svg class="emblem" viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle cx="60" cy="66" r="34" fill="none" stroke="#D9BE86" stroke-width="2.5"/>' +
      '<polygon points="60,20 76,36 60,60 44,36" fill="#D9BE86"/>' +
      '<text x="60" y="82" text-anchor="middle" fill="#ECE7DC" font-family="Lora, serif" font-size="34" font-weight="700">N</text>' +
    '</svg>';

  function pieceCard(p, i) {
    var delay = (i % 3) ? " d" + (i % 3) : "";
    return '' +
      '<a href="#" class="piece hoverable reveal' + delay + '">' +
        '<figure class="shot">' +
          '<img class="shot-img" src="assets/img/' + p.img + '" alt="' + p.nm + '" onerror="this.remove()" />' +
          '<div class="shot-ph">' + emblem + '<small>assets/img/' + p.img + '</small></div>' +
        '</figure>' +
        '<span class="cat">' + p.cat + '</span>' +
        '<div class="meta"><span class="nm">' + p.nm + '</span><span class="pr">' + p.pr + '</span></div>' +
      '</a>';
  }

  var grid = document.getElementById("editGrid");
  if (grid) grid.innerHTML = pieces.map(pieceCard).join("");

  /* ---------- Masthead compact + progress + back-to-top ---------- */
  var mh = document.getElementById("masthead");
  var progress = document.getElementById("progress");
  var totop = document.getElementById("totop");

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (mh) mh.classList.toggle("compact", y > 8);
    if (totop) totop.classList.toggle("show", y > 700);
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (totop) totop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Mobile drawer ---------- */
  var burger = document.getElementById("burger");
  var navLeft = document.querySelector(".mh-nav.left");
  // Build a mobile nav that merges both nav groups
  if (burger) {
    var mobile = document.createElement("nav");
    mobile.className = "mh-nav mobile";
    mobile.setAttribute("aria-label", "Mobile");
    mobile.innerHTML =
      '<a href="#collections">Collections</a>' +
      '<a href="#edit">The Edit</a>' +
      '<a href="#story">Maison</a>' +
      '<a href="#craft">Craft</a>' +
      '<a href="#press">Press</a>';
    document.getElementById("masthead").appendChild(mobile);

    function close() { mobile.classList.remove("open"); burger.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
    burger.addEventListener("click", function () {
      var open = mobile.classList.toggle("open");
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    mobile.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
  }

  /* ---------- Reveal on scroll ---------- */
  function observe() {
    var els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }
  observe();
})();
