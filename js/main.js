const WHATSAPP = "34600000000"; // cambia por el número real

const PRODUCTS = [
  { id: 1, n: "Camiseta Alameda",    c: "Camisetas",  p: 24, s: "tee",    bg: "#E8DDD0", fg: "#8A5A47", colors: ["#D3BBA3", "#6E6B45", "#111111"], tag: "Nuevo" },
  { id: 2, n: "Vestido Carmen",      c: "Vestidos",   p: 59, s: "dress",  bg: "#D9CCBE", fg: "#4B2A22", colors: ["#7A2E2E", "#D3BBA3", "#111111"] },
  { id: 3, n: "Chaqueta Sacromonte", c: "Abrigos",    p: 89, s: "jacket", bg: "#1B1B1B", fg: "#E8DDD0", colors: ["#111111", "#8A5A47"] },
  { id: 4, n: "Pantalón Realejo",    c: "Pantalones", p: 49, s: "pants",  bg: "#EFE9E1", fg: "#2B2B2B", colors: ["#2B2B2B", "#D3BBA3", "#F0E8DD"] },
  { id: 5, n: "Camiseta Albaicín",   c: "Camisetas",  p: 26, s: "tee",    bg: "#A9705E", fg: "#F7F4F0", colors: ["#A9705E", "#111111"], tag: "Nuevo" },
  { id: 6, n: "Vestido Genil",       c: "Vestidos",   p: 64, s: "dress",  bg: "#141414", fg: "#E8DDD0", colors: ["#111111", "#7A2E2E", "#D3BBA3"] },
  { id: 7, n: "Cazadora Elvira",     c: "Abrigos",    p: 95, s: "jacket", bg: "#E8DDD0", fg: "#7A4030", colors: ["#D3BBA3", "#111111"] },
  { id: 8, n: "Pantalón Zaidín",     c: "Pantalones", p: 54, s: "pants",  bg: "#D9CCBE", fg: "#111111", colors: ["#111111", "#D3BBA3"], }
];

const $ = s => document.querySelector(s);
const cart = {};
let cat = "Todo";
const cats = ["Todo", ...new Set(PRODUCTS.map(p => p.c))];
const eur = n => n.toLocaleString("es-ES") + " €";
const find = id => PRODUCTS.find(p => p.id == id);
const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function renderChips() {
  $("#chips").innerHTML = cats
    .map(c => `<button class="chip" aria-pressed="${c === cat}" data-c="${c}">${c}</button>`)
    .join("");
}

function renderGrid() {
  $("#grid").innerHTML = PRODUCTS
    .filter(p => cat === "Todo" || p.c === cat)
    .map(p => `
      <article class="item">
        <div class="img photo" style="background:${p.bg};color:${p.fg}">
          ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
          <img src="${p.img || `assets/products/${slug(p.n)}.webp`}" alt="${p.n}" data-s="${p.s}" width="800" height="1000" loading="lazy" decoding="async">
        </div>
        <div class="body">
          <h3>${p.n}</h3>
          <p class="price">${eur(p.p)}</p>
          <div class="swatches" aria-hidden="true">${p.colors.map(c => `<span class="sw" style="background:${c}"></span>`).join("")}</div>
          <button class="add" data-id="${p.id}"><span>Añadir</span><svg class="ico"><use href="#i-arrow"/></svg></button>
        </div>
      </article>`)
    .join("");
}

function renderCart() {
  const ids = Object.keys(cart);
  const count = ids.reduce((a, i) => a + cart[i], 0);
  const total = ids.reduce((a, i) => a + cart[i] * find(i).p, 0);

  $("#count").textContent = count;
  $("#total").textContent = eur(total);

  $("#lines").innerHTML = ids.length
    ? ids.map(i => {
        const p = find(i);
        return `<li>
          <span>${p.n}<br><small class="empty">${eur(p.p)}</small></span>
          <span class="qty">
            <button data-d="-1" data-id="${i}" aria-label="Quitar uno">−</button>
            <span>${cart[i]}</span>
            <button data-d="1" data-id="${i}" aria-label="Añadir uno">+</button>
          </span>
        </li>`;
      }).join("")
    : `<li class="empty">Tu carrito está vacío. Añade algo de la tienda.</li>`;

  const msg = "Hola, quiero hacer este pedido en Mirador:\n"
    + ids.map(i => `- ${cart[i]} x ${find(i).n}`).join("\n")
    + `\nTotal: ${eur(total)}`;
  $("#send").href = ids.length
    ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
    : "#tienda";
}

function toggleDrawer(open) {
  document.body.classList.toggle("open", open);
  $("#drawer").setAttribute("aria-hidden", !open);
}

$("#chips").addEventListener("click", e => {
  const b = e.target.closest("[data-c]");
  if (!b) return;
  cat = b.dataset.c;
  renderChips();
  renderGrid();
});

// Si falta la foto de una prenda, se muestra la silueta
$("#grid").addEventListener("error", e => {
  const img = e.target;
  if (img.tagName !== "IMG") return;
  img.parentElement.classList.remove("photo");
  img.outerHTML = `<svg aria-hidden="true"><use href="#${img.dataset.s}"/></svg>`;
}, true);

$("#grid").addEventListener("click", e => {
  const b = e.target.closest("[data-id]");
  if (!b) return;
  cart[b.dataset.id] = (cart[b.dataset.id] || 0) + 1;
  renderCart();
  const label = b.querySelector("span");
  label.textContent = "Añadido";
  setTimeout(() => (label.textContent = "Añadir"), 1100);
});

$("#lines").addEventListener("click", e => {
  const b = e.target.closest("[data-d]");
  if (!b) return;
  const i = b.dataset.id;
  cart[i] += +b.dataset.d;
  if (cart[i] < 1) delete cart[i];
  renderCart();
});

$("#openCart").onclick = () => toggleDrawer(true);
$("#closeCart").onclick = () => toggleDrawer(false);
$("#shade").onclick = () => toggleDrawer(false);
document.addEventListener("keydown", e => { if (e.key === "Escape") toggleDrawer(false); });

renderChips();
renderGrid();
renderCart();