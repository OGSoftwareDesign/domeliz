const WHATSAPP_NUMBER = "19292575574"; // Cambia este número por el WhatsApp real del restaurante.

const menuItems = [
  { name: "Desayuno Dominicano", category: "Desayunos", price: 250, emoji: "🍳", description: "Mangú, queso frito, salami y huevo." },
  { name: "Tres Golpes", category: "Desayunos", price: 300, emoji: "🍽️", description: "El clásico desayuno dominicano completo." },
  { name: "Pollo Guisado", category: "Platos Fuertes", price: 350, emoji: "🍗", description: "Con arroz, habichuela y ensalada." },
  { name: "Res Guisada", category: "Platos Fuertes", price: 400, emoji: "🥘", description: "Carne suave con sazón criollo." },
  { name: "Chicharrón de Pollo", category: "Platos Fuertes", price: 375, emoji: "🍗", description: "Crujiente, sabroso y acompañado." },
  { name: "Pescado Frito", category: "Mariscos", price: 550, emoji: "🐟", description: "Fresco, dorado y con tostones." },
  { name: "Camarones al Ajillo", category: "Mariscos", price: 650, emoji: "🍤", description: "Camarones en salsa de ajo." },
  { name: "Pasta Alfredo", category: "Pastas", price: 450, emoji: "🍝", description: "Cremosa con pollo o camarones." },
  { name: "Ensalada César", category: "Ensaladas", price: 300, emoji: "🥗", description: "Fresca con aderezo especial." },
  { name: "Moro de Guandules", category: "Acompañamientos", price: 175, emoji: "🍚", description: "Perfecto para acompañar tu plato." },
  { name: "Tostones", category: "Acompañamientos", price: 150, emoji: "🍌", description: "Crujientes y recién hechos." },
  { name: "Jugo Natural", category: "Bebidas", price: 125, emoji: "🥤", description: "Sabores naturales de temporada." }
];

let currentCategory = "Todos";
let cart = [];

const menuGrid = document.getElementById("menuGrid");
const categoryFilter = document.getElementById("categoryFilter");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const whatsappOrder = document.getElementById("whatsappOrder");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

function formatMoney(value) {
  return `RD$ ${value.toLocaleString("es-DO")}`;
}

function renderCategories() {
  const categories = ["Todos", ...new Set(menuItems.map(item => item.category))];
  categoryFilter.innerHTML = categories.map(category => `
    <button class="category-btn ${category === currentCategory ? "active" : ""}" onclick="setCategory('${category}')">${category}</button>
  `).join("");
}

function setCategory(category) {
  currentCategory = category;
  renderCategories();
  renderMenu();
}

function renderMenu() {
  const filtered = currentCategory === "Todos" ? menuItems : menuItems.filter(item => item.category === currentCategory);
  menuGrid.innerHTML = filtered.map((item, index) => `
    <article class="menu-card">
      <span class="emoji">${item.emoji}</span>
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <footer>
        <strong>${formatMoney(item.price)}</strong>
        <button class="add-btn" onclick="addToCart('${item.name}')">Agregar</button>
      </footer>
    </article>
  `).join("");
}

function addToCart(name) {
  const item = menuItems.find(product => product.name === name);
  const existing = cart.find(product => product.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }
  renderCart();
}

function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  renderCart();
}

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío.</p>';
    cartTotal.textContent = formatMoney(0);
    whatsappOrder.href = "#";
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-row">
      <span>${item.quantity} x ${item.name}</span>
      <strong>${formatMoney(item.price * item.quantity)}</strong>
      <button onclick="removeFromCart('${item.name}')">X</button>
    </div>
  `).join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = formatMoney(total);

  const orderText = cart.map(item => `${item.quantity} x ${item.name} - ${formatMoney(item.price * item.quantity)}`).join("%0A");
  const message = `Hola, quiero hacer este pedido:%0A%0A${orderText}%0A%0ATotal estimado: ${formatMoney(total)}%0A%0AMi nombre es:%0AMi dirección es:%0AMétodo de pago:`;
  whatsappOrder.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  whatsappOrder.target = "_blank";
}

document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  alert("Gracias por escribirnos. Muy pronto te contactaremos.");
  this.reset();
});

renderCategories();
renderMenu();
renderCart();
