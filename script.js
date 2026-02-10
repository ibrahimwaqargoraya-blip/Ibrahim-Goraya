/**
 * McDonald's Mobile App Prototype - Logic & Data
 */

// --- Menu Data ---
const menuData = {
    categories: [
        { id: 'burgers', name: 'Burgers', icon: '🍔' },
        { id: 'chicken', name: 'Chicken', icon: '🍗' },
        { id: 'sides', name: 'Sides', icon: '🍟' },
        { id: 'beverages', name: 'Beverages', icon: '🥤' },
        { id: 'desserts', name: 'Desserts', icon: '🍦' }
    ],
    items: [
        {
            id: 'b1',
            name: 'Big Mac',
            category: 'burgers',
            price: 5.99,
            description: 'The one and only McDonald’s Big Mac® Combo Meal. Two 100% beef patties, Big Mac Sauce, lettuce, cheese, pickles and onions on a sesame seed bun.',
            calories: 550,
            fat: '30g',
            protein: '25g',
            carbs: '45g',
            image: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Big-Mac-1:1-3-product-tile-desktop'
        },
        {
            id: 'b2',
            name: 'Quarter Pounder with Cheese',
            category: 'burgers',
            price: 6.49,
            description: 'Each Quarter Pounder® with Cheese burger features a ¼ lb.* of 100% fresh beef that’s hot, deliciously juicy and cooked when you order.',
            calories: 520,
            fat: '26g',
            protein: '30g',
            carbs: '42g',
            image: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Quarter-Pounder-with-Cheese-1:1-3-product-tile-desktop'
        },
        {
            id: 'b3',
            name: 'McDouble',
            category: 'burgers',
            price: 3.99,
            description: 'The classic McDouble® burger features two 100% pure beef patties seasoned with just a pinch of salt and pepper.',
            calories: 400,
            fat: '20g',
            protein: '22g',
            carbs: '33g',
            image: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-McDouble-1:1-3-product-tile-desktop'
        },
        {
            id: 'c1',
            name: 'McChicken',
            category: 'chicken',
            price: 4.29,
            description: 'It’s a classic for a reason. The McChicken® is a fan favorite for its crispy chicken patty, topped with shredded lettuce and creamy mayonnaise.',
            calories: 400,
            fat: '21g',
            protein: '14g',
            carbs: '39g',
            image: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-McChicken-1:1-3-product-tile-desktop'
        },
        {
            id: 'c2',
            name: '10 pc. McNuggets',
            category: 'chicken',
            price: 7.99,
            description: 'Our tender, juicy Chicken McNuggets® are made with white meat chicken and no artificial colors, flavors or preservatives.',
            calories: 410,
            fat: '24g',
            protein: '23g',
            carbs: '26g',
            image: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Chicken-McNuggets-10pc-1:1-3-product-tile-desktop'
        },
        {
            id: 's1',
            name: 'Large Fries',
            category: 'sides',
            price: 3.49,
            description: 'McDonald\'s World Famous Fries® are made with premium potatoes and are crispy and golden on the outside and fluffy on the inside.',
            calories: 480,
            fat: '23g',
            protein: '5g',
            carbs: '65g',
            image: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-fries-large'
        },
        {
            id: 'dr1',
            name: 'Coca-Cola',
            category: 'beverages',
            price: 2.19,
            description: 'Enjoy a cold, refreshing Coca-Cola® with your meal.',
            calories: 200,
            fat: '0g',
            protein: '0g',
            carbs: '55g',
            image: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Coca-Cola-Classic-Small-1:1-3-product-tile-desktop'
        },
        {
            id: 'ds1',
            name: 'Oreo McFlurry',
            category: 'desserts',
            price: 4.59,
            description: 'The McDonald’s Oreo® McFlurry® is a popular combination of creamy vanilla soft serve and crunchy Oreo® cookie pieces.',
            calories: 510,
            fat: '16g',
            protein: '12g',
            carbs: '80g',
            image: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-McFlurry-with-OREO-Cookies-1:1-3-product-tile-desktop'
        }
    ]
};

// --- State ---
let state = {
    currentView: 'home',
    selectedCategory: 'burgers',
    selectedItemId: null,
    cart: JSON.parse(localStorage.getItem('mcd_cart')) || []
};

// --- Navigation ---
function navigateTo(view, params = {}) {
    state.currentView = view;
    if (params.category) state.selectedCategory = params.category;
    if (params.itemId) state.selectedItemId = params.itemId;

    // Update navigation active state
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.view === view);
    });

    render();
    window.scrollTo(0, 0);
}

// --- Cart Logic ---
function addToCart(itemId) {
    const item = menuData.items.find(i => i.id === itemId);
    const existing = state.cart.find(i => i.id === itemId);

    if (existing) {
        existing.quantity += 1;
    } else {
        state.cart.push({ ...item, quantity: 1 });
    }

    saveCart();
    updateCartBadge();

    // Provide visual feedback
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = `Added ${item.name} to cart`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}

function removeFromCart(itemId) {
    state.cart = state.cart.filter(i => i.id !== itemId);
    saveCart();
    updateCartBadge();
    if (state.currentView === 'cart') render();
}

function updateQuantity(itemId, delta) {
    const item = state.cart.find(i => i.id === itemId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            saveCart();
            updateCartBadge();
            if (state.currentView === 'cart') render();
        }
    }
}

function saveCart() {
    localStorage.setItem('mcd_cart', JSON.stringify(state.cart));
}

function updateCartBadge() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cart-badge');
    if (badge) {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// --- Rendering Functions ---

function render() {
    const container = document.getElementById('view-container');
    if (!container) return;

    container.innerHTML = '';

    switch(state.currentView) {
        case 'home':
            renderHome(container);
            break;
        case 'menu':
            renderMenu(container);
            break;
        case 'product-detail':
            renderProductDetail(container);
            break;
        case 'cart':
            renderCart(container);
            break;
        case 'checkout':
            renderCheckout(container);
            break;
        case 'confirmation':
            renderConfirmation(container);
            break;
        default:
            renderHome(container);
    }

    if (window.lucide) {
        lucide.createIcons();
    }
}

function renderHome(container) {
    container.innerHTML = `
        <section class="home-view">
            <div class="promo-banner">
                <div class="promo-content">
                    <h2>Free Large Fries</h2>
                    <p>When you download the app and join MyMcDonald's Rewards.</p>
                    <button class="btn btn-yellow" onclick="navigateTo('menu')">Order Now</button>
                </div>
                <img src="https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-fries-large" alt="Fries">
            </div>

            <div class="section-header">
                <h3>Featured Items</h3>
            </div>

            <div class="featured-grid">
                ${menuData.items.slice(0, 4).map(item => `
                    <div class="featured-card" onclick="navigateTo('product-detail', { itemId: '${item.id}' })">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="card-info">
                            <h4>${item.name}</h4>
                            <p>$${item.price.toFixed(2)}</p>
                        </div>
                        <button class="add-btn" onclick="event.stopPropagation(); addToCart('${item.id}')">
                            <i data-lucide="plus"></i>
                        </button>
                    </div>
                `).join('')}
            </div>

            <div class="rewards-card">
                <div class="rewards-text">
                    <h3>MyMcDonald's Rewards</h3>
                    <p>You have <strong>1,250</strong> points</p>
                </div>
                <div class="rewards-icon">
                    <i data-lucide="award"></i>
                </div>
            </div>
        </section>
    `;
}

function renderMenu(container) {
    const filteredItems = menuData.items.filter(item => item.category === state.selectedCategory);

    container.innerHTML = `
        <section class="menu-view">
            <div class="category-tabs">
                ${menuData.categories.map(cat => `
                    <button class="cat-tab ${state.selectedCategory === cat.id ? 'active' : ''}"
                            onclick="state.selectedCategory = '${cat.id}'; renderMenu(document.getElementById('view-container'))">
                        <span class="cat-icon">${cat.icon}</span>
                        <span>${cat.name}</span>
                    </button>
                `).join('')}
            </div>

            <div class="menu-items-list">
                ${filteredItems.map(item => `
                    <div class="menu-item-row" onclick="navigateTo('product-detail', { itemId: '${item.id}' })">
                        <div class="item-img">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="item-details">
                            <h4>${item.name}</h4>
                            <p class="item-desc">${item.description.substring(0, 60)}...</p>
                            <p class="item-price">$${item.price.toFixed(2)}</p>
                        </div>
                        <button class="add-btn-small" onclick="event.stopPropagation(); addToCart('${item.id}')">
                            <i data-lucide="plus"></i>
                        </button>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
    if (window.lucide) lucide.createIcons();
}

function renderProductDetail(container) {
    const item = menuData.items.find(i => i.id === state.selectedItemId);
    if (!item) return navigateTo('menu');

    container.innerHTML = `
        <section class="product-detail-view">
            <button class="back-btn" onclick="navigateTo('menu')">
                <i data-lucide="chevron-left"></i>
            </button>

            <div class="product-hero">
                <img src="${item.image}" alt="${item.name}">
            </div>

            <div class="product-info">
                <h1>${item.name}</h1>
                <p class="price">$${item.price.toFixed(2)}</p>
                <p class="description">${item.description}</p>

                <div class="nutrition-box">
                    <h3>Nutritional Information</h3>
                    <div class="nutrition-grid">
                        <div class="nutri-item"><span>Calories</span><strong>${item.calories}</strong></div>
                        <div class="nutri-item"><span>Fat</span><strong>${item.fat}</strong></div>
                        <div class="nutri-item"><span>Protein</span><strong>${item.protein}</strong></div>
                        <div class="nutri-item"><span>Carbs</span><strong>${item.carbs}</strong></div>
                    </div>
                </div>
            </div>

            <div class="action-bar">
                <button class="btn btn-yellow btn-full" onclick="addToCart('${item.id}'); navigateTo('cart')">
                    Add to Order
                </button>
            </div>
        </section>
    `;
}

function renderCart(container) {
    if (state.cart.length === 0) {
        container.innerHTML = `
            <section class="cart-view empty-cart">
                <i data-lucide="shopping-bag" size="64"></i>
                <h2>Your bag is empty</h2>
                <p>Add some delicious items from our menu!</p>
                <button class="btn btn-yellow" onclick="navigateTo('menu')">View Menu</button>
            </section>
        `;
        return;
    }

    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    container.innerHTML = `
        <section class="cart-view">
            <div class="section-header">
                <h2>Your Order</h2>
            </div>

            <div class="cart-items">
                ${state.cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-info">
                            <h4>${item.name}</h4>
                            <p>$${item.price.toFixed(2)}</p>
                        </div>
                        <div class="quantity-controls">
                            <button onclick="updateQuantity('${item.id}', -1)">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="updateQuantity('${item.id}', 1)">+</button>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="order-summary">
                <div class="summary-line"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
                <div class="summary-line"><span>Tax</span><span>$${tax.toFixed(2)}</span></div>
                <div class="summary-line total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
            </div>

            <div class="action-bar">
                <button class="btn btn-yellow btn-full" onclick="navigateTo('checkout')">
                    Go to Checkout
                </button>
            </div>
        </section>
    `;
}

function renderCheckout(container) {
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal * 1.08;

    container.innerHTML = `
        <section class="checkout-view">
            <button class="back-btn" onclick="navigateTo('cart')">
                <i data-lucide="chevron-left"></i>
            </button>
            <h2>Checkout</h2>

            <div class="checkout-section">
                <h3>Pickup Location</h3>
                <div class="selector-box">
                    <i data-lucide="map-pin"></i>
                    <div>
                        <p><strong>Main St McDonald's</strong></p>
                        <p>123 Main Street, Cityville</p>
                    </div>
                </div>
            </div>

            <div class="checkout-section">
                <h3>Payment Method</h3>
                <div class="selector-box">
                    <i data-lucide="credit-card"></i>
                    <p>•••• •••• •••• 1234</p>
                </div>
            </div>

            <div class="order-summary-box">
                <h3>Order Summary</h3>
                ${state.cart.map(item => `<p>${item.quantity}x ${item.name} <span class="right">$${(item.price * item.quantity).toFixed(2)}</span></p>`).join('')}
                <hr>
                <p class="total">Total <span class="right">$${total.toFixed(2)}</span></p>
            </div>

            <div class="action-bar">
                <button class="btn btn-yellow btn-full" onclick="completeOrder()">
                    Place Order
                </button>
            </div>
        </section>
    `;
}

function renderConfirmation(container) {
    container.innerHTML = `
        <section class="confirmation-view">
            <div class="success-icon">
                <i data-lucide="check-circle" color="#4bb543" size="80"></i>
            </div>
            <h1>Order Confirmed!</h1>
            <p>Your order <strong>#MC-${Math.floor(Math.random() * 9000) + 1000}</strong> is being prepared.</p>

            <div class="pickup-info">
                <p>Pick up at counter in <strong>10-15 mins</strong></p>
            </div>

            <button class="btn btn-red btn-full" onclick="navigateTo('home')">
                Back to Home
            </button>
        </section>
    `;
}

function completeOrder() {
    state.cart = [];
    saveCart();
    updateCartBadge();
    navigateTo('confirmation');
}

// Initial load & Nav listeners
document.addEventListener('DOMContentLoaded', () => {
    // Nav listeners
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            navigateTo(item.dataset.view);
        });
    });

    updateCartBadge();
    render();
});
