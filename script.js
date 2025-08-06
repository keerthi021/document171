// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.getElementById("navbar");
menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("show");
});

// Scroll animation for products
const products = document.querySelectorAll(".product");
const observer = new IntersectionObserver(entries => {
  entries.forEach(ent => {
    if (ent.isIntersecting) {
      ent.target.classList.add("visible");
      observer.unobserve(ent.target);
    }
  });
}, { threshold: 0.2 });
products.forEach(p => observer.observe(p));

// Cart logic
let cart = [];
const cartCountEl = document.getElementById("cart-count");
const cartModal = document.getElementById("cart-modal");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");

function updateCartUI() {
  const totalQty = cart.reduce((sum, it) => sum + it.qty, 0);
  cartCountEl.textContent = totalQty;
  cartItemsContainer.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.qty * item.price;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div class="info">
        <div><strong>${item.name}</strong></div>
        <div>₹${item.price} x ${item.qty}</div>
      </div>
      <div>
        <button class="remove-btn" data-id="${item.id}">&times;</button>
      </div>
    `;
    cartItemsContainer.appendChild(div);
  });
  cartTotalEl.textContent = `₹${total}`;
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const id = e.target.dataset.id;
      cart = cart.filter(it => it.id !== id);
      updateCartUI();
    });
  });
}

document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", e => {
    const prod = btn.closest(".product");
    const id = prod.dataset.id;
    const name = prod.dataset.name;
    const price = parseInt(prod.dataset.price, 10);
    const existing = cart.find(it => it.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, name, price, qty: 1 });
    updateCartUI();
  });
});

document.querySelector(".cart-icon").addEventListener("click", () => {
  cartModal.classList.add("active");
});
document.getElementById("close-cart").addEventListener("click", () => {
  cartModal.classList.remove("active");
});
window.addEventListener("click", e => {
  if (e.target === cartModal) cartModal.classList.remove("active");
});
function addToCart(productName, price) {
  alert(`${productName} has been added to your cart for ₹${price}`);
}
// For future interactivity, like adding to cart
console.log("Rhobe Portfolio Loaded");
function toggleMenu() {
  const nav = document.querySelector("nav");
  nav.classList.toggle("show");
}