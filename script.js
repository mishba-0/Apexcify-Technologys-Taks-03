// Product Data
const products = [
    { id: 1, title: "Premium Headphones", price: 199, category: "Electronics", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
    { id: 2, title: "Smart Watch", price: 250, category: "Fashion", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
    { id: 3, title: "Phone 15 Pro", price: 999, category: "Electronics", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400" },
    { id: 4, title: "Casual Jacket", price: 120, category: "Fashion", img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400" },
    { id: 5, title: "Laptop", price: 45000, category: "Electronics", img: "https://static.webx.pk/files/78721/Images/hp--15-fd0532nia-laptop-price-in-pakistan-at-galaxy.pk-78721-2357769-020825055331364.webp" },
    { id: 6, title: "Shoes", price: 189, category: "Fashion", img: "https://i.pinimg.com/736x/0e/1e/f7/0e1ef78a791841e511a3aabb27a26a4c.jpg" },
    { id: 7, title: "PC Computer", price: 50000, category: "Electronics", img: "https://media.wired.com/photos/66ce6d4b10fda76fea258f35/master/w_1600%2Cc_limit/Asus-M3402-Offwhite-Background-SOURCE-Asus.jpg" },
    { id: 8, title: "purese", price: 349, category: "Fashion", img: "https://i.pinimg.com/1200x/df/eb/ee/dfebee474998705f67ff13cf1596b6ce.jpg" },
    { id: 9, title: "Home Appliacess", price: 29.599, category: "Electronics", img: "https://static-assets.business.amazon.com/assets/in/7th-feb/Resize_Cooking_626_417_0202.jpg.transform/width-2216/image.jpg" },
    { id: 10, title: "Dress", price: 999, category: "Fashion", img: "https://i.pinimg.com/1200x/da/2d/f9/da2df990fc32e062bd81008162f78ae3.jpg" },
    { id: 11, title: "Fan", price: 12000, category: "Electronics", img: "https://indoappliances.com/cdn/shop/files/10.png?v=1729503504&width=1920" },
    { id: 12, title: "Makeup", price: 15000 , category: "Fashion", img: "https://i.pinimg.com/736x/27/6e/f3/276ef331f2dfa51b1cb35ebaed5cb42d.jpg" },
    { id: 13, title: "Iron", price: 1500, category: "Electronics", img: "https://i.pinimg.com/1200x/86/94/62/8694627bb43bcd802acb7f262bf3deb2.jpg" },
    { id: 14, title: "Watch", price: 3000, category: "Fashion", img: "https://i.pinimg.com/736x/c7/34/4a/c7344a72b42ca235a97e199b05f7d637.jpg" },
    { id: 15, title: "Neumorphic", price: 1500, category: "Electronics", img: "https://i.pinimg.com/1200x/76/62/4a/76624a0e54a08ed534179754c23354ba.jpg" },
    { id: 16, title: "Eyeglasses", price: 120, category: "Fashion", img: "https://i.pinimg.com/1200x/94/a6/f8/94a6f8345b54748cf2386970361a77c2.jpg" },
    { id: 17, title: "Neumorphism", price: 1500, category: "Electronics", img: "https://i.pinimg.com/736x/1e/13/8b/1e138b6bed89238b3f7804a023db547e.jpg" },
    { id: 18, title: "Jacket", price: 5000, category: "Fashion", img: "https://img.fantaskycdn.com/39eaa2bcfcbaf7843668c1c41507cc2b_1024x.jpeg" },
    { id: 19, title: "Ring", price: 1600, category: "Fashion", img: "https://i.pinimg.com/1200x/bb/eb/ad/bbebadf3b4a9662a151826b8b993002e.jpg" },
    { id: 20, title: "Headphones", price: 185, category: "Fashion", img: "https://i.pinimg.com/736x/ad/55/27/ad5527bc6dce1cd61beb479c9b93a9bf.jpg" },

];

let cart = [];

// Display Products
function displayProducts(items) {
    const container = document.getElementById('product-container');
    container.innerHTML = items.map(p => `
        <div class="card">
            <img src="${p.img}">
            <h3>${p.title}</h3>
            <p style="color:#64748b">$${p.price}</p>
            <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join('');
}

// Add to Cart
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCartUI();
}

// Update UI
function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const itemsList = document.getElementById('cart-items');
    itemsList.innerHTML = cart.map((item, index) => `
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:15px; border-bottom:1px solid #f1f1f1; padding-bottom:10px;">
            <img src="${item.img}" width="50" height="50" style="border-radius:5px">
            <div style="flex:1">
                <h4 style="margin:0; font-size:0.9rem">${item.title}</h4>
                <p style="margin:0; font-size:0.8rem; color:var(--main)">$${item.price}</p>
            </div>
            <button onclick="removeItem(${index})" style="background:none; border:none; color:red; cursor:pointer;"><i class="fas fa-trash"></i></button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('cart-total').innerText = `$${total}`;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

// Checkout Logic
function openCheckout() {
    if (cart.length === 0) return alert("Cart khali hai!");
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('order-summary-text').innerText = `Total items: ${cart.length} | Amount: $${total}`;
    document.getElementById('checkout-modal').style.display = "block";
    toggleCart();
}

function closeCheckout() {
    document.getElementById('checkout-modal').style.display = "none";
}

function processOrder(e) {
    e.preventDefault();
    const btn = document.querySelector('.confirm-pay-btn');
    btn.innerText = "Processing...";
    btn.disabled = true;

    setTimeout(() => {
        alert("🎉 Order Successful! Thank you for shopping.");
        cart = [];
        updateCartUI();
        closeCheckout();
        btn.innerText = "Confirm & Pay";
        btn.disabled = false;
    }, 2000);
}

function filterProducts(cat) {
    const filtered = cat === 'all' ? products : products.filter(p => p.category === cat);
    displayProducts(filtered);
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText.includes(cat) || (cat === 'all' && btn.innerText === 'All Products'));
    });
}

// Initial Load
displayProducts(products);

function searchProducts() {
    const searchTerm = document.getElementById('product-search').value.toLowerCase();
    
    // Aapke original products array mein se filter karega
    const filtered = products.filter(product => {
        return product.title.toLowerCase().includes(searchTerm) || 
               product.category.toLowerCase().includes(searchTerm);
    });

    // Filtered results ko screen par dikhayega
    displayProducts(filtered);

    // Agar kuch na miley to message dikhaye
    const container = document.getElementById('product-container');
    if (filtered.length === 0) {
        container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #64748b;">
            <i class="fas fa-search-minus" style="font-size: 3rem; margin-bottom: 10px;"></i>
            <p>No products found matching "${searchTerm}"</p>
        </div>`;
    }
}

function toggleTheme() {
    const body = document.documentElement;
    const icon = document.getElementById('theme-icon');
    
    // Theme Switch Logic
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    }

    // GSAP Animation for smooth transition
    gsap.fromTo("body", { opacity: 0.8 }, { opacity: 1, duration: 0.5 });
}

// Page load par purana theme check karein
window.onload = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.getElementById('theme-icon').className = 'fas fa-sun';
    }
    displayProducts(products); // Initial load
};