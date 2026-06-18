/* ============================================================
   ASSETS TABLE — deposit.html
   ============================================================ */
const ASSETS = [
  { sym: "BTC", name: "Bitcoin", color: "#f7931a", label: "₿" },
  { sym: "ETH", name: "Ethereum", color: "#627eea", label: "Ξ" },
  { sym: "USDT", name: "Tether", color: "#26a17b", label: "₮" },
  { sym: "BNB", name: "BNB", color: "#f0b90b", label: "B" },
  { sym: "SOL", name: "Solana", color: "#9945ff", label: "◎" },
  { sym: "XRP", name: "XRP", color: "#346aa9", label: "X" },
  { sym: "ADA", name: "Cardano", color: "#0033ad", label: "A" },
  { sym: "DOGE", name: "Dogecoin", color: "#c2a633", label: "D" },
];

function renderAssets(filter) {
  const tbody = document.getElementById("assets-tbody");
  if (!tbody) return;
  const list = filter
    ? ASSETS.filter(
        (a) =>
          a.sym.toLowerCase().includes(filter.toLowerCase()) ||
          a.name.toLowerCase().includes(filter.toLowerCase()),
      )
    : ASSETS;
  tbody.innerHTML = list
    .map(
      (a) => `
    <tr>
      <td><div class="asset-coin-cell">
        <div class="asset-coin-icon"><svg width="36" height="36" viewBox="0 0 36 36"><circle cx="18" cy="18" r="18" fill="${a.color}"/><text x="18" y="24" text-anchor="middle" fill="white" font-size="15" font-weight="900" font-family="Inter,sans-serif">${a.label}</text></svg></div>
        <div><span class="asset-coin-name">${a.sym}</span><span class="asset-coin-full">${a.name}</span></div>
      </div></td>
      <td><span class="asset-bal-main">0.00</span><span class="asset-bal-usd">0.00 USD</span></td>
      <td><span class="asset-bal-main">0.00</span><span class="asset-bal-usd">0.00 USD</span></td>
      <td><span class="asset-bal-main">0.00</span><span class="asset-bal-usd">0.00 USD</span></td>
      <td><span class="asset-bal-main">0.00</span><span class="asset-bal-usd">0.00 USD</span></td>
      <td><div class="asset-actions">
        <button class="asset-btn">Deposit</button>
        <button class="asset-btn">Swap</button>
        <button class="asset-btn">Withdraw</button>
      </div></td>
    </tr>`,
    )
    .join("");
}

const searchInput = document.getElementById("assets-search-input");
if (searchInput)
  searchInput.addEventListener("input", (e) => renderAssets(e.target.value));

renderAssets();


function updateNavbar() {
  const navRight = document.getElementById("nav-right");

  if (!navRight) return;

  const user = JSON.parse(localStorage.getItem("emirateswap_user"));

  /* =====================================================
     USER LOGGED IN
  ===================================================== */

  if (user && user.loggedIn) {
    navRight.innerHTML = `
    
      <a class="nav-deposit-btn" href="deposit.html">
        
        <svg viewBox="0 0 18 18" fill="none" stroke="white" stroke-width="2" stroke-linecap="round">
          <line x1="9" y1="2" x2="9" y2="12"/>
          <polyline points="5,8 9,12 13,8"/>
          <line x1="2" y1="15" x2="16" y2="15"/>
        </svg>

        Deposit

        <span class="nav-balance-pill">
          ${user.balance.toFixed(2)} USD
        </span>

      </a>

      <div class="logged-nav-item">
        Assets <span class="caret">▾</span>
      </div>

      <div class="logged-nav-item">
        History <span class="caret">▾</span>
      </div>

      <div class="nav-user-avatar" id="user-avatar">
        <img src="https://i.pravatar.cc/100?img=12" alt="">
      </div>

      <span class="nav-lang">EN</span>
    `;
  } else {

  /* =====================================================
     USER NOT LOGGED IN
  ===================================================== */
    navRight.innerHTML = `
    
      <a href="login.html" class="btn-login">
        Log In
      </a>

      <a href="signup.html" class="btn-signup">
        Sign Up
      </a>

      <span class="nav-lang">EN</span>

      <button class="nav-hamburger" id="hamburger-home" aria-label="Menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    `;
  }
}

updateNavbar();