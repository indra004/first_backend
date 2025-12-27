/*************************
 * PRODUCT DATABASE
 *************************/
const products = [
    { id: 1, name: "Premium Wireless Headphones", price: 1999, category: "electronics", rating: 4.5, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80" },
    { id: 2, name: "Smart Watch Pro", price: 2999, category: "electronics", rating: 4.8, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" },
    { id: 3, name: "Wireless Earbuds", price: 1499, category: "electronics", rating: 4.4, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80" },
    { id: 4, name: "Bluetooth Speaker", price: 1299, category: "electronics", rating: 4.6, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80" },

    { id: 5, name: "Sports Sneakers", price: 2299, category: "fashion", rating: 4.7, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" },
    { id: 6, name: "Classic Denim Jacket", price: 2599, category: "fashion", rating: 4.5, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80" },
    { id: 7, name: "Designer Sunglasses", price: 999, category: "fashion", rating: 4.3, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80" },

    { id: 8, name: "Urban Backpack", price: 899, category: "accessories", rating: 4.4, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80" },
    { id: 9, name: "Leather Wallet", price: 699, category: "accessories", rating: 4.2, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80" },
    { id: 10, name: "Stylish Wrist Watch", price: 1899, category: "accessories", rating: 4.6, image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80" },

    { id: 11, name: "Decorative Table Lamp", price: 1299, category: "home", rating: 4.3, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80" },
    { id: 12, name: "Coffee Maker", price: 2499, category: "home", rating: 4.6, image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=600&q=80" },
    { id: 13, name: "Air Fryer", price: 3299, category: "home", rating: 4.8, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=600&q=80" },
    { id: 14, name: "Kitchen Knife Set", price: 1199, category: "home", rating: 4.5, image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=600&q=80" }
];

/*************************
 * STATE
 *************************/
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let currentCategory = "all";
let currentSearch = "";

/*************************
 * INIT
 *************************/
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("productsGrid")) {
        displayProducts(products);
        updateCartBadge();
    }

    if (document.getElementById("orderItems")) {
        displayOrderSummary();
    }
});

/*************************
 * PRODUCT RENDERING
 *************************/
function displayProducts(list) {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    if (!list.length) {
        grid.innerHTML = `<p class="no-products">No products found</p>`;
        return;
    }

    grid.innerHTML = list.map(p => `
        <div class="product-card">
            <div class="product-image">
                <img 
                    src="${p.image}" 
                    alt="${p.name}" 
                    loading="lazy"
                    onerror="this.src='https://via.placeholder.com/300x220?text=No+Image'"
                >
            </div>
            <div class="product-info">
                <h3>${p.name}</h3>
                <div class="product-rating">${generateStars(p.rating)}</div>
                <div class="price">₹${p.price}</div>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        </div>
    `).join("");
}

function generateStars(rating) {
    const full = Math.floor(rating);
    let stars = "";
    for (let i = 0; i < full; i++) stars += "★";
    return `<span class="stars">${stars}</span>`;
}

/*************************
 * CART
 *************************/
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(i => i.id === id);

    if (existing) existing.qty++;
    else cart.push({ ...product, qty: 1 });

    saveCart();
    showToast("Added to cart");
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const badge = document.getElementById("cart-count");
    if (!badge) return;

    const count = cart.reduce((a, b) => a + b.qty, 0);
    badge.textContent = count;
    badge.style.display = count ? "flex" : "none";
}

/*************************
 * FILTERS & SEARCH
 *************************/
function filterByCategory(cat) {
    currentCategory = cat;
    applyFilters();
}

function searchProducts() {
    const input = document.getElementById("searchInput");
    if (!input) return;

    currentSearch = input.value.toLowerCase();
    applyFilters();
}

function applyFilters() {
    let filtered = products.filter(p =>
        (currentCategory === "all" || p.category === currentCategory) &&
        p.name.toLowerCase().includes(currentSearch)
    );

    displayProducts(filtered);
}

/*************************
 * CART SIDEBAR
 *************************/
function toggleCart() {
    document.getElementById("cartSidebar")?.classList.toggle("active");
    document.getElementById("overlay")?.classList.toggle("active");
}

function closeAll() {
    document.getElementById("cartSidebar")?.classList.remove("active");
    document.getElementById("overlay")?.classList.remove("active");
}

/*************************
 * CHECKOUT
 *************************/
function displayOrderSummary() {
    const box = document.getElementById("orderItems");
    if (!box) return;

    let total = 0;
    box.innerHTML = cart.map(i => {
        total += i.price * i.qty;
        return `<div>${i.name} x${i.qty} — ₹${i.price * i.qty}</div>`;
    }).join("");

    document.getElementById("subtotal").textContent = `₹${total}`;
    document.getElementById("tax").textContent = `₹${(total * 0.18).toFixed(0)}`;
    document.getElementById("grandTotal").textContent = `₹${(total * 1.18).toFixed(0)}`;
}

function placeOrder() {
    const termsAccepted = document.getElementById("termsCheck");
    if (!termsAccepted || !termsAccepted.checked) {
        showToast("Please accept Terms & Conditions");
        return;
    }

    const payment = document.querySelector('input[name="payment"]:checked');
    if (!payment) {
        showToast("Please select a payment method");
        return;
    }

    showToast(`Payment Method: ${payment.value.toUpperCase()}`);

    localStorage.removeItem("cart");

    setTimeout(() => {
        showToast("Order placed successfully!");
        window.location.href = "index.html";
    }, 1500);
}


/*************************
 * UI UTILITIES
 *************************/
function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3000);
}

function toggleDark() {
    document.body.classList.toggle("dark");
}
function showTerms() {
    document.getElementById("termsModal")?.classList.add("active");
}

function closeTerms() {
    document.getElementById("termsModal")?.classList.remove("active");
}

