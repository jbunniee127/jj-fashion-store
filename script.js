// ข้อมูลสินค้าทั้งหมดเก็บไว้ใน Array ที่นี้ สามารถแก้ชื่อ รูป ราคา หรือหมวดได้ง่าย
const products = [
  {
    id: 1,
    name: "เสื้อเชิ้ตผ้าฝ้าย Isan Line",
    price: 890,
    category: "tops",
    categoryName: "เสื้อเชิ้ต",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85",
    description: "เสื้อเชิ้ตคอเปิดผ้าฝ้ายเนื้อนุ่ม แต่งลายสานแนวโมเดิร์น ใส่สบายทั้งนอกและในเมือง"
  },
  {
    id: 2,
    name: "กางเกงผ้าไทยขอนแก่น",
    price: 790,
    category: "woven",
    categoryName: "คอลเลกชันผ้าทอ",
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=900&q=85",
    description: "กางเกงทรงหลวมผสมผ้าทอ มีสายรัดเอวปรับระดับได้ เคลื่อนไหวสบายและลุคมั่นใจ"
  },
  {
    id: 3,
    name: "Oversized T-Shirt KKU",
    price: 490,
    category: "tops",
    categoryName: "เสื้อยืด",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
    description: "เสื้อยืดโอเวอร์ไซส์ผ้าคอตตอนระบายอากาศดี พิมพ์กราฟิกสัญลักษณ์ขอนแก่น"
  },
  {
    id: 4,
    name: "กระโปรงยาวลายขอ",
    price: 850,
    category: "bottoms",
    categoryName: "กระโปรง",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=900&q=85",
    description: "กระโปรงยาวทรงเอ ผสมลายขออีสานให้เรียบหรู ใส่ทำงานหรือออกนอกง่าย"
  },
  {
    id: 5,
    name: "เสื้อคลุม Woven Canvas",
    price: 1190,
    category: "woven",
    categoryName: "คอลเลกชันผ้าทอ",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85",
    description: "เสื้อคลุมฉบับสากลจากผ้าทอพื้นเมือง มีดีไซน์ผสมผ้าเรียบเนื้อหนักพอดี"
  },
  {
    id: 6,
    name: "เสื้อครอปวินเทจ ร้อยเอ็ด",
    price: 590,
    category: "tops",
    categoryName: "เสื้อยืด",
    image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&w=900&q=85",
    description: "เสื้อครอปดีไซน์ยุค 90s พร้อมงานปักข้อความขอนแก่น เพิ่มวินเทจให้ลุคประจำวัน"
  },
  {
    id: 7,
    name: "กางเกงขากว้าง Khon Kaen",
    price: 690,
    category: "bottoms",
    categoryName: "กางเกง",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&crop&w=900&q=85",
    description: "กางเกงขากว้างผ้าลินินผสม สวมแมตช์ง่าย มาพร้อมเอวสม็อกด้านหลัง"
  },
  {
    id: 8,
    name: "เสื้อกั๊กผ้าทอลายน้ำ",
    price: 980,
    category: "woven",
    categoryName: "คอลเลกชันผ้าทอ",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85",
    description: "เสื้อกั๊กตัดต่อผ้าทอลวดลายน้ำ สไตล์ไทยโมเดิร์น ใส่ซ้อนเสื้อได้หลากหลายลุค"
  }
];

const state = {
  cart: loadCart(),
  activeFilter: "all"
};

const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const overlay = document.getElementById("overlay");
const detailModal = document.getElementById("detailModal");
const detailContent = document.getElementById("detailContent");

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("kkCart")) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("kkCart", JSON.stringify(state.cart));
}

function formatBaht(amount) {
  return `฿${amount.toLocaleString("th-TH")}`;
}

function renderProducts() {
  const filtered = state.activeFilter === "all"
    ? products
    : products.filter((product) => product.category === state.activeFilter);

  productGrid.innerHTML = filtered.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <button class="detail-button" type="button" data-detail="${product.id}">ดูรายละเอียด</button>
      </div>
      <div class="product-info">
        <div class="product-name-row">
          <h3>${product.name}</h3>
          <span class="product-price">${formatBaht(product.price)}</span>
        </div>
        <p class="product-category">${product.categoryName}</p>
        <div class="product-actions">
          <select class="size-select" aria-label="เลือกไซส์ ${product.name}" data-size="${product.id}">
            <option value="S">ไซส์ S</option>
            <option value="M" selected>ไซส์ M</option>
            <option value="L">ไซส์ L</option>
            <option value="XL">ไซส์ XL</option>
          </select>
          <button class="add-button" type="button" data-add="${product.id}">เพิ่มลงตะกร้า</button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(productId, size = "M") {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId && item.size === size);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ id: product.id, size, quantity: 1 });
  }
  saveCart();
  renderCart();
  showToast(`เพิ่ม ${product.name} ไซส์ ${size} แล้ว`);
}

function updateQuantity(productId, size, amount) {
  const item = state.cart.find((entry) => entry.id === productId && entry.size === size);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => !(entry.id === productId && entry.size === size));
  }
  saveCart();
  renderCart();
}

function removeCartItem(productId, size) {
  state.cart = state.cart.filter((entry) => !(entry.id === productId && entry.size === size));
  saveCart();
  renderCart();
}

function cartCount() {
  return state.cart.reduce((total, item) => total + item.quantity, 0);
}

function cartTotal() {
  return state.cart.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const count = cartCount();
  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = `(${count})`;
  document.getElementById("cartTotal").textContent = formatBaht(cartTotal());

  if (!state.cart.length) {
    cartItems.innerHTML = `<div class="empty-cart"><div><strong>ตะกร้ายังว่าง</strong><p>เพิ่มสินค้าแล้วช้อปต่อได้เลย</p></div></div>`;
    return;
  }

  cartItems.innerHTML = state.cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) return "";
    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h3>${product.name}</h3>
          <p>ไซส์ ${item.size}</p>
          <div class="quantity" aria-label="ปรับจำนวน ${product.name}">
            <button type="button" data-quantity="-1" data-id="${item.id}" data-size="${item.size}" aria-label="ลดจำนวน">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity="1" data-id="${item.id}" data-size="${item.size}" aria-label="เพิ่มจำนวน">+</button>
          </div>
        </div>
        <div class="cart-item-side">
          <span class="cart-item-price">${formatBaht(product.price * item.quantity)}</span>
          <button class="remove-item" type="button" data-remove="${item.id}" data-size="${item.size}">ลบ</button>
        </div>
      </div>
    `;
  }).join("");
}

function buildOrderText() {
  if (!state.cart.length) return "ยังไม่มีสินค้าในตะกร้า";
  const lines = state.cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `- ${product.name} ไซส์ ${item.size} × ${item.quantity} = ${formatBaht(product.price * item.quantity)}`;
  });
  lines.push(`ยอดรวม: ${formatBaht(cartTotal())}`);
  lines.push("ชื่อผู้รับ: ");
  lines.push("ที่อยู่จัดส่ง: ");
  lines.push("เบอร์โทร: ");
  return `สั่งซื้อ Khon Kaen Street & Craft\n${lines.join("\n")}`;
}

async function copyOrder() {
  if (!state.cart.length) {
    showToast("กรุณาเพิ่มสินค้าก่อนคัดลอก");
    return;
  }
  const text = buildOrderText();
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
  showToast("คัดลอกข้อความสั่งซื้อแล้ว");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("show");
  document.body.classList.add("lock-scroll");
}

function closePanels() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  detailModal.classList.remove("open");
  detailModal.setAttribute("aria-hidden", "true");
  overlay.classList.remove("show");
  document.body.classList.remove("lock-scroll");
}

function openDetail(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  detailContent.innerHTML = `
    <div class="detail-layout">
      <img src="${product.image}" alt="${product.name}">
      <div class="detail-copy">
        <p class="eyebrow dark">${product.categoryName}</p>
        <h2 id="detailTitle">${product.name}</h2>
        <div class="detail-price">${formatBaht(product.price)}</div>
        <p>${product.description}</p>
        <strong>เลือกไซส์</strong>
        <div class="detail-sizes">
          ${["S", "M", "L", "XL"].map((size, index) => `
            <label>
              <input type="radio" name="detail-size" value="${size}" ${index === 1 ? "checked" : ""}>
              <span>${size}</span>
            </label>
          `).join("")}
        </div>
        <button class="add-button" type="button" id="detailAdd" data-id="${product.id}">เพิ่มลงตะกร้า</button>
      </div>
    </div>
  `;
  detailModal.classList.add("open");
  detailModal.setAttribute("aria-hidden", "false");
  overlay.classList.add("show");
  document.body.classList.add("lock-scroll");
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// เปิด/ปิดเมนูบนมือถือ
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.activeFilter = button.dataset.filter;
    renderProducts();
  });
});

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const detailButton = event.target.closest("[data-detail]");
  if (addButton) {
    const id = Number(addButton.dataset.add);
    const size = document.querySelector(`[data-size="${id}"]`).value;
    addToCart(id, size);
  }
  if (detailButton) openDetail(Number(detailButton.dataset.detail));
});

cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) {
    updateQuantity(
      Number(quantityButton.dataset.id),
      quantityButton.dataset.size,
      Number(quantityButton.dataset.quantity)
    );
  }
  if (removeButton) removeCartItem(Number(removeButton.dataset.remove), removeButton.dataset.size);
});

detailContent.addEventListener("click", (event) => {
  const addButton = event.target.closest("#detailAdd");
  if (!addButton) return;
  const size = detailContent.querySelector('input[name="detail-size"]:checked').value;
  addToCart(Number(addButton.dataset.id), size);
});

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closePanels);
document.getElementById("closeDetail").addEventListener("click", closePanels);
document.getElementById("copyOrder").addEventListener("click", copyOrder);
overlay.addEventListener("click", closePanels);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closePanels();
});

window.addEventListener("scroll", () => {
  document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 10);
});

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
