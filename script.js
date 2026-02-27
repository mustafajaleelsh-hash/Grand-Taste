const menuData = [
    {
        id: 1,
        name: "Royal Beef Burger",
        category: "fast-food",
        price: 1250,
        image: "assets/images/burger.png",
        desc: "Gourmet beef patty with aged cheddar and secret sauce."
    },
    {
        id: 2,
        name: "Szechuan Dream Noodles",
        category: "chinese",
        price: 1450,
        image: "assets/images/chinese.png",
        desc: "Spicy wok-flipped noodles with fresh shrimp and peppers."
    },
    {
        id: 3,
        name: "Mutton Karahi Special",
        category: "desi",
        price: 2400,
        image: "assets/images/desi.png",
        desc: "Traditional slow-cooked mutton in a rich tomato and ginger base."
    },
    {
        id: 4,
        name: "Classic Zinger",
        category: "fast-food",
        price: 850,
        image: "assets/images/burger.png",
        desc: "Extra crunchy chicken breast with spicy mayo."
    },
    {
        id: 5,
        name: "Manchurian & Rice",
        category: "chinese",
        price: 1100,
        image: "assets/images/chinese.png",
        desc: "Classic sweet and sour chicken served with fragrant basmati rice."
    },
    {
        id: 6,
        name: "Hyderabadi Biryani",
        category: "desi",
        price: 950,
        image: "assets/images/desi.png",
        desc: "Authentic dum biryani with marinated chicken and saffron rice."
    }
];

let cart = [];

// Initialize Menu
function displayMenuItems(items) {
    const grid = document.getElementById('menu-grid');
    grid.innerHTML = items.map(item => `
        <div class="menu-card glass animate-scale" data-category="${item.category}">
            <div class="card-img">
                <img src="${item.image}" alt="${item.name}">
                <button class="add-to-cart" onclick="addToCart(${item.id})">
                    <i class="fa-solid fa-plus"></i> Add
                </button>
            </div>
            <div class="card-info">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <div class="card-footer">
                    <span class="price">Rs. ${item.price}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter Logic
const tabBtns = document.querySelectorAll('.tab-btn');
tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const category = btn.dataset.category;
        if (category === 'all') {
            displayMenuItems(menuData);
        } else {
            const filtered = menuData.filter(item => item.category === category);
            displayMenuItems(filtered);
        }
    });
});

// Cart Logic
function addToCart(id) {
    const item = menuData.find(p => p.id === id);
    const existing = cart.find(c => c.id === id);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateCart();
    openCart();
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total-price');
    
    // Update count
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.innerText = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart-msg">Your bag is empty</div>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>Rs. ${item.price} x ${item.quantity}</p>
                </div>
                <div class="item-actions">
                    <button onclick="changeQty(${item.id}, -1)"><i class="fa-solid fa-minus"></i></button>
                    <button onclick="changeQty(${item.id}, 1)"><i class="fa-solid fa-plus"></i></button>
                </div>
            </div>
        `).join('');
    }
    
    const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    cartTotal.innerText = `Rs. ${totalPrice}`;
}

function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(c => c.id !== id);
        }
    }
    updateCart();
}

// UI Controls
const cartSidebar = document.getElementById('cart-sidebar');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');

function openCart() {
    cartSidebar.classList.add('active');
}

cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    displayMenuItems(menuData);
});
