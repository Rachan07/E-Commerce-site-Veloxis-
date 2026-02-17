const inventory = [
    { id: 1, cat: 'men', name: "Tailored Wool Coat", price: 8999, img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=400" },
    { id: 2, cat: 'men', name: "Minimal Knit Sweater", price: 2499, img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=400" },
    { id: 3, cat: 'men', name: "Raw Denim Trousers", price: 3200, img: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=400" },
    { id: 4, cat: 'men', name: "Linen Button Down", price: 1800, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400" },
    { id: 5, cat: 'men', name: "Suede Chelsea Boots", price: 5500, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Suede%20Chelsea%20Boots.webp" },
    { id: 6, cat: 'men', name: "Cashmere Scarf", price: 1200, img: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=400" },
    { id: 7, cat: 'men', name: "Velvet Evening Jacket", price: 12000, img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400" },
    { id: 8, cat: 'men', name: "Oxford White Shirt", price: 2100, img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=400" },
    { id: 9, cat: 'men', name: "Chino Performance Shorts", price: 1500, img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=400" },
    { id: 10, cat: 'men', name: "Graphic Tee Luxe", price: 999, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Graphic%20Tee%20Luxe.jpg" },
    { id: 11, cat: 'women', name: "Satin Slip Dress", price: 4500, img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400" },
    { id: 12, cat: 'women', name: "Tweed Two-Piece", price: 6800, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Tweed%20Two-Piece.jpg" },
    { id: 13, cat: 'women', name: "Gold Chain Handbag", price: 2999, img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400" },
    { id: 14, cat: 'women', name: "Pointed Suede Heels", price: 3400, img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=400" },
    { id: 15, cat: 'women', name: "Wide Leg Jumpsuit", price: 5200, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Wide%20Leg%20Jumpsuit.webp" },
    { id: 16, cat: 'women', name: "Crystal Drop Earrings", price: 1500, img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=400" },
    { id: 17, cat: 'women', name: "Organza Blouse", price: 2800, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Organza%20Blouse.webp" },
    { id: 18, cat: 'women', name: "Silk Wrap Skirt", price: 2200, img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=400" },
    { id: 19, cat: 'women', name: "Leather Trench Coat", price: 15000, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/leather.jpg" },
    { id: 20, cat: 'women', name: "Velvet Beret", price: 800, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Velvet%20Beret.jpg" },
    { id: 21, cat: 'electronics', name: "Studio Monitor Pro", price: 18000, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Studio%20Monitor%20Pro.jpg" },
    { id: 22, cat: 'electronics', name: "Wireless Keyboard", price: 4500, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Wireless%20Keyboard.webp" },
    { id: 23, cat: 'electronics', name: "Noise Cancelling Pods", price: 12000, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Noise%20Cancelling%20Pods.jpg" },
    { id: 24, cat: 'electronics', name: "Smart Display 10\"", price: 8900, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Smart%20Display%2010.jpg" },
    { id: 25, cat: 'electronics', name: "Mechanical Clicky Mouse", price: 3200, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Mechanical%20Clicky%20Mouse.webp" },
    { id: 26, cat: 'electronics', name: "4K Pocket Camera", price: 35000, img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400" },
    { id: 27, cat: 'electronics', name: "RGB Ambient Light", price: 1500, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/RGB%20Ambient%20Light.webp" },
    { id: 28, cat: 'electronics', name: "E-Reader Paper 2", price: 10500, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/E-Reader%20Paper%202.webp" },
    { id: 29, cat: 'electronics', name: "Minimal Watch OS", price: 21000, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Minimal%20Watch%20OS.jpg" },
    { id: 30, cat: 'electronics', name: "Charging Pad Duo", price: 2500, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Charging%20Pad%20Duo.avif" },
    { id: 31, cat: 'accessories', name: "Tortoise Shell Frames", price: 4200, img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=400" },
    { id: 32, cat: 'accessories', name: "Pebbled Leather Folio", price: 5400, img: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=400" },
    { id: 33, cat: 'accessories', name: "Titanium Key Ring", price: 800, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Titanium%20Key%20Ring.webp" },
    { id: 34, cat: 'accessories', name: "Canvas Weekend Bag", price: 7200, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400" },
    { id: 35, cat: 'accessories', name: "Hydro Flask Minimal", price: 2400, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Hydro%20Flask%20Minimal.avif" },
    { id: 36, cat: 'accessories', name: "Incense Burner Brass", price: 1900, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Incense%20Burner%20Brass.jpg" },
    { id: 37, cat: 'accessories', name: "Wool Felt Hat", price: 3500, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Wool%20Felt%20Hat.jpg" },
    { id: 38, cat: 'accessories', name: "Silver Signet Ring", price: 4800, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Silver%20Signet%20Ring.jpg" },
    { id: 39, cat: 'accessories', name: "Silk Pocket Square", price: 600, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Silk%20Pocket%20Square.jpg" },
    { id: 40, cat: 'accessories', name: "Automatic Umbrella", price: 1200, img: "https://uploads.onecompiler.io/43wnsdn3b/44duhvudp/Automatic%20Umbrella.jpg" }
];

let cart = [];
let orders = [];
let currentUser = null;

function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if(id === 'cart-page') renderCart();
    if(id === 'orders-page') renderOrders();
    window.scrollTo(0,0);
}

function filterProducts(category) {
    showPage('store-page');
    const grid = document.getElementById('productGrid');
    const filtered = category === 'all' ? inventory : inventory.filter(p => p.cat === category);
    document.getElementById('cat-title').innerText = category === 'all' ? 'Veloxis Collections' : category.toUpperCase();
    
    grid.innerHTML = filtered.map(p => `
        <div class="card">
            <img src="${p.img}" alt="${p.name}">
            <div class="card-info">
                <h4>${p.name}</h4>
                <div class="price">₹${p.price.toLocaleString()}</div>
                <button class="add-btn" onclick="addToCart(${p.id})">Add to Bag</button>
            </div>
        </div>
    `).join('');
}

function handleAuth(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    currentUser = email.split('@')[0];
    document.getElementById('user-display').innerText = "Member: " + currentUser;
    showPage('store-page');
}

function addToCart(id) {
    const item = inventory.find(p => p.id === id);
    const exists = cart.find(c => c.id === id);
    if(exists) exists.qty++; else cart.push({...item, qty: 1});
    updateCartIcon();
}

function updateCartIcon() {
    document.getElementById('cart-count').innerText = cart.reduce((s, i) => s + i.qty, 0);
}

function renderCart() {
    const list = document.getElementById('cart-items-list');
    const section = document.getElementById('checkout-section');
    const empty = document.getElementById('cart-empty-msg');
    
    if(cart.length === 0) {
        section.style.display = 'none';
        empty.style.display = 'block';
        return;
    }

    section.style.display = 'block';
    empty.style.display = 'none';

    list.innerHTML = cart.map((item) => `
        <div class="cart-item">
            <img src="${item.img}">
            <div style="flex:1;">
                <b>${item.name}</b><br>
                <small>Quantity: ${item.qty}</small>
            </div>
            <b>₹${(item.price * item.qty).toLocaleString()}</b>
        </div>
    `).join('');

    const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
    document.getElementById('final-price').innerText = "₹" + total.toLocaleString();
}

function placeOrder() {
    if(!currentUser) { alert("Authorization needed. Please Login."); showPage('login-page'); return; }
    const addr = document.getElementById('addr-text').value;
    if(!addr || addr.length < 10) { alert("Please specify a valid delivery coordinate."); return; }

    const payMethod = document.querySelector('input[name="pay"]:checked').value;
    const orderID = "VLX-" + (Math.floor(Math.random()*900000) + 100000);
    
    orders.unshift({ 
        id: orderID, 
        amount: document.getElementById('final-price').innerText, 
        date: new Date().toLocaleDateString(),
        method: payMethod
    });
    
    document.getElementById('order-details-box').innerHTML = `
        Tracking ID: <b>${orderID}</b><br>
        Service: <b>${payMethod} Express</b><br>
        Status: <b>Manifest Created</b>
    `;
    
    cart = []; updateCartIcon(); showPage('success-page');
}

function renderOrders() {
    const list = document.getElementById('orders-list');
    list.innerHTML = orders.length ? orders.map(o => `
        <div class="glass-card" style="margin-bottom:20px; max-width: 100%; box-sizing: border-box;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <small>ID: ${o.id}</small>
                    <h3 style="margin: 5px 0;">${o.amount}</h3>
                </div>
                <div style="text-align: right;">
                    <small>${o.date}</small><br>
                    <span style="font-size: 12px; color: #0071e3; font-weight: bold;">DISPATCHED</span>
                </div>
            </div>
        </div>`).join('') : "No transaction logs found.";
}

// Initialize
document.addEventListener('DOMContentLoaded', () => filterProducts('all'));