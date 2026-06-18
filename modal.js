"use strict";

/* 
   COIN DATA
 */
const COINS = [
  { sym: "BTC", name: "Bitcoin", color: "#f7931a", label: "₿" },
  { sym: "ETH", name: "Ethereum", color: "#627eea", label: "Ξ" },
  { sym: "USDT", name: "Tether", color: "#26a17b", label: "₮" },
  { sym: "USDC", name: "USD Coin", color: "#2775ca", label: "$" },
  { sym: "BNB", name: "BNB", color: "#f0b90b", label: "B" },
  { sym: "SOL", name: "Solana", color: "#9945ff", label: "◎" },
  { sym: "XRP", name: "XRP", color: "#346aa9", label: "X" },
  { sym: "TRX", name: "TRON", color: "#ef0027", label: "T" },
  { sym: "ADA", name: "Cardano", color: "#0033ad", label: "A" },
  { sym: "DOGE", name: "Dogecoin", color: "#c2a633", label: "D" },
];

/* 
   COIN ICON SVG
 */
function coinIconSVG(coin, size = 26) {
  return `
  <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="${coin.color}"/>
    <text 
      x="${size / 2}" 
      y="${size / 2 + size * 0.22}" 
      text-anchor="middle" 
      fill="#fff"
      font-size="${size * 0.44}" 
      font-weight="900"
      font-family="Inter,sans-serif">
      ${coin.label}
    </text>
  </svg>`;
}

/* 
   DROPDOWN
 */
function buildCoinDropdown(dropdownEl, onSelect) {
  dropdownEl.innerHTML = COINS.map(
    (c) => `
      <div class="es-coin-option" data-sym="${c.sym}">
        <span class="es-coin-icon">${coinIconSVG(c, 24)}</span>
        ${c.name} <strong>${c.sym}</strong>
      </div>
    `,
  ).join("");

  dropdownEl.querySelectorAll(".es-coin-option").forEach((opt) => {
    opt.addEventListener("click", (e) => {
      e.stopPropagation();

      const sym = opt.dataset.sym;
      const coin = COINS.find((c) => c.sym === sym);

      onSelect(coin);

      dropdownEl.classList.remove("open");
    });
  });
}

function initCoinSelect(selectEl, dropdownEl) {
  selectEl.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdownEl.classList.toggle("open");
  });

  document.addEventListener("click", () => {
    dropdownEl.classList.remove("open");
  });
}

/* 
   QR GENERATOR
 */
function generateQR(el) {
  const size = 160;
  const cell = 6;
  const cols = Math.floor(size / cell);

  let rects = "";

  for (let r = 0; r < cols; r++) {
    for (let c = 0; c < cols; c++) {
      if (Math.random() > 0.45) {
        rects += `
        <rect 
          x="${c * cell}" 
          y="${r * cell}" 
          width="${cell}" 
          height="${cell}" 
          fill="#fff"/>`;
      }
    }
  }

  const corner = (x, y) => `
    <rect x="${x}" y="${y}" width="${cell * 7}" height="${cell * 7}" fill="#fff"/>
    <rect x="${x + cell}" y="${y + cell}" width="${cell * 5}" height="${cell * 5}" fill="#000"/>
    <rect x="${x + cell * 2}" y="${y + cell * 2}" width="${cell * 3}" height="${cell * 3}" fill="#fff"/>
  `;

  el.innerHTML = `
    <svg 
      width="${size}" 
      height="${size}" 
      viewBox="0 0 ${size} ${size}" 
      style="background:#000;border-radius:8px">

      ${rects}

      ${corner(0, 0)}
      ${corner(size - cell * 7, 0)}
      ${corner(0, size - cell * 7)}

    </svg>
  `;
}

/* 
   TIMER
 */
let timerInterval = null;

function startTimer(el) {
  if (timerInterval) clearInterval(timerInterval);

  let seconds = 16 * 3600 + 25 * 60 + 14;

  function tick() {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");

    el.textContent = `${h}:${m}:${s}`;

    if (seconds > 0) seconds--;
  }

  tick();

  timerInterval = setInterval(tick, 1000);
}

/* 
   MODALS
 */
function openModal(id) {
  document
    .querySelectorAll(".es-modal-overlay")
    .forEach((m) => m.classList.remove("open"));

  const modal = document.getElementById(id);

  if (modal) {
    modal.classList.add("open");

    document.body.style.overflow = "hidden";
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);

  if (modal) {
    modal.classList.remove("open");
  }

  document.body.style.overflow = "";
}

/* overlay close */
document.querySelectorAll(".es-modal-overlay").forEach((overlay) => {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      closeModal(overlay.id);
    }
  });
});

/* close btn */
document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    closeModal(btn.dataset.close);
  });
});

/* esc close */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document
      .querySelectorAll(".es-modal-overlay.open")
      .forEach((m) => closeModal(m.id));
  }
});

/* 
   SET COIN
 */
function setCoin(modal, coin) {
  const iconEl = document.getElementById(`${modal}-icon`);
  const labelEl = document.getElementById(`${modal}-coin-label`);
  const titleEl = document.getElementById(`${modal}-title`);
  const symEl = document.getElementById(`${modal}-sym`);
  const addrEl = document.getElementById(`${modal}-addr-type`);
  const warnEl = document.getElementById(`${modal}-warn-sym`);

  if (iconEl) {
    iconEl.innerHTML = coinIconSVG(coin, 26);
  }

  if (labelEl) {
    labelEl.innerHTML = `${coin.name} <strong>${coin.sym}</strong>`;
  }

  if (titleEl) {
    titleEl.textContent = `${titleEl.textContent.split(" ")[0]} ${coin.sym}`;
  }

  if (symEl) {
    symEl.textContent = coin.sym;
  }

  if (addrEl) {
    addrEl.textContent = coin.sym;
  }

  if (warnEl) {
    warnEl.textContent = coin.sym;
  }

  const payEl = document.getElementById("withdraw-pay-sym");
  const recvEl = document.getElementById("withdraw-recv-sym");

  if (modal === "withdraw") {
    if (payEl) payEl.textContent = coin.sym;
    if (recvEl) recvEl.textContent = coin.sym;
  }
}

/* 
   LOADING SYSTEM
 */
const loadingOverlay = document.getElementById("esLoading");

function showLoading(callback) {
  if (!loadingOverlay) {
    callback();
    return;
  }

  loadingOverlay.classList.add("active");

  setTimeout(() => {
    loadingOverlay.classList.remove("active");

    if (callback) callback();
  }, 1800);
}

/* 
   QR UNLOCK
 */
const fiatBtn = document.getElementById("fiatDepositBtn");
const qr = document.getElementById("deposit-qr");
const qrOverlay = document.getElementById("qrBlurOverlay");

if (fiatBtn) {
  fiatBtn.addEventListener("click", () => {
    fiatBtn.innerHTML = "Processing...";

    showLoading(() => {
      qr.classList.add("active");

      if (qrOverlay) {
        qrOverlay.classList.add("hide");
      }

      fiatBtn.innerHTML = "QR Unlocked";

      fiatBtn.disabled = true;
    });
  });
}

/* 
   INIT DEPOSIT
 */
(function initDeposit() {
  const defaultCoin = COINS[0];

  const dropdownEl = document.getElementById("deposit-coin-dropdown");

  document.getElementById("deposit-icon").innerHTML = coinIconSVG(
    defaultCoin,
    26,
  );

  document.getElementById("deposit-coin-label").innerHTML =
    `${defaultCoin.name} <strong>${defaultCoin.sym}</strong>`;

  generateQR(document.getElementById("deposit-qr"));

  buildCoinDropdown(dropdownEl, (coin) => {
    setCoin("deposit", coin);

    document.getElementById("deposit-title").textContent =
      `Deposit ${coin.sym}`;

    generateQR(document.getElementById("deposit-qr"));
  });

  initCoinSelect(document.getElementById("deposit-coin-val"), dropdownEl);
})();

/* 
   INIT WITHDRAW
 */
(function initWithdraw() {
  const defaultCoin = COINS[0];

  const dropdownEl = document.getElementById("withdraw-coin-dropdown");

  document.getElementById("withdraw-icon").innerHTML = coinIconSVG(
    defaultCoin,
    26,
  );

  document.getElementById("withdraw-coin-label").innerHTML =
    `${defaultCoin.name} <strong>${defaultCoin.sym}</strong>`;

  buildCoinDropdown(dropdownEl, (coin) => {
    setCoin("withdraw", coin);

    document.getElementById("withdraw-title").textContent =
      `Withdraw ${coin.sym}`;
  });

  initCoinSelect(document.getElementById("withdraw-coin-val"), dropdownEl);

  const toggle = document.getElementById("withdraw-toggle");

  if (toggle) {
    toggle.parentElement.addEventListener("click", () => {
      toggle.classList.toggle("on");
    });
  }
})();

/* 
   INIT TRANSFER
 */
(function initTransfer() {
  const defaultCoin = COINS[0];

  const dropdownEl = document.getElementById("transfer-coin-dropdown");

  document.getElementById("transfer-icon").innerHTML = coinIconSVG(
    defaultCoin,
    26,
  );

  document.getElementById("transfer-coin-label").innerHTML =
    `${defaultCoin.name} <strong>${defaultCoin.sym}</strong>`;

  buildCoinDropdown(dropdownEl, (coin) => {
    setCoin("transfer", coin);

    document.getElementById("transfer-title").textContent =
      `Transfer ${coin.sym}`;
  });

  initCoinSelect(document.getElementById("transfer-coin-val"), dropdownEl);
})();

/* 
   BUTTON WIRES
 */
function wireAssetButtons() {
  /* TOP DEPOSIT BUTTON */
  document
    .querySelector(".assets-deposit-btn")
    ?.addEventListener("click", () => {
      showLoading(() => {
        document.getElementById("deposit-title").textContent = "Deposit BTC";

        openModal("modal-deposit");
      });
    });

  /* TOP ACTION BUTTONS */
  document.querySelectorAll(".assets-action-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const label = btn.textContent.trim();

      if (label === "Withdraw") {
        showLoading(() => {
          openModal("modal-withdraw");

          startTimer(document.getElementById("withdraw-timer"));
        });
      } else if (label === "Transfer") {
        showLoading(() => {
          openModal("modal-transfer");
        });
      }
    });
  });

  /* TABLE BUTTONS */
  const tbody = document.getElementById("assets-tbody");

  if (!tbody) return;

  tbody.addEventListener("click", (e) => {
    const btn = e.target.closest(".asset-btn");

    if (!btn) return;

    const row = btn.closest("tr");

    const sym =
      row?.querySelector(".asset-coin-name")?.textContent?.trim() || "BTC";

    const coin = COINS.find((c) => c.sym === sym) || COINS[0];

    const action = btn.textContent.trim();

    if (action === "Deposit") {
      showLoading(() => {
        setCoin("deposit", coin);

        document.getElementById("deposit-title").textContent =
          `Deposit ${coin.sym}`;

        generateQR(document.getElementById("deposit-qr"));

        openModal("modal-deposit");
      });
    } else if (action === "Withdraw") {
      showLoading(() => {
        setCoin("withdraw", coin);

        document.getElementById("withdraw-title").textContent =
          `Withdraw ${coin.sym}`;

        openModal("modal-withdraw");

        startTimer(document.getElementById("withdraw-timer"));
      });
    } else if (action === "Swap") {
      showLoading(() => {
        setCoin("transfer", coin);

        document.getElementById("transfer-title").textContent =
          `Swap ${coin.sym}`;

        openModal("modal-transfer");
      });
    }
  });
}

/* 
   INIT
 */
setTimeout(wireAssetButtons, 100);
