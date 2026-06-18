"use strict";

/* 
   PAGE ROUTING
    */
function showPage(id) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  const target = document.getElementById("page-" + id);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

// Wire all data-page attributes
document.addEventListener("click", function (e) {
  const el = e.target.closest("[data-page]");
  if (el) {
    e.preventDefault();
    showPage(el.dataset.page);
  }
});

/* 
   NAVBAR INTERACTIONS
    */
function initNavbarInteractions() {
  const navItems = document.querySelectorAll(".nav-item[data-has-dropdown]");

  navItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      if (window.innerWidth <= 1100) {
        e.preventDefault();
        e.stopPropagation();
        this.classList.toggle("open");
        return;
      }

      e.stopPropagation();
      const isOpen = this.classList.contains("open");
      navItems.forEach((i) => i.classList.remove("open"));
      if (!isOpen) this.classList.add("open");
    });
  });

  document.querySelectorAll(".nav-hamburger").forEach((button) => {
    button.addEventListener("click", function (e) {
      e.stopPropagation();
      const links = document.querySelector(".nav-links");
      if (links) links.classList.toggle("open");
    });
  });

  document.querySelectorAll(".profile-avatar").forEach((avatar) => {
    avatar.addEventListener("click", function (e) {
      e.stopPropagation();
      const dropdown = this.closest(".profile-dropdown");
      if (!dropdown) return;
      dropdown.classList.toggle("active");
    });
  });

  document.querySelectorAll(".profile-link.logout").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      logoutUser();
    });
  });

  document.addEventListener("click", () => {
    navItems.forEach((item) => item.classList.remove("open"));
    document
      .querySelectorAll(".profile-dropdown.active")
      .forEach((dropdown) => dropdown.classList.remove("active"));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      navItems.forEach((item) => item.classList.remove("open"));
      document
        .querySelectorAll(".nav-links.open")
        .forEach((links) => links.classList.remove("open"));
      document
        .querySelectorAll(".profile-dropdown.active")
        .forEach((dropdown) => dropdown.classList.remove("active"));
    }
  });
}

function highlightActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll("#navbar-container a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    const targetPage = href.split("/").pop();
    const isActive =
      currentPage === targetPage ||
      (currentPage === "" && targetPage === "index.html");

    link.classList.toggle("active", isActive);
    const parentItem = link.closest(".nav-item");
    if (parentItem) parentItem.classList.toggle("active", isActive);
    const cardItem = link.closest(".nav-card-item");
    if (cardItem) cardItem.classList.toggle("active", isActive);
  });
}

/* 
   MARKET TABLE
    */
const MARKET_DATA = {
  popular: [
    {
      sym: "BTC",
      name: "Bitcoin",
      color: "#f7931a",
      price: "$80090.45",
      chg: "0.58%",
      vol: "$150,895,367.00",
      up: true,
    },
    {
      sym: "ETH",
      name: "Ethereum",
      color: "#627eea",
      price: "$2577.89",
      chg: "1.06%",
      vol: "$867,906,16.00",
      up: true,
    },
    {
      sym: "BNB",
      name: "BNB",
      color: "#f0b90b",
      price: "$627.08",
      chg: "0.95%",
      vol: "$107,370,83.00",
      up: true,
    },
    {
      sym: "SOL",
      name: "Solana",
      color: "#9945ff",
      price: "$84.96",
      chg: "0.19%",
      vol: "$243,228,13.00",
      up: true,
    },
    {
      sym: "XRP",
      name: "XRP",
      color: "#346aa9",
      price: "$2.41",
      chg: "-0.31%",
      vol: "$89,412,00.00",
      up: false,
    },
    {
      sym: "ADA",
      name: "Cardano",
      color: "#0033ad",
      price: "$0.87",
      chg: "-0.54%",
      vol: "$42,810,00.00",
      up: false,
    },
  ],
  new: [
    {
      sym: "PEPE",
      name: "Pepe",
      color: "#4caf50",
      price: "$0.0000142",
      chg: "12.30%",
      vol: "$520,000,00.00",
      up: true,
    },
    {
      sym: "WIF",
      name: "Dogwifhat",
      color: "#e91e63",
      price: "$2.84",
      chg: "8.21%",
      vol: "$180,000,00.00",
      up: true,
    },
    {
      sym: "BONK",
      name: "Bonk",
      color: "#ff9800",
      price: "$0.0000264",
      chg: "5.44%",
      vol: "$93,000,00.00",
      up: true,
    },
    {
      sym: "NOT",
      name: "Notcoin",
      color: "#ffd600",
      price: "$0.0082",
      chg: "-2.10%",
      vol: "$61,200,00.00",
      up: false,
    },
  ],
  growth: [
    {
      sym: "BNB",
      name: "BNB",
      color: "#f0b90b",
      price: "$627.08",
      chg: "0.95%",
      vol: "$107,370,83.00",
      up: true,
    },
    {
      sym: "BTC",
      name: "Bitcoin",
      color: "#f7931a",
      price: "$80090.45",
      chg: "0.58%",
      vol: "$150,895,367.00",
      up: true,
    },
    {
      sym: "ETH",
      name: "Ethereum",
      color: "#627eea",
      price: "$2577.89",
      chg: "1.06%",
      vol: "$867,906,16.00",
      up: true,
    },
    {
      sym: "SOL",
      name: "Solana",
      color: "#9945ff",
      price: "$84.96",
      chg: "0.19%",
      vol: "$243,228,13.00",
      up: true,
    },
  ],
  decline: [
    {
      sym: "XRP",
      name: "XRP",
      color: "#346aa9",
      price: "$2.41",
      chg: "-0.31%",
      vol: "$89,412,00.00",
      up: false,
    },
    {
      sym: "ADA",
      name: "Cardano",
      color: "#0033ad",
      price: "$0.87",
      chg: "-0.54%",
      vol: "$42,810,00.00",
      up: false,
    },
    {
      sym: "NOT",
      name: "Notcoin",
      color: "#ffd600",
      price: "$0.0082",
      chg: "-2.10%",
      vol: "$61,200,00.00",
      up: false,
    },
  ],
};

// Coin SVG icons
function coinIcon(sym, color) {
  const labels = {
    BTC: "₿",
    ETH: "Ξ",
    BNB: "B",
    SOL: "◎",
    XRP: "X",
    ADA: "A",
    PEPE: "P",
    WIF: "W",
    BONK: "B",
    NOT: "N",
  };
  const label = labels[sym] || sym[0];
  return `<svg width="38" height="38" viewBox="0 0 38 38">
    <circle cx="19" cy="19" r="19" fill="${color}"/>
    <text x="19" y="25" text-anchor="middle" fill="white"
      font-size="16" font-weight="900"
      font-family="Inter,-apple-system,sans-serif">${label}</text>
  </svg>`;
}

// Sparkline SVG
function sparkline(up) {
  const color = up ? "#22c55e" : "#ef4444";
  // Two different natural-looking curve shapes
  const upPts = [
    [0, 28],
    [14, 22],
    [24, 26],
    [36, 18],
    [50, 21],
    [64, 13],
    [78, 17],
    [96, 9],
    [116, 12],
    [136, 7],
    [156, 10],
    [180, 5],
  ];
  const downPts = [
    [0, 6],
    [14, 11],
    [24, 8],
    [36, 15],
    [50, 12],
    [64, 19],
    [78, 16],
    [96, 22],
    [116, 19],
    [136, 24],
    [156, 21],
    [180, 27],
  ];
  const pts = up ? upPts : downPts;
  const d = pts
    .map((p, i) => (i === 0 ? "M" : "L") + p[0] + "," + p[1])
    .join(" ");
  const last = pts[pts.length - 1];
  const fill = `${d} L${last[0]},36 L0,36 Z`;
  return `<svg width="188" height="36" viewBox="0 0 188 36">
    <path d="${fill}" fill="${color}" opacity="0.08"/>
    <path d="${d}" fill="none" stroke="${color}" stroke-width="1.7"
      stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function renderMarketTable(tabKey) {
  const tbody = document.getElementById("market-tbody");
  if (!tbody) return;
  const rows = MARKET_DATA[tabKey] || MARKET_DATA.popular;
  tbody.innerHTML = rows
    .map(
      (c) => `
    <tr>
      <td>
        <div class="coin-cell">
          <div class="coin-icon">${coinIcon(c.sym, c.color)}</div>
          <span class="coin-sym">${c.sym}</span>
        </div>
      </td>
      <td><span class="price-val">${c.price}</span></td>
      <td><span class="${c.up ? "chg-up" : "chg-down"}">${c.chg}</span></td>
      <td><span class="vol-val">${c.vol}</span></td>
      <td><div class="sparkline-wrap">${sparkline(c.up)}</div></td>
      <td><button class="trade-btn" href="trade.html">Trade</button></td>
    </tr>
  `,
    )
    .join("");

  // Trade buttons navigate to signup
  tbody.querySelectorAll(".trade-btn").forEach((btn) => {
    btn.addEventListener("click", () => showPage("trade.html"));
  });
}

// Tab switching
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
    renderMarketTable(this.dataset.tab || "popular");
  });
});

// Initial render
renderMarketTable("popular");

/* 
   HERO CANVAS — 3D-style crypto illustration
   Matches screenshot: phone tilted, green beam, floating shapes
    */
(function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    const parent = canvas.parentElement;
    canvas.width = parent.offsetWidth;
    canvas.height = parent.offsetHeight;
  }
  resize();
  window.addEventListener("resize", () => {
    resize();
    draw();
  });

  // Floating animation state
  let tick = 0;

  function draw() {
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Scale factor relative to a 680-wide reference
    const sc = Math.min(W / 680, H / 640);
    const cx = W * 0.5;
    const cy = H * 0.5;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);

    const float = Math.sin(tick * 0.025) * 8;

    // ── Green triangular light beam ──────────────────
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(40, -260);
    ctx.lineTo(310, 20);
    ctx.lineTo(40, 240);
    ctx.closePath();
    const beamGrad = ctx.createLinearGradient(40, 0, 310, 0);
    beamGrad.addColorStop(0, "rgba(0,0,0,0)");
    beamGrad.addColorStop(1, "rgba(34,197,94,0.08)");
    ctx.fillStyle = beamGrad;
    ctx.fill();
    // Beam edges
    ctx.beginPath();
    ctx.moveTo(40, -260);
    ctx.lineTo(310, 20);
    ctx.strokeStyle = "rgba(34,197,94,0.15)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(40, 240);
    ctx.lineTo(310, 20);
    ctx.stroke();
    ctx.restore();

    // ── Main phone body (tilted -14°) ────────────────
    ctx.save();
    ctx.translate(80 + float * 0.3, 10 + float * 0.15);
    ctx.rotate(-0.24);

    // Phone shell
    roundRect(ctx, -105, -195, 210, 390, 28);
    ctx.fillStyle = "#0d0d0d";
    ctx.fill();
    ctx.strokeStyle = "#1e3a1e";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Screen glass
    roundRect(ctx, -98, -188, 196, 376, 22);
    ctx.fillStyle = "#050d05";
    ctx.fill();

    // Green glowing screen area (bottom half)
    roundRect(ctx, -80, 30, 160, 155, 8);
    const screenGrad = ctx.createLinearGradient(-80, 30, 80, 185);
    screenGrad.addColorStop(0, "rgba(10,25,10,1)");
    screenGrad.addColorStop(1, "rgba(34,197,94,0.35)");
    ctx.fillStyle = screenGrad;
    ctx.fill();

    // Grid lines on screen
    ctx.strokeStyle = "rgba(34,197,94,0.2)";
    ctx.lineWidth = 0.5;
    for (let y = 40; y < 185; y += 28) {
      ctx.beginPath();
      ctx.moveTo(-80, y);
      ctx.lineTo(80, y);
      ctx.stroke();
    }
    for (let x = -60; x < 80; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 30);
      ctx.lineTo(x, 185);
      ctx.stroke();
    }

    // Bright green rectangle (app content placeholder)
    roundRect(ctx, 0, 118, 78, 67, 6);
    ctx.fillStyle = "#22c55e";
    ctx.globalAlpha = 0.88;
    ctx.fill();
    ctx.globalAlpha = 1;

    // Top dark bar (app bar)
    roundRect(ctx, -98, -188, 196, 28, 6);
    ctx.fillStyle = "#0a0a0a";
    ctx.fill();
    ctx.fillStyle = "#22c55e";
    ctx.font = "700 8px Inter,sans-serif";
    ctx.fillText("BTCUSDT", -58, -170);

    ctx.restore();

    // ── Robotic camera / satellite element (top) ─────
    ctx.save();
    ctx.translate(200 + float * 0.2, -218 - float * 0.4);

    // Outer ring
    ctx.beginPath();
    ctx.arc(0, 0, 32, 0, Math.PI * 2);
    ctx.fillStyle = "#0d0d0d";
    ctx.fill();
    ctx.strokeStyle = "#2a2a2a";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Middle ring
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fillStyle = "#080808";
    ctx.fill();
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Inner
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#111";
    ctx.fill();
    ctx.strokeStyle = "#444";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Green dot
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#22c55e";
    ctx.fill();

    // Stem up
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.lineTo(0, -52);
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -54, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#2a2a2a";
    ctx.fill();

    ctx.restore();

    // ── Metallic cylinder (top right) ────────────────
    ctx.save();
    ctx.translate(260 + float * 0.1, -152 + float * 0.2);

    // Top ellipse
    ctx.beginPath();
    ctx.ellipse(0, 0, 30, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#888";
    ctx.fill();
    ctx.strokeStyle = "#aaa";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Body rect
    ctx.fillStyle = "#777";
    ctx.fillRect(-30, 0, 60, 24);

    // Bottom ellipse
    ctx.beginPath();
    ctx.ellipse(0, 24, 30, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#666";
    ctx.fill();
    ctx.strokeStyle = "#888";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Highlight
    ctx.beginPath();
    ctx.ellipse(0, 0, 30, 10, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.restore();

    // ── Large black sphere ────────────────────────────
    ctx.save();
    ctx.translate(248 + float * 0.15, 120 - float * 0.1);

    // Shadow
    ctx.beginPath();
    ctx.ellipse(4, 6, 40, 40, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.fill();

    // Sphere
    ctx.beginPath();
    ctx.arc(0, 0, 40, 0, Math.PI * 2);
    const sphereGrad = ctx.createRadialGradient(-10, -10, 4, 0, 0, 40);
    sphereGrad.addColorStop(0, "#222");
    sphereGrad.addColorStop(1, "#000");
    ctx.fillStyle = sphereGrad;
    ctx.fill();

    // Green outline
    ctx.beginPath();
    ctx.arc(0, 0, 40, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(34,197,94,0.3)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Inner dark circle
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fillStyle = "#050505";
    ctx.fill();

    // Specular
    ctx.beginPath();
    ctx.arc(-11, -11, 7, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    ctx.fill();

    ctx.restore();

    // ── Gold/yellow coin shape (floating left) ────────
    ctx.save();
    ctx.translate(-118 + float * 0.4, 80 + float * 0.3);
    ctx.rotate(-0.35);

    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 28, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#8b6512";
    ctx.fill();
    ctx.strokeStyle = "#c9a230";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 0, 16, 21, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#9a7018";
    ctx.fill();
    ctx.strokeStyle = "#d4b040";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#f0c040";
    ctx.font = "900 11px Arial";
    ctx.textAlign = "center";
    ctx.fillText("$", 0, 5);

    ctx.restore();

    // ── Green C / hook shape ──────────────────────────
    ctx.save();
    ctx.translate(-140 + float * 0.35, 168 + float * 0.2);

    ctx.beginPath();
    ctx.arc(0, 0, 20, 0.5, Math.PI * 2 - 0.5);
    ctx.strokeStyle = "#22c55e";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.stroke();

    ctx.restore();

    // ── Fox/gem hexagon (MetaMask style) ─────────────
    ctx.save();
    ctx.translate(-80 + float * 0.3, 130 + float * 0.25);

    // Hex background
    const hexSize = 26;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      const hx = Math.cos(a) * hexSize;
      const hy = Math.sin(a) * hexSize;
      i === 0 ? ctx.moveTo(hx, hy) : ctx.lineTo(hx, hy);
    }
    ctx.closePath();
    ctx.fillStyle = "#0a1a0a";
    ctx.fill();
    ctx.strokeStyle = "#22c55e";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Inner gem shape
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(12, 0);
    ctx.lineTo(0, 8);
    ctx.lineTo(-12, 0);
    ctx.closePath();
    ctx.fillStyle = "#e2761b";
    ctx.globalAlpha = 0.85;
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.restore();

    // ── Shadow ellipse at bottom ──────────────────────
    ctx.save();
    ctx.translate(100, 230);
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#151515";
    ctx.fill();
    ctx.strokeStyle = "#252525";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    ctx.restore(); // main transform

    tick++;
    requestAnimationFrame(draw);
  }

  draw();
})();

/* ── Canvas helper: rounded rect ── */
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/* 
   LIVE SUPPORT BUTTON
    */
const lsBtn = document.getElementById("live-support");
if (lsBtn) {
  lsBtn.addEventListener("click", () => {
    alert("Live support coming soon!");
  });
}

/* 
   MARKET TABLE — live price flicker simulation
    */
function startPriceFlicker() {
  setInterval(() => {
    const tbody = document.getElementById("market-tbody");
    if (!tbody) return;
    const prices = tbody.querySelectorAll(".price-val");
    prices.forEach((el) => {
      if (Math.random() < 0.3) {
        el.style.transition = "color 0.3s";
        el.style.color = Math.random() > 0.5 ? "#22c55e" : "#ef4444";
        setTimeout(() => {
          el.style.color = "#fff";
        }, 500);
      }
    });
  }, 2500);
}
startPriceFlicker();

/* 
   PASSWORD VISIBILITY TOGGLE
    */
document.querySelectorAll(".auth-field-eye").forEach((eye) => {
  eye.addEventListener("click", function () {
    const input = document.getElementById(this.dataset.target);
    if (!input) return;
    input.type = input.type === "password" ? "text" : "password";
    // Swap icon (slash vs normal)
    const line = this.querySelector("line");
    if (line) line.style.opacity = input.type === "text" ? "0" : "1";
  });
});

/*
   CAPTCHA REFRESH (click to regenerate)
  */
const CAPTCHA_COLORS = [
  "#3b82f6",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#8b5cf6",
  "#ef4444",
  "#06b6d4",
];
document.querySelectorAll(".captcha-code").forEach((box) => {
  box.style.cursor = "pointer";
  box.title = "Click to refresh CAPTCHA";
  box.addEventListener("click", function () {
    const digits = this.querySelectorAll("span");
    digits.forEach((d) => {
      d.textContent = Math.floor(Math.random() * 9) + 1;
      d.style.color =
        CAPTCHA_COLORS[Math.floor(Math.random() * CAPTCHA_COLORS.length)];
    });
  });
});

/* 
   PASSWORD STRENGTH INDICATOR (signup page)
   */
const signupPw = document.getElementById("signup-pw");
if (signupPw) {
  signupPw.addEventListener("input", function () {
    const val = this.value;
    const hints = document.querySelectorAll("#page-signup .pw-hint");
    const checks = [
      val.length >= 8,
      /[a-z]/.test(val),
      /[A-Z]/.test(val),
      /[0-9]/.test(val),
      /[^A-Za-z0-9]/.test(val),
    ];
    hints.forEach((h, i) => {
      h.style.borderColor = checks[i] ? "#22c55e" : "#252525";
      h.style.color = checks[i] ? "#22c55e" : "#666";
    });
  });
}

/* 
   FORM VALIDATION (basic)
*/
document.querySelectorAll(".auth-continue-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const card = this.closest(".auth-card");
    const email = card.querySelector('input[type="email"]');
    const pw = card.querySelector('input[type="password"], input[id$="-pw"]');
    const cap = card.querySelector(".captcha-wrap input");

    let ok = true;
    [email, pw, cap].forEach((inp) => {
      if (!inp) return;
      if (!inp.value.trim()) {
        inp.style.borderColor = "#ef4444";
        ok = false;
        setTimeout(() => {
          inp.style.borderColor = "";
        }, 1500);
      }
    });

    if (ok) {
      // Simulate submission — flash green
      this.style.background = "#16a34a";
      this.textContent = "Please wait…";
      setTimeout(() => {
        this.style.background = "";
        this.textContent = "Continue";
      }, 1600);
    }
  });
});

/* 
   SMOOTH HERO FORM CTA
 */
const heroInput = document.querySelector(".hero-input");
const heroBtn = document.querySelector(".hero-form-btn");
if (heroBtn && heroInput) {
  heroBtn.addEventListener("click", () => {
    const val = heroInput.value.trim();
    showPage("signup");
    // Pre-fill email if entered
    if (val) {
      const signupEmail = document.querySelector(
        '#page-signup input[type="email"]',
      );
      if (signupEmail) signupEmail.value = val;
    }
  });
}

/* 
   KEYBOARD: ESC closes mobile nav
*/
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document
      .querySelectorAll(".nav-links.open")
      .forEach((nl) => nl.classList.remove("open"));
  }
});

/*
   ROUTE GUARD — protect pages that require login
*/
function guardProtectedPage() {
  const protectedPages = ["overview.html"];
  const currentPage = window.location.pathname.split("/").pop();

  if (protectedPages.includes(currentPage) && !isLoggedIn()) {
    window.location.href = "login.html";
  }
}

/* 
   AUTH STATE
    */
function isLoggedIn() {
  return localStorage.getItem("es_user") !== null;
}

function loginUser(email) {
  localStorage.setItem("es_user", JSON.stringify({ email }));
  updateNavAuthState();
}

function logoutUser() {
  localStorage.removeItem("es_user");
  updateNavAuthState();
  window.location.href = "index.html";
}

function updateNavAuthState() {
  const user = localStorage.getItem("es_user");
  const authButtons = document.getElementById("nav-auth-buttons");
  const userPanel = document.getElementById("nav-user-panel");

  if (!authButtons || !userPanel) return;

  if (user) {
    const parsed = JSON.parse(user);
    authButtons.style.cssText = "display: none !important";
    userPanel.style.cssText = "display: flex !important; align-items: center;";
    const emailEl = document.getElementById("nav-user-email");
    if (emailEl) emailEl.textContent = parsed.email;
  } else {
    authButtons.style.cssText = "display: flex !important; align-items: center; gap: 14px;";
    userPanel.style.cssText = "display: none !important";
  }
}


/*
   LOGIN FORM HANDLER
*/
function initLoginForm() {
  const form = document.getElementById("login-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const btn = document.getElementById("login-btn");

    if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    btn.textContent = "Please wait...";
    btn.disabled = true;

    loginUser(email);
    window.location.href = "deposit.html";
  });
}

/* 
   SIGNUP FORM HANDLER
 */
function initSignupForm() {
  const btn = document.getElementById("signup-btn");
  if (!btn) return;

  btn.addEventListener("click", function () {
    // find the inputs by type since they have no IDs
    const emailInput = document.querySelector(
      "#page-signup input[type='email']",
    );
    const passwordInput = document.getElementById("signup-pw");
    const termsCb = document.getElementById("chk-terms");
    const restrictCb = document.getElementById("chk-restrict");

    const email = emailInput ? emailInput.value.trim() : "";
    const password = passwordInput ? passwordInput.value.trim() : "";

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }
    if (!termsCb || !termsCb.checked) {
      alert("Please accept the Terms of Use and Privacy Policy.");
      return;
    }
    if (!restrictCb || !restrictCb.checked) {
      alert("Please confirm you are not from a restricted country.");
      return;
    }

    btn.textContent = "Please wait...";
    btn.disabled = true;

    loginUser(email);
    window.location.href = "deposit.html";
  });
}


document.addEventListener("DOMContentLoaded", function () {
  guardProtectedPage();
  updateNavAuthState();
  initNavbarInteractions();
  highlightActiveNavLink();
  initLoginForm();
  initSignupForm();
});
