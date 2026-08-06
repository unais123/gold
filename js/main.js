/* ==========================================================================
   NAHACO JEWELRY — Interactions
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- Product data (rendered into the grid) ---------- */
  var products = [
    { name: "Aurora Solitaire Ring", cat: "Rings", now: "$2,480", was: "$2,900", tag: "Bestseller", rating: "4.9", reviews: 214 },
    { name: "Halo Diamond Pendant", cat: "Necklaces", now: "$1,650", was: null, tag: "New", rating: "5.0", reviews: 98 },
    { name: "Éclat Drop Earrings", cat: "Earrings", now: "$1,240", was: "$1,480", tag: "-16%", rating: "4.8", reviews: 156 },
    { name: "Eternity Gold Band", cat: "Rings", now: "$1,980", was: null, tag: null, rating: "4.9", reviews: 187 },
    { name: "Lumière Tennis Bracelet", cat: "Bracelets", now: "$3,120", was: "$3,600", tag: "Bestseller", rating: "5.0", reviews: 72 },
    { name: "Celeste Stud Earrings", cat: "Earrings", now: "$720", was: null, tag: "New", rating: "4.7", reviews: 240 },
    { name: "Royale Sapphire Ring", cat: "Rings", now: "$2,860", was: null, tag: null, rating: "4.9", reviews: 64 },
    { name: "Aria Layered Necklace", cat: "Necklaces", now: "$980", was: "$1,150", tag: "-15%", rating: "4.8", reviews: 132 }
  ];

  function starRow(rating, reviews) {
    return '<div class="product-rating">' +
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 5.9 6.1.5-4.6 4 1.4 6L12 15.9 6.7 18.4l1.4-6-4.6-4 6.1-.5z"/></svg>' +
      '<span>' + rating + ' (' + reviews + ')</span></div>';
  }

  function productCard(p, i) {
    var tag = p.tag ? '<span class="product-tag">' + p.tag + '</span>' : '';
    var was = p.was ? '<span class="was">' + p.was + '</span>' : '';
    var delay = (i % 4) ? ' d' + (i % 4) : '';
    return '' +
      '<article class="product-card reveal' + delay + '">' +
        '<div class="product-media">' +
          tag +
          '<button class="product-fav" aria-label="Add to wishlist">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 5.6a5.5 5.5 0 00-7.8 0L12 6.6l-1-1a5.5 5.5 0 10-7.8 7.8l1 1L12 22l7.8-7.6 1-1a5.5 5.5 0 000-7.8z"/></svg>' +
          '</button>' +
          '<svg class="emblem logo-svg" viewBox="0 0 200 200" aria-hidden="true">' +
            '<circle cx="100" cy="112" r="56" fill="none" stroke="url(#nahacoGoldV)" stroke-width="6"/>' +
            '<polygon points="100,28 126,54 100,90 74,54" fill="url(#nahacoGoldV)"/>' +
            '<text x="100" y="136" text-anchor="middle" fill="#16294D" font-family="Playfair Display, serif" font-size="60" font-weight="700">N</text>' +
          '</svg>' +
          '<button class="btn btn-navy product-add">Add to Cart</button>' +
        '</div>' +
        '<div class="product-info">' +
          '<span class="product-cat">' + p.cat + '</span>' +
          '<h3>' + p.name + '</h3>' +
          starRow(p.rating, p.reviews) +
          '<div class="product-price"><span class="now">' + p.now + '</span>' + was + '</div>' +
        '</div>' +
      '</article>';
  }

  var grid = document.getElementById("productsGrid");
  if (grid) {
    grid.innerHTML = products.map(productCard).join("");
  }

  /* ---------- Cart counter demo ---------- */
  var cartCount = document.querySelector(".cart-count");
  document.addEventListener("click", function (e) {
    var addBtn = e.target.closest(".product-add");
    if (addBtn && cartCount) {
      var n = parseInt(cartCount.textContent, 10) || 0;
      cartCount.textContent = n + 1;
      addBtn.textContent = "Added ✓";
      setTimeout(function () { addBtn.textContent = "Add to Cart"; }, 1400);
    }
    var fav = e.target.closest(".product-fav");
    if (fav) { fav.style.color = fav.style.color === "rgb(154, 111, 48)" ? "" : "#9A6F30"; }
  });

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById("header");
  var scrollTop = document.getElementById("scrollTop");
  var progress = document.getElementById("scrollProgress");

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle("scrolled", y > 10);
    if (scrollTop) scrollTop.classList.toggle("show", y > 600);
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (scrollTop) {
    scrollTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  function closeMenu() {
    if (!toggle || !links) return;
    toggle.classList.remove("open");
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      links.classList.add("mobile");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeMenu();
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
})();
