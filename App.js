// Sample Products with Ratings and liked status
const PRODUCTS = [
    { id: 1, name: "T-Shirt", price: 2000, category: "clothes", rating: 4.5, img: "images/tshirt.webp", isLiked: false },
    { id: 2, name: "Laptop", price: 80000, category: "electronics", rating: 4.8, img: "images/laptop.jpeg", isLiked: false },
    { id: 3, name: "Book", price: 150, category: "books", rating: 4.2, img: "images/bhagwat.jpeg", isLiked: false },
    { id: 4, name: "Headphones", price: 5000, category: "electronics", rating: 4.6, img: "images/headphone.jpeg", isLiked: false },
    { id: 5, name: "Jeans", price: 4000, category: "clothes", rating: 4.1, img: "images/jeans.jpeg", isLiked: false },
    { id: 6, name: "Smartphone", price: 60000, category: "electronics", rating: 4.9, img: "images/phone.jpeg", isLiked: false },
    { id: 7, name: "Shoes", price: 1000, category: "shoes", rating: 4.0, img: "images/shoesmen.jpeg", isLiked: false },
    { id: 8, name: "Gown", price: 6000, category: "clothes", rating: 4.4, img: "images/gown.jpeg", isLiked: false },
    { id: 9, name: "Formal Suit", price: 2000, category: "clothes", rating: 4.5, img: "images/groommen.jpeg", isLiked: false },
    { id: 10, name: "T.V.", price: 8500, category: "electronics", rating: 4.7, img: "images/TV.jpeg", isLiked: false },
    { id: 11, name: "Suit", price: 1500, category: "clothes", rating: 4.3, img: "images/suit.jpeg", isLiked: false },
    { id: 12, name: "Headphones", price: 5500, category: "electronics", rating: 4.6, img: "images/headphone2.jpeg", isLiked: false },
    { id: 13, name: "Jeans", price: 4000, category: "clothes", rating: 4.1, img: "images/jeans2.webp", isLiked: false },
    { id: 14, name: "Beauty Set", price: 1200, category: "beauty", rating: 4.7, img: "images/beautyset.webp", isLiked: false },
    { id: 15, name: "Sunscreen", price: 600, category: "beauty", rating: 4.7, img: "images/mamaearths.webp", isLiked: false },
    { id: 16, name: "WishCare Lipbalm", price: 300, category: "beauty", rating: 5.0, img: "images/lipbalm.webp", isLiked: false },
    { id: 17, name: "Frock", price: 800, category: "clothes", rating: 4.0, img: "images/frock.jpeg", isLiked: false },
    { id: 18, name: "Jeans", price: 2500, category: "clothes", rating: 4.5, img: "images/jeans2.webp", isLiked: false },
    { id: 19, name: "Shoes", price: 2000, category: "shoes", rating: 4.1, img: "images/shoes2.jpeg", isLiked: false },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// ------------------- Theme Toggle -------------------
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const themeBtn = document.getElementById('theme-toggle');
    if (document.body.classList.contains('dark-theme')) {
        themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'dark');
    } else {
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'light');
    }
}

// ------------------- Render Products -------------------
function renderProducts() {
    const search = document.getElementById("search").value.toLowerCase();
    const sort = document.getElementById("sort").value;
    const container = document.getElementById("products");

    let filtered = PRODUCTS.filter(p => p.name.toLowerCase().includes(search));

    if (sort === "low-high") filtered.sort((a, b) => a.price - b.price);
    if (sort === "high-low") filtered.sort((a, b) => b.price - a.price);
    if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

    container.innerHTML = "";
    if (filtered.length === 0) {
        container.innerHTML = "<p style='text-align: center; color: #9ca3af; font-size: 18px; margin-top: 50px;'>No products found.</p>";
    } else {
        filtered.forEach(p => {
            const isLiked = wishlist.some(item => item.id === p.id);
            const ratingStars = '<i class="fas fa-star"></i>'.repeat(Math.floor(p.rating)) +
                                (p.rating % 1 !== 0 ? '<i class="fas fa-star-half-alt"></i>' : '');
            container.innerHTML += `
                <div class="product" data-aos="fade-up">
                    <div class="product-img-container" onclick="openModal('${p.img}')">
                        <img src="${p.img}" alt="${p.name}">
                    </div>
                    <div class="product-info">
                        <h3>${p.name}</h3>
                        <div class="rating">${ratingStars}</div>
                        <p>₹${p.price}</p>
                    </div>
                    <div class="product-actions">
                        <i class="fas fa-heart ${isLiked ? 'liked' : ''}" onclick="addToWishlist(${p.id})"></i>
                        <div class="product-buttons">
                            <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
                            <button class="buy-btn" onclick="buyNow(${p.id})">Buy Now</button>
                        </div>
                    </div>
                </div>
            `;
        });
    }
}

function filterByCategory(category) {
    const allProducts = document.querySelectorAll('.product');
    allProducts.forEach(p => {
        const productCategory = PRODUCTS.find(prod => prod.name === p.querySelector('h3').textContent).category;
        if (category === 'all' || productCategory === category) {
            p.style.display = 'block';
        } else {
            p.style.display = 'none';
        }
    });
}

// ------------------- Notification -------------------
function showNotification(message) {
    const notification = document.getElementById("notification");
    notification.textContent = message;
    notification.classList.add("show");
    setTimeout(() => {
        notification.classList.remove("show");
    }, 2000);
}

// ------------------- Add to Cart -------------------
function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart();
    showNotification(`${product.name} added to cart!`);
}

// ------------------- Buy Now -------------------
function buyNow(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    showNotification(`Proceeding to buy: ${product.name} for ₹${product.price}`);
}

// ------------------- Wishlist Functions -------------------
function addToWishlist(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    const existing = wishlist.find(item => item.id === productId);
    const heartIcon = event.target;

    if (existing) {
        wishlist = wishlist.filter(item => item.id !== productId);
        showNotification(`${product.name} removed from wishlist!`);
        heartIcon.classList.remove('liked');
    } else {
        wishlist.push(product);
        showNotification(`${product.name} added to wishlist!`);
        heartIcon.classList.add('liked');
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    renderWishlist();
}

function toggleWishlist() {
    document.getElementById("wishlist").classList.toggle("active");
    renderWishlist();
}

function renderWishlist() {
    const itemsContainer = document.getElementById("wishlist-items");
    itemsContainer.innerHTML = "";
    if (wishlist.length === 0) {
        itemsContainer.innerHTML = "<p style='text-align: center; color: #9ca3af; padding-top: 20px;'>Your wishlist is empty.</p>";
    } else {
        wishlist.forEach(item => {
            itemsContainer.innerHTML += `
            <div>
                <span>${item.name} - ₹${item.price}</span>
                <button onclick="removeFromWishlist(${item.id})">❌</button>
            </div>
            `;
        });
    }
}

function removeFromWishlist(id) {
    const product = PRODUCTS.find(p => p.id === id);
    product.isLiked = false;
    wishlist = wishlist.filter(i => i.id !== id);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    renderWishlist();
    renderProducts(); // Re-render to update heart icon
}

// ------------------- Cart Functions -------------------
function toggleCart() {
    document.getElementById("cart").classList.toggle("active");
    renderCart();
}

function renderCart() {
    const itemsContainer = document.getElementById("cart-items");
    const totalText = document.getElementById("cart-total");
    const count = document.getElementById("cart-count");

    itemsContainer.innerHTML = "";
    let total = 0, qty = 0;

    if (cart.length === 0) {
        itemsContainer.innerHTML = "<p style='text-align: center; color: #9ca3af; padding-top: 20px;'>Your cart is empty.</p>";
    } else {
        cart.forEach(item => {
            total += item.price * item.qty;
            qty += item.qty;
            itemsContainer.innerHTML += `
            <div>
                <span>${item.name} x${item.qty} - ₹${item.price * item.qty}</span>
                <button onclick="removeFromCart(${item.id})">❌</button>
            </div>
            `;
        });
    }

    totalText.innerText = `Total: ₹${total}`;
    count.innerText = qty;
}

function removeFromCart(id) {
    const item = cart.find(i => i.id === id);
    if (item.qty > 1) {
        item.qty -= 1;
    } else {
        cart = cart.filter(i => i.id !== id);
    }
    saveCart();
}

function clearCart() {
    cart = [];
    saveCart();
    showNotification("Cart cleared successfully!");
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

// ------------------- Modal (Image & Auth) -------------------
function openModal(imgSrc) {
    document.getElementById("imageModal").style.display = "block";
    document.getElementById("modalImg").src = imgSrc;
}

function closeModal() {
    document.getElementById("imageModal").style.display = "none";
}

function toggleAuthModal() {
    document.getElementById('auth-modal').style.display = 'block';
}

function closeAuthModal() {
    document.getElementById('auth-modal').style.display = 'none';
}

document.getElementById('auth-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-password').value;
    // Simple validation
    if (email && password) {
        showNotification("Logged in successfully! Welcome back.");
        closeAuthModal();
    } else {
        document.getElementById('auth-message').textContent = "Please enter email and password.";
    }
});

// Init
window.onload = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        document.getElementById('theme-toggle').innerHTML = '<i class="fas fa-moon"></i>';
    }
    renderProducts();
    renderCart();
    renderWishlist();
};