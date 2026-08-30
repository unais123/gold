/* ============================================================
   YARA YAHYA — interactions, chrome, plates, motion, i18n
   ============================================================ */
(function () {
  "use strict";
  const D = window.YY;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* -------------------------------------------------------
     1. INDUSTRIAL "PHOTOGRAPHY" PLATES (SVG silhouettes)
     ------------------------------------------------------- */
  let uid = 0;
  function sky(id, warm) {
    const glow = warm ? "#d06a26" : "#b1531f";
    return `
    <defs>
      <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0c0f16"/>
        <stop offset="0.42" stop-color="#20222b"/>
        <stop offset="0.72" stop-color="#5a3a2a"/>
        <stop offset="1" stop-color="#150f0f"/>
      </linearGradient>
      <radialGradient id="${id}g" cx="0.72" cy="0.82" r="0.55">
        <stop offset="0" stop-color="${glow}" stop-opacity="0.85"/>
        <stop offset="0.5" stop-color="${glow}" stop-opacity="0.25"/>
        <stop offset="1" stop-color="${glow}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#${id}s)"/>
    <circle cx="870" cy="640" r="520" fill="url(#${id}g)"/>`;
  }
  const F = "#08090c", F2 = "#0e1013", F3 = "#141821", RED = "#e0131a";

  const motifs = {
    refinery(id) {
      return sky(id) + `
      <g fill="${F2}">
        <rect x="0" y="560" width="1200" height="240"/>
      </g>
      <g fill="${F}">
        <!-- pipe rack -->
        <rect x="60" y="470" width="1080" height="10"/>
        <rect x="60" y="500" width="1080" height="8"/>
        ${Array.from({length:14},(_,i)=>`<rect x="${70+i*80}" y="470" width="8" height="120"/>`).join("")}
        <!-- towers -->
        <rect x="150" y="230" width="70" height="360"/>
        <rect x="140" y="215" width="90" height="20"/>
        <rect x="300" y="150" width="58" height="440"/>
        <rect x="292" y="135" width="74" height="18"/>
        <rect x="520" y="290" width="86" height="300"/>
        <rect x="700" y="200" width="50" height="390"/>
        <!-- horizontal vessels -->
        <rect x="820" y="500" width="220" height="46" rx="23"/>
        <rect x="900" y="430" width="180" height="40" rx="20"/>
        <!-- stack with flame -->
        <rect x="1030" y="180" width="26" height="410"/>
      </g>
      <path d="M1043 180 q -22 -34 4 -66 q 10 26 26 30 q -6 22 -30 36 Z" fill="${RED}" opacity="0.92"/>
      <g stroke="${F}" stroke-width="6" opacity="0.9">
        <line x1="185" y1="230" x2="329" y2="150"/>
        <line x1="329" y1="290" x2="563" y2="290"/>
      </g>
      <g fill="#ffcf9a" opacity="0.5">${Array.from({length:16},()=>`<circle cx="${120+Math.random()*980}" cy="${560+Math.random()*30}" r="2"/>`).join("")}</g>`;
    },
    crane(id) {
      return sky(id) + `
      <rect x="0" y="600" width="1200" height="200" fill="${F2}"/>
      <g fill="${F}">
        <!-- tower crane -->
        <rect x="470" y="120" width="20" height="490"/>
        <rect x="250" y="120" width="620" height="16"/>
        <polygon points="480,60 400,120 560,120"/>
        <rect x="250" y="130" width="14" height="70"/>
        <!-- excavator -->
        <rect x="820" y="520" width="150" height="80" rx="8"/>
        <rect x="840" y="480" width="80" height="50" rx="6"/>
        <path d="M960 540 L1080 470 L1110 500 L1000 570 Z"/>
        <rect x="815" y="590" width="170" height="26" rx="13"/>
        <!-- stacked blocks -->
        <rect x="90" y="540" width="120" height="60"/>
        <rect x="110" y="490" width="80" height="50"/>
      </g>
      <line x1="700" y1="136" x2="700" y2="360" stroke="${F}" stroke-width="5"/>
      <rect x="686" y="360" width="28" height="24" fill="${F}"/>
      <g fill="#ffcf9a" opacity="0.45">${Array.from({length:10},()=>`<circle cx="${120+Math.random()*980}" cy="${600+Math.random()*22}" r="2"/>`).join("")}</g>`;
    },
    workers(id) {
      return sky(id, true) + `
      <g fill="${F3}" opacity="0.85">
        <rect x="80" y="120" width="14" height="520"/>
        <rect x="80" y="120" width="500" height="14"/>
        <rect x="560" y="90" width="14" height="560"/>
        <line x1="80" y1="300" x2="574" y2="300"/>
      </g>
      <rect x="0" y="620" width="1200" height="180" fill="${F2}"/>
      <g fill="${F}">
        <!-- figure 1 -->
        <path d="M300 620 q-4 -70 4 -120 q-30 -14 -30 -60 q0 -46 46 -46 q46 0 46 46 q0 46 -30 60 q8 50 4 120 Z"/>
        <path d="M320 400 a34 22 0 0 1 60 0 l-6 8 a30 16 0 0 0 -48 0 Z"/>
        <!-- figure 2 -->
        <path d="M470 620 q-4 -66 3 -110 q-28 -12 -28 -54 q0 -42 42 -42 q42 0 42 42 q0 42 -28 54 q7 44 3 110 Z"/>
        <path d="M486 424 a30 20 0 0 1 54 0 l-6 8 a26 14 0 0 0 -42 0 Z"/>
      </g>
      <g fill="${RED}" opacity="0.9">
        <path d="M330 372 a30 18 0 0 1 52 0 l-4 8 a26 14 0 0 0 -44 0 Z"/>
        <path d="M492 398 a26 16 0 0 1 46 0 l-4 7 a22 12 0 0 0 -38 0 Z"/>
      </g>`;
    },
    yard(id) {
      const row = (y, cols) => Array.from({length:cols},(_,i)=>{
        const c=[F,F2,F3][(i+ y)%3];
        return `<rect x="${60+i*150}" y="${y}" width="140" height="80" fill="${c}"/>`;
      }).join("");
      return sky(id) + `
      <rect x="0" y="600" width="1200" height="200" fill="${F2}"/>
      ${row(430,8)}${row(510,8)}
      <g fill="${F}">
        <rect x="900" y="470" width="150" height="70" rx="6"/>
        <rect x="1010" y="500" width="16" height="40"/>
        <rect x="900" y="536" width="170" height="20" rx="10"/>
      </g>
      <rect x="1010" y="450" width="4" height="90" fill="${RED}" opacity="0.8"/>`;
    },
    pipeline(id) {
      return sky(id) + `
      <rect x="0" y="560" width="1200" height="240" fill="${F2}"/>
      <g fill="${F}">
        <path d="M-20 640 L1220 470 L1220 540 L-20 720 Z"/>
        <path d="M-20 500 L1220 360 L1220 400 L-20 560 Z" opacity="0.85"/>
      </g>
      <g fill="${F3}">
        ${Array.from({length:9},(_,i)=>`<rect x="${80+i*130}" y="430" width="18" height="260" transform="skewX(-6)"/>`).join("")}
      </g>
      <circle cx="360" cy="560" r="26" fill="${RED}" opacity="0.85"/>
      <circle cx="360" cy="560" r="12" fill="${F}"/>`;
    },
    city(id) {
      return sky(id) + `
      <g fill="${F3}" opacity="0.8">
        ${Array.from({length:20},(_,i)=>`<rect x="${i*62}" y="${300+Math.round(Math.abs(Math.sin(i))*160)}" width="46" height="400"/>`).join("")}
      </g>
      <g fill="${F}">
        <rect x="120" y="260" width="40" height="360"/>
        <rect x="112" y="245" width="56" height="16"/>
        <ellipse cx="500" cy="330" rx="70" ry="40"/>
        <rect x="430" y="330" width="140" height="290"/>
        <rect x="720" y="300" width="34" height="320"/>
        <rect x="900" y="220" width="30" height="400"/>
      </g>
      <path d="M912 220 q-18 -30 3 -58 q9 22 23 26 q-5 20 -26 32 Z" fill="${RED}" opacity="0.9"/>
      <g fill="#ffce97" opacity="0.55">${Array.from({length:40},()=>`<rect x="${Math.random()*1200}" y="${360+Math.random()*260}" width="3" height="3"/>`).join("")}</g>`;
    },
    fleet(id) {
      const truck = (x, s) => `
      <g fill="${F}" transform="translate(${x},520) scale(${s})">
        <rect x="0" y="-70" width="230" height="70" rx="4"/>
        <rect x="230" y="-58" width="70" height="58" rx="6"/>
        <rect x="242" y="-50" width="40" height="26" fill="${F3}"/>
        <circle cx="60" cy="8" r="20"/><circle cx="140" cy="8" r="20"/><circle cx="270" cy="8" r="20"/>
      </g>`;
      return sky(id) + `
      <rect x="0" y="540" width="1200" height="260" fill="${F2}"/>
      <line x1="0" y1="560" x2="1200" y2="560" stroke="${F}" stroke-width="3" opacity="0.6"/>
      ${truck(120,1)}${truck(620,0.8)}
      <g stroke="${RED}" stroke-width="4" stroke-dasharray="26 24" opacity="0.6"><line x1="0" y1="600" x2="1200" y2="600"/></g>`;
    },
    tower(id) {
      return sky(id) + `
      <rect x="0" y="620" width="1200" height="180" fill="${F2}"/>
      <g fill="${F}">
        <polygon points="600,80 540,620 660,620"/>
        <rect x="560" y="60" width="80" height="24"/>
        ${Array.from({length:8},(_,i)=>`<line x1="${560-i*4}" y1="${180+i*54}" x2="${640+i*4}" y2="${180+i*54}" stroke="${F}" stroke-width="6"/>`).join("")}
        <rect x="300" y="420" width="60" height="200"/>
        <rect x="860" y="380" width="70" height="240"/>
        <rect x="852" y="365" width="86" height="16"/>
      </g>
      <circle cx="600" cy="70" r="10" fill="${RED}"/>`;
    },
    plant(id) {
      return sky(id) + `
      <rect x="0" y="580" width="1200" height="220" fill="${F2}"/>
      <g fill="${F}">
        <rect x="120" y="440" width="180" height="150" rx="10"/>
        <rect x="330" y="400" width="160" height="190" rx="8"/>
        <rect x="60" y="360" width="20" height="230"/>
        <rect x="520" y="300" width="26" height="290"/>
        <rect x="600" y="420" width="500" height="10"/>
        ${Array.from({length:7},(_,i)=>`<rect x="${620+i*70}" y="420" width="8" height="170"/>`).join("")}
        <ellipse cx="960" cy="440" rx="90" ry="50"/>
        <rect x="870" y="440" width="180" height="150"/>
      </g>
      <path d="M533 300 q-16 -28 3 -54 q8 20 21 24 q-4 18 -24 30 Z" fill="${RED}" opacity="0.9"/>`;
    },
    steel(id) {
      return sky(id, true) + `
      <rect x="0" y="600" width="1200" height="200" fill="${F2}"/>
      <g stroke="${F}" stroke-width="26" fill="none">
        <line x1="120" y1="640" x2="420" y2="180"/>
        <line x1="420" y1="180" x2="720" y2="640"/>
        <line x1="720" y1="640" x2="1020" y2="180"/>
      </g>
      <g stroke="${F}" stroke-width="16"><line x1="60" y1="420" x2="1140" y2="420"/></g>
      <g fill="${F}"><rect x="960" y="120" width="18" height="200"/><rect x="880" y="120" width="180" height="14"/></g>
      <g fill="${RED}">${Array.from({length:14},()=>`<circle cx="${560+Math.random()*160}" cy="${400+Math.random()*40}" r="${1+Math.random()*3}"/>`).join("")}</g>`;
    },
    desert(id) {
      return sky(id, true) + `
      <path d="M0 640 q300 -80 600 -20 q300 60 600 -10 L1200 800 L0 800 Z" fill="${F2}"/>
      <path d="M0 700 q300 -50 600 -10 q300 40 600 -20 L1200 800 L0 800 Z" fill="${F}"/>
      <g fill="${F}" opacity="0.9">
        <rect x="820" y="360" width="20" height="300"/>
        <rect x="812" y="345" width="36" height="16"/>
        <rect x="200" y="520" width="120" height="120" rx="6"/>
      </g>
      <circle cx="880" cy="470" r="60" fill="#f0913c" opacity="0.4"/>`;
    }
  };

  function buildPlate(motif, opts = {}) {
    const id = "p" + (uid++);
    const fn = motifs[motif] || motifs.refinery;
    const tag = opts.tag ? `<div class="plate__tag">${opts.tag}</div>` : "";
    const code = opts.code ? `<div class="plate__code">${opts.code}</div>` : "";
    return `<div class="plate ${opts.gray ? "gray" : ""}" ${opts.aspect ? `style="aspect-ratio:${opts.aspect}"` : ""}>
      <svg class="motif" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${fn(id)}</svg>
      <div class="plate__corner"></div>${code}${tag}
    </div>`;
  }
  window.YY.buildPlate = buildPlate;

  // inject into [data-plate]
  function mountPlates(root = document) {
    $$("[data-plate]", root).forEach(el => {
      if (el.dataset.mounted) return;
      el.dataset.mounted = "1";
      el.innerHTML = buildPlate(el.dataset.plate, {
        tag: el.dataset.tag, code: el.dataset.code,
        gray: el.hasAttribute("data-gray"), aspect: el.dataset.aspect
      });
      // let CSS position .plate absolutely if parent is a frame
      if (el.classList.contains("fill")) {
        const p = el.firstElementChild; p.style.position = "absolute"; p.style.inset = "0"; p.style.width = "100%"; p.style.height = "100%";
      }
    });
  }

  /* -------------------------------------------------------
     2. CHROME: header, mobile menu, footer, intro, WA
     ------------------------------------------------------- */
  function navMarkup() {
    return D.nav.map(item => {
      if (item.drop) {
        return `<div class="has-drop"><a class="navlink" href="#" data-drop-toggle aria-haspopup="true">
          <span class="num">${item.n}</span><span data-i18n="${item.key}">${item.en}</span><span class="caret"></span></a></div>`;
      }
      return `<a class="navlink" href="${item.href}"><span class="num">${item.n}</span><span data-i18n="${item.key}">${item.en}</span></a>`;
    }).join("");
  }

  function dropMarkup() {
    return `<div class="drop" id="svcdrop"><div class="wrap"><div class="drop__grid">
      ${D.services.map(s => `<a class="drop__item" href="${s.href}">
        <span class="num">${s.n}</span>
        <h4 data-i18n="drop.${s.n}.t">${s.en}</h4>
        <p data-i18n="drop.${s.n}.d">${s.desc_en}</p>
        <span class="arw">→</span></a>`).join("")}
    </div></div></div>`;
  }

  function mountHeader() {
    const el = $("#site-header");
    if (!el) return;
    el.className = "header";
    el.innerHTML = `<div class="wrap">
      <a class="header__logo" href="index.html" aria-label="Yara Yahya Al Raythi — Home">
        <img class="lg-light" src="assets/logo-light.svg" alt="Yara Yahya">
        <img class="lg-dark" src="assets/logo.svg" alt="Yara Yahya">
      </a>
      <nav class="header__nav">${navMarkup()}</nav>
      <div class="header__actions">
        <div class="lang" role="group" aria-label="Language">
          <button data-lang="en">EN</button><span class="sep">|</span><button data-lang="ar">عربي</button>
        </div>
        <a class="btn btn--red" href="contact-us.html"><span data-i18n="cta.start">Start a Project</span><span class="arw">→</span></a>
      </div>
      <button class="burger" aria-label="Menu" data-menu-open><span></span><span></span><span></span></button>
    </div>`;
    el.insertAdjacentHTML("beforeend", dropMarkup());
  }

  function mountMobile() {
    const wrap = document.createElement("div");
    wrap.className = "mobilemenu"; wrap.id = "mobilemenu";
    wrap.innerHTML = `
      <div class="mobilemenu__top">
        <img src="assets/logo-light.svg" alt="Yara Yahya">
        <button class="mobilemenu__close" data-menu-close aria-label="Close">×</button>
      </div>
      <nav class="mobilemenu__nav">
        ${D.nav.filter(n=>!n.drop).map(n=>`<a href="${n.href}"><span class="num">${n.n}</span><span data-i18n="${n.key}">${n.en}</span></a>`).join("")}
        ${D.services.map(s=>`<a href="${s.href}"><span class="num">${s.n}</span><span data-i18n="drop.${s.n}.t">${s.en}</span></a>`).join("")}
      </nav>
      <div class="mobilemenu__foot">
        <div class="mobilemenu__lang"><button data-lang="en">EN</button>/<button data-lang="ar">عربي</button></div>
        <a class="btn btn--red" href="contact-us.html" style="justify-content:center"><span data-i18n="cta.start">Start a Project</span><span class="arw">→</span></a>
        <a class="tlink" href="${D.contact.phoneHref}" style="border-color:rgba(244,241,234,.3);color:#f4f1ea">${D.contact.phone}</a>
      </div>`;
    document.body.appendChild(wrap);
  }

  function footerMarkup() {
    const c = D.contact;
    return `<div class="wrap">
      <div class="footer__top">
        <div class="footer__brand">
          <img src="assets/logo-stacked-light.svg" alt="Yara Yahya Al Raythi">
          <p class="footer__statement" data-i18n="foot.statement">Reliable solutions for the work that moves industry.</p>
        </div>
        <div class="footer__col">
          <h5 data-i18n="foot.nav">Navigate</h5>
          ${D.nav.filter(n=>!n.drop).map(n=>`<a href="${n.href}" data-i18n="${n.key}">${n.en}</a>`).join("")}
        </div>
        <div class="footer__col">
          <h5 data-i18n="foot.services">Services</h5>
          ${D.services.map(s=>`<a href="${s.href}" data-i18n="drop.${s.n}.t">${s.en}</a>`).join("")}
        </div>
        <div class="footer__col">
          <h5 data-i18n="foot.contact">Contact</h5>
          <p>${c.location}</p>
          <a href="${c.phoneHref}">${c.phone}</a>
          <a href="${c.wa}" target="_blank" rel="noopener">WhatsApp →</a>
        </div>
      </div>
      <div class="footer__bottom">
        <span data-i18n="foot.rights">© 2026 Yara Yahya Al Raythi. All rights reserved.</span>
        <span>Registration ${c.reg}</span>
        <div class="footer__legal">
          <a href="#" data-i18n="foot.privacy">Privacy</a>
          <a href="#" data-i18n="foot.terms">Terms</a>
        </div>
      </div>`;
  }
  function mountFooter() {
    const el = $("#site-footer");
    if (!el) return;
    el.className = "footer"; el.innerHTML = footerMarkup();
    // drop i18n keys for services in footer/nav
    $$("[data-i18n^='drop.']").forEach(setDropI18n);
  }
  function setDropI18n(el){ /* ensures ar dict has drop keys */ }

  function mountWhatsApp() {
    const a = document.createElement("a");
    a.className = "wa"; a.href = D.contact.wa; a.target = "_blank"; a.rel = "noopener";
    a.setAttribute("aria-label", "WhatsApp");
    a.innerHTML = `<svg viewBox="0 0 24 24"><path d="M.06 24l1.68-6.15A11.9 11.9 0 1 1 12 24a11.9 11.9 0 0 1-5.7-1.45L.06 24zM6.6 20.2l.36.2a9.9 9.9 0 0 0 5.04 1.38A9.9 9.9 0 1 0 2.1 12a9.86 9.86 0 0 0 1.5 5.26l.24.38-1 3.66 3.76-1.1zM17.5 14.4c-.15-.25-.55-.4-1.15-.7s-1.36-.67-1.57-.75c-.2-.07-.36-.11-.5.11-.15.22-.57.7-.7.86-.13.15-.26.17-.48.06a8.1 8.1 0 0 1-2.4-1.48 9 9 0 0 1-1.65-2.06c-.17-.3 0-.44.13-.58.11-.11.25-.28.37-.43.13-.14.17-.25.26-.42.09-.17.04-.32-.02-.44-.06-.11-.5-1.22-.7-1.67-.18-.43-.37-.37-.5-.38h-.43c-.15 0-.4.06-.6.28-.2.22-.79.77-.79 1.88s.81 2.18.92 2.33c.11.15 1.6 2.44 3.87 3.42.54.23.96.37 1.29.48.54.17 1.03.15 1.42.09.43-.06 1.36-.55 1.55-1.09.19-.53.19-.99.13-1.09z"/></svg>`;
    document.body.appendChild(a);
  }

  function mountIntro() {
    if (reduce || sessionStorage.getItem("yy-intro")) return;
    sessionStorage.setItem("yy-intro", "1");
    const i = document.createElement("div");
    i.className = "intro";
    i.innerHTML = `<img src="assets/logo-stacked-light.svg" alt="Yara Yahya">
      <div class="intro__bar"><i></i></div>
      <div class="intro__label">Yara Yahya Al Raythi · Industrial Services</div>`;
    document.body.appendChild(i);
    document.body.style.overflow = "hidden";
    setTimeout(() => { i.classList.add("done"); document.body.style.overflow = ""; setTimeout(() => i.remove(), 700); }, 1450);
  }

  /* -------------------------------------------------------
     3. HEADER SCROLL STATE + DROPDOWN + MOBILE
     ------------------------------------------------------- */
  function headerBehaviour() {
    const header = $("#site-header");
    const hasDarkHero = document.body.hasAttribute("data-dark-hero");
    const drop = $("#svcdrop");
    const setState = () => {
      const atTop = window.scrollY < 60;
      header.classList.toggle("header--solid", !atTop);
      header.classList.toggle("header--light", atTop && hasDarkHero);
    };
    setState();
    window.addEventListener("scroll", setState, { passive: true });

    // dropdown
    const toggle = $("[data-drop-toggle]");
    if (toggle && drop) {
      const parent = toggle.closest(".has-drop");
      let over = false;
      const open = () => { drop.classList.add("open"); };
      const close = () => { drop.classList.remove("open"); };
      parent.addEventListener("mouseenter", open);
      parent.addEventListener("mouseleave", () => setTimeout(() => { if (!over) close(); }, 60));
      drop.addEventListener("mouseenter", () => over = true);
      drop.addEventListener("mouseleave", () => { over = false; close(); });
      toggle.addEventListener("click", e => { e.preventDefault(); drop.classList.toggle("open"); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    }

    // mobile
    const mm = $("#mobilemenu");
    const openM = () => { mm.classList.add("open"); document.body.style.overflow = "hidden"; };
    const closeM = () => { mm.classList.remove("open"); document.body.style.overflow = ""; };
    $$("[data-menu-open]").forEach(b => b.addEventListener("click", openM));
    $$("[data-menu-close]").forEach(b => b.addEventListener("click", closeM));
    $$("#mobilemenu a").forEach(a => a.addEventListener("click", closeM));
  }

  /* -------------------------------------------------------
     4. CURRENT PAGE HIGHLIGHT
     ------------------------------------------------------- */
  function markCurrent() {
    const path = location.pathname.split("/").pop() || "index.html";
    $$(".header__nav .navlink").forEach(a => {
      const href = a.getAttribute("href");
      if (href === path) a.setAttribute("aria-current", "page");
    });
  }

  /* -------------------------------------------------------
     5. i18n
     ------------------------------------------------------- */
  function applyLang(lang) {
    const dict = lang === "ar" ? D.i18n.ar : null;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(el => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      const key = el.getAttribute("data-i18n");
      el.innerHTML = (dict && dict[key]) ? dict[key] : el.dataset.en;
    });
    // placeholders
    $$("[data-i18n-ph]").forEach(el => {
      if (!el.dataset.enPh) el.dataset.enPh = el.getAttribute("placeholder") || "";
      const key = el.getAttribute("data-i18n-ph");
      el.setAttribute("placeholder", (dict && dict[key]) ? dict[key] : el.dataset.enPh);
    });
    $$("[data-lang]").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
    try { localStorage.setItem("yy-lang", lang); } catch (e) {}
  }
  function langButtons() {
    $$("[data-lang]").forEach(b => b.addEventListener("click", () => applyLang(b.dataset.lang)));
    let saved = "en"; try { saved = localStorage.getItem("yy-lang") || "en"; } catch (e) {}
    applyLang(saved);
  }

  /* -------------------------------------------------------
     6. REVEAL / MOTION
     ------------------------------------------------------- */
  function motion() {
    // hero title
    const hero = $(".hero");
    if (hero) requestAnimationFrame(() => setTimeout(() => hero.classList.add("in"), reduce ? 0 : 260));

    if (reduce) { $$(".rise,.reveal-img").forEach(e => e.classList.add("in")); return; }

    const io = new IntersectionObserver((ents) => {
      ents.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    $$(".rise,.reveal-img").forEach(e => io.observe(e));
  }

  /* -------------------------------------------------------
     7. COUNTERS
     ------------------------------------------------------- */
  function counters() {
    const els = $$("[data-count]");
    if (!els.length) return;
    const run = el => {
      const target = parseFloat(el.dataset.count);
      if (isNaN(target)) return;
      if (reduce) { el.textContent = el.dataset.suffix ? target + el.dataset.suffix : target; return; }
      const dur = 1200, t0 = performance.now();
      const step = t => {
        const p = Math.min((t - t0) / dur, 1);
        const val = Math.round(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = (el.dataset.prefix || "") + val + (el.dataset.suffix || "");
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((ents) => ents.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: 0.6 });
    els.forEach(e => io.observe(e));
  }

  /* -------------------------------------------------------
     8. CAPABILITIES image swap
     ------------------------------------------------------- */
  function capabilities() {
    const root = $("[data-cap]");
    if (!root) return;
    const items = $$(".cap__item", root);
    const frame = $(".cap__frame", root);
    if (!frame) return;
    // build plates for each item motif
    items.forEach((it, i) => {
      const div = document.createElement("div");
      div.innerHTML = buildPlate(it.dataset.motif || "refinery", { code: it.querySelector(".n").textContent, tag: it.querySelector(".t").textContent });
      const plate = div.firstElementChild;
      if (i === 0) plate.classList.add("show");
      frame.appendChild(plate);
      const activate = () => {
        items.forEach(x => x.classList.remove("active"));
        it.classList.add("active");
        $$(".plate", frame).forEach((p, j) => p.classList.toggle("show", j === i));
      };
      it.addEventListener("mouseenter", activate);
      it.addEventListener("click", activate);
    });
    items[0].classList.add("active");
  }

  /* -------------------------------------------------------
     9. PROCESS sticky
     ------------------------------------------------------- */
  function process() {
    const root = $("[data-process]");
    if (!root) return;
    const steps = $$(".pstep", root);
    const layers = $$(".process__media .layer", root);
    const bar = $(".process__bar i", root);
    const idxCur = $("[data-proc-cur]", root);
    const idxTot = $("[data-proc-tot]", root);
    if (idxTot) idxTot.textContent = String(steps.length).padStart(2, "0");
    const set = i => {
      steps.forEach((s, j) => s.classList.toggle("active", j === i));
      layers.forEach((l, j) => l.classList.toggle("show", j === i));
      if (bar) bar.style.width = ((i + 1) / steps.length * 100) + "%";
      if (idxCur) idxCur.textContent = String(i + 1).padStart(2, "0");
    };
    set(0);
    const io = new IntersectionObserver((ents) => {
      ents.forEach(e => { if (e.isIntersecting) set(steps.indexOf(e.target)); });
    }, { threshold: 0.55, rootMargin: "-20% 0px -30% 0px" });
    steps.forEach(s => io.observe(s));
  }

  /* -------------------------------------------------------
     10. FILTERS (equipment / roles)
     ------------------------------------------------------- */
  function filters() {
    $$("[data-filter-group]").forEach(group => {
      const btns = $$("button", group);
      const targetSel = group.dataset.filterGroup;
      const items = $$(targetSel);
      btns.forEach(b => b.addEventListener("click", () => {
        btns.forEach(x => x.classList.remove("active")); b.classList.add("active");
        const f = b.dataset.filter;
        items.forEach(it => { it.hidden = !(f === "all" || it.dataset.cat === f); });
      }));
    });
  }

  /* -------------------------------------------------------
     11. FORM
     ------------------------------------------------------- */
  function forms() {
    $$("form[data-enquiry]").forEach(f => {
      f.addEventListener("submit", e => {
        e.preventDefault();
        if (!f.checkValidity()) { f.reportValidity(); return; }
        const ok = f.querySelector(".form__ok");
        f.querySelectorAll("input,textarea,select,button").forEach(el => el.disabled = true);
        if (ok) { ok.hidden = false; ok.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); }
      });
    });
  }

  /* -------------------------------------------------------
     BOOT
     ------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    mountHeader();
    mountMobile();
    mountFooter();
    mountWhatsApp();
    mountPlates();
    markCurrent();
    headerBehaviour();
    capabilities();
    process();
    filters();
    forms();
    counters();
    motion();
    langButtons();
    mountIntro();
  });
})();
