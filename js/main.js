/* ==========================================================================
   NAHACO JEWELRY — ECOM-style storefront interactions
   ========================================================================== */
(function () {
  "use strict";

  var GOLD = "#B8894A";
  function emblem(kind) {
    var inner = kind === "ring"
      ? '<circle cx="60" cy="62" r="26" fill="none" stroke="' + GOLD + '" stroke-width="7"/>'
      : kind === "gem"
      ? '<polygon points="60,28 84,52 60,88 36,52" fill="' + GOLD + '"/>'
      : '<circle cx="60" cy="64" r="30" fill="none" stroke="' + GOLD + '" stroke-width="2.4"/><polygon points="60,24 74,38 60,58 46,38" fill="' + GOLD + '"/>';
    return '<svg class="emblem" viewBox="0 0 120 120" aria-hidden="true">' + inner + '</svg>';
  }

  /* Swatch colors (metals/gems) */
  var SW = { gold: "#C9A24B", rose: "#E4B4A0", silver: "#CBCBD0", navy: "#16294D", emerald: "#2E6E5E", onyx: "#1A1A1A", blue: "#2F5FBF" };
  function swatches(keys) { return '<div class="swatches">' + keys.map(function (k) { return '<i style="background:' + (SW[k] || "#ccc") + '"></i>'; }).join("") + "</div>"; }

  /* Product data */
  var PRODUCTS = [
    { nm: "Aurora Solitaire Ring", cat: "Rings", now: "$2,480", was: "$2,900", off: "-14%", isNew: true, kind: "gem", sw: ["gold","rose","silver"] },
    { nm: "Halo Diamond Pendant", cat: "Necklaces", now: "$1,650", off: null, isNew: true, kind: "gem", sw: ["gold","silver"] },
    { nm: "Éclat Drop Earrings", cat: "Earrings", now: "$1,240", was: "$1,480", off: "-16%", isNew: false, kind: "gem", sw: ["gold","rose","onyx"] },
    { nm: "Eternity Gold Band", cat: "Rings", now: "$1,980", off: null, isNew: false, kind: "ring", sw: ["gold","silver"] },
    { nm: "Lumière Tennis Bracelet", cat: "Bracelets", now: "$3,120", was: "$3,600", off: "-13%", isNew: false, kind: "ring", sw: ["gold","silver","navy"] },
    { nm: "Celeste Stud Earrings", cat: "Earrings", now: "$720", off: null, isNew: true, kind: "gem", sw: ["gold","rose"] },
    { nm: "Royale Sapphire Ring", cat: "Rings", now: "$2,860", off: null, isNew: false, kind: "gem", sw: ["navy","blue","silver"] },
    { nm: "Aria Layered Necklace", cat: "Necklaces", now: "$980", was: "$1,150", off: "-15%", isNew: false, kind: "logo", sw: ["gold","rose","emerald"] }
  ];

  function card(p, i) {
    var badges = "";
    if (p.off) badges += '<span class="badge sale">' + p.off + "</span>";
    if (p.isNew) badges += '<span class="badge new">New</span>';
    var img = "product-" + (i + 1) + ".jpg";
    var was = p.was ? '<span class="was">' + p.was + "</span>" : "";
    return '' +
      '<article class="pcard">' +
        '<div class="pmedia hoverable">' +
          '<div class="pbadges">' + badges + "</div>" +
          '<button class="pfav" aria-label="Add to wishlist"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 5.6a5.5 5.5 0 00-7.8 0L12 6.6l-1-1a5.5 5.5 0 10-7.8 7.8l1 1L12 22l7.8-7.6 1-1a5.5 5.5 0 000-7.8z"/></svg></button>' +
          '<figure class="shot"><img class="shot-img" src="assets/img/' + img + '" alt="' + p.nm + '" onerror="this.remove()" /><div class="shot-ph">' + emblem(p.kind) + "<small>" + img + "</small></div></figure>" +
        "</div>" +
        '<div class="pinfo">' +
          "<div><div class=\"nm\">" + p.nm + '</div><div class="pr"><span class="now">' + p.now + "</span>" + was + "</div>" + swatches(p.sw) + "</div>" +
        "</div>" +
      "</article>";
  }

  function render(el, list) { if (el) el.innerHTML = list.map(card).join(""); }

  render(document.getElementById("newArrivals"), PRODUCTS.slice(0, 3));
  render(document.getElementById("splitGrid"), PRODUCTS.slice(3, 5).concat(PRODUCTS.slice(5, 7)));
  var best = document.getElementById("bestSellers");
  render(best, PRODUCTS.slice(0, 8));

  /* Best-seller filter pills */
  var pills = document.getElementById("pills");
  if (pills && best) {
    pills.addEventListener("click", function (e) {
      var b = e.target.closest(".pill"); if (!b) return;
      pills.querySelectorAll(".pill").forEach(function (p) { p.classList.remove("on"); });
      b.classList.add("on");
      var f = b.getAttribute("data-f");
      var list = f === "all" ? PRODUCTS.slice(0, 8) : PRODUCTS.filter(function (p) { return p.cat === f; });
      best.innerHTML = list.map(card).join("");
      revealAll(best);
    });
  }

  /* Instagram tiles */
  var ig = document.getElementById("ig");
  if (ig) {
    var tiles = "";
    for (var k = 0; k < 5; k++) tiles += '<a href="#" class="igt hoverable"><figure class="shot"><img class="shot-img" src="assets/img/ig-' + (k + 1) + '.jpg" alt="Instagram post" onerror="this.remove()" /><div class="shot-ph">' + emblem(k % 2 ? "gem" : "logo") + "</div></figure></a>";
    ig.innerHTML = tiles;
  }

  /* Testimonials */
  var testi = document.getElementById("testi");
  if (testi) {
    var T = [
      { q: "The most quietly beautiful ring I have ever owned.", by: "Sofia R." },
      { q: "Flawless craftsmanship — it draws compliments everywhere.", by: "James M." },
      { q: "From the box to the certificate, a true luxury experience.", by: "Amara C." },
      { q: "They captured exactly what I imagined. Simply perfect.", by: "Noah E." }
    ];
    testi.innerHTML = T.map(function (t, i) {
      return '<article class="tcard hoverable"><figure class="shot"><img class="shot-img" src="assets/img/testi-' + (i + 1) + '.jpg" alt="Client" onerror="this.remove()" /><div class="shot-ph">' + emblem("logo") + "</div></figure>" +
        '<div class="tq"><p>"' + t.q + '"</p><div class="by"><span>By ' + t.by + '</span><span class="stars">★★★★★</span></div></div></article>';
    }).join("");
  }

  /* Wishlist / cart demo */
  document.addEventListener("click", function (e) {
    var fav = e.target.closest(".pfav");
    if (fav) { fav.classList.toggle("on"); }
  });

  /* Nav sticky + progress + back-to-top */
  var nav = document.getElementById("nav");
  var progress = document.getElementById("progress");
  var totop = document.getElementById("totop");
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle("stuck", y > 60);
    if (totop) totop.classList.toggle("show", y > 800);
    if (progress) { var h = document.documentElement.scrollHeight - window.innerHeight; progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%"; }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (totop) totop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* Mobile drawer */
  var burger = document.getElementById("burger");
  var drawer = document.getElementById("drawer");
  if (burger && drawer) {
    burger.addEventListener("click", function () {
      var open = drawer.classList.toggle("open");
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    drawer.addEventListener("click", function (e) { if (e.target.tagName === "A") { drawer.classList.remove("open"); burger.classList.remove("open"); } });
  }

  /* Reveal */
  function revealAll(scope) {
    var els = (scope || document).querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }
  revealAll();
})();
