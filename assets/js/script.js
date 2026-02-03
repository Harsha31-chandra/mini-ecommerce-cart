document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    loadTheme();
    
    // Check if we're on the main shop page
    if (document.getElementById('product-grid')) {
        renderProducts(products);
        setupFilters();
        setupProductClicks(); // New: handling clicks without inline HTML
    }
    
    // Hook up the theme toggle safely
    const themeBtn = document.querySelector('.btn-outline');
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }
});

// Helper: Format money safely so we don't have to type '₹' everywhere
const formatMoney = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
};

// Helper: Prevent crashing if LocalStorage gets corrupted
const getCartData = () => {
    try {
        return JSON.parse(localStorage.getItem('cart')) || [];
    } catch (err) {
        console.error("Cart data looks weird, resetting it.", err);
        return [];
    }
};

function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Optional: Swap the icon instantly
    const btn = document.querySelector('.btn-outline');
    if (btn) btn.textContent = isDark ? '☀️ Mode' : '🌙 Mode';
}

function loadTheme() {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        const btn = document.querySelector('.btn-outline');
        if (btn) btn.textContent = '☀️ Mode';
    }
}

function updateCartBadge() {
    const cart = getCartData();
    // Sum up just the quantities
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.textContent = totalItems;
}

// Simple toast notification logic
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.className = "show";
    
    // Hide it after 3 secs
    setTimeout(() => { 
        toast.className = toast.className.replace("show", ""); 
    }, 3000);
}

// --- Home Page specific ---

function renderProducts(items) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = items.map(product => `
        <div class="card">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="card-body">
                <h3>${product.name}</h3>
                <p class="price">${formatMoney(product.price)}</p>
                <button class="add-btn" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Event Delegation: One listener for the whole grid instead of 50
function setupProductClicks() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.addEventListener('click', (e) => {
        // Did they click the add button?
        if (e.target.classList.contains('add-btn')) {
            const id = parseInt(e.target.dataset.id);
            addToCart(id);
        }
    });
}

function addToCart(id) {
    let cart = getCartData();
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        // Spread syntax to copy product details
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    showToast(`${product.name} added! 🛒`);
}

function setupFilters() {
    const searchInput = document.getElementById('search');
    const categorySelect = document.getElementById('category-filter');
    let timeout = null;

    function filterProducts() {
        const term = searchInput.value.toLowerCase();
        const category = categorySelect.value;
        
        const filtered = products.filter(p => 
            p.name.toLowerCase().includes(term) && 
            (category === 'all' || p.category === category)
        );
        renderProducts(filtered);
    }

    // Debounce: Wait for user to stop typing before filtering
    // saves browser performance on slower devices
    searchInput.addEventListener('input', () => {
        clearTimeout(timeout);
        timeout = setTimeout(filterProducts, 300);
    });

    categorySelect.addEventListener('change', filterProducts);
}