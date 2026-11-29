const WHATSAPP = "34600000000"; // cambia por el número real

const PRODUCTS = [
  { id: 1, n: "Camiseta", c: "Camisetas", p: 24, s: "tee", bg: "#0A0A0A", fg: "#FFFFFF", img: "assets/products/img_1.webp", tag: "Nuevo" },
  { id: 2, n: "Vestido",      c: "Vestidos",   p: 59, s: "dress",  bg: "#FF8FA3", fg: "#0A0A0A", img: "assets/products/img_2.webp" },
  { id: 3, n: "Chaqueta ", c: "Abrigos",    p: 89, s: "jacket", bg: "#E6E6E6", fg: "#0A0A0A", img: "assets/products/img_3.webp" },
  { id: 4, n: "Pantalón",    c: "Pantalones", p: 49, s: "pants",  bg: "#3A3A3A", fg: "#FFFFFF", img: "assets/products/img_4.webp" },
  { id: 5, n: "Conjunto",   c: "Conjuntos",  p: 36, s: "tee",    bg: "#F5EFE6", fg: "#0A0A0A", img: "assets/products/img_5.webp", tag: "Nuevo" },
  { id: 6, n: "Jersey punto",       c: "Jerseys",   p: 24, s: "Jerseys",  bg: "#0A0A0A", fg: "#FFFFFF", img: "assets/products/img_6.webp" },
  { id: 7, n: "Cazadora croped",     c: "Cazadoras",    p: 95, s: "Cazadoras", bg: "#FF8FA3", fg: "#0A0A0A", img: "assets/products/img_7.webp" },
  { id: 8, n: "Chaqueta Manga volúmen ",     c: "Chaquetas", p: 54, s: "Chaquetas",  bg: "#BDBDBD", fg: "#0A0A0A", img: "assets/products/img_8.webp", tag: "Últimas tallas" }
];

const $ = s => document.querySelector(s);
const cart = {};
let cat = "Todo";
const cats = ["Todo", ...new Set(PRODUCTS.map(p => p.c))];
const eur = n => n.toLocaleString("es-ES") + " €";
const find = id => PRODUCTS.find(p => p.id == id);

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
        <div class="img" style="background:${p.bg};color:${p.fg}">
          ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
          ${p.img
  ? `<img src="${p.img}" alt="${p.n}" loading="lazy" width="800" height="1000">`
  : `<svg aria-hidden="true"><use href="#${p.s}"/></svg>`}
        </div>
        <h3>${p.n}</h3>
        <div class="meta"><span>${p.c}</span><span class="price">${eur(p.p)}</span></div>
        <button class="add" data-id="${p.id}">Añadir al carrito</button>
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

$("#grid").addEventListener("click", e => {
  const b = e.target.closest("[data-id]");
  if (!b) return;
  cart[b.dataset.id] = (cart[b.dataset.id] || 0) + 1;
  renderCart();
  b.textContent = "Añadido";
  setTimeout(() => (b.textContent = "Añadir al carrito"), 1100);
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