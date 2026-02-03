document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    setupCartEvents(); // Handle clicks cleanly
});

function renderCart() {
    const cartContainer = document.getElementById('cart-items');
    const cart = getCartData(); // using the helper from script.js
    const emptyMsg = document.getElementById('empty-msg');
    const summary = document.getElementById('cart-summary');

    // Handle empty state
    if (cart.length === 0) {
        cartContainer.innerHTML = '';
        emptyMsg.style.display = 'block';
        summary.style.display = 'none';
        return;
    }

    emptyMsg.style.display = 'none';
    summary.style.display = 'block';

    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div style="display:flex; align-items:center; gap:10px;">
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h4>${item.name}</h4>
                    <small>${formatMoney(item.price)}</small>
                </div>
            </div>
            
            <div class="qty-controls">
                <button class="qty-btn" data-id="${item.id}" data-action="decrease">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" data-id="${item.id}" data-action="increase">+</button>
            </div>
            
            <h4>${formatMoney(item.price * item.quantity)}</h4>
            
            <button class="remove-btn" data-id="${item.id}">×</button>
        </div>
    `).join('');

    calculateTotal(cart);
}

// Catch all clicks inside the cart container (Event Delegation)
function setupCartEvents() {
    const cartContainer = document.getElementById('cart-items');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Listen for Remove or Qty changes
    cartContainer.addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        
        if (e.target.classList.contains('remove-btn')) {
            removeItem(id);
        }
        
        if (e.target.classList.contains('qty-btn')) {
            const action = e.target.dataset.action;
            const change = action === 'increase' ? 1 : -1;
            updateQty(id, change);
        }
    });

    // Listen for Checkout
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
}

function updateQty(id, change) {
    let cart = getCartData();
    const item = cart.find(i => i.id === id);
    
    if (item) {
        item.quantity += change;
        // Don't let it go below 1, user should use remove button for that
        if (item.quantity < 1) item.quantity = 1; 
        
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        updateCartBadge();
    }
}

function removeItem(id) {
    let cart = getCartData();
    cart = cart.filter(item => item.id !== id); // Keep everything EXCEPT this id
    
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartBadge();
    showToast("Item removed");
}

function calculateTotal(cart) {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Apply 10% discount if order is above 100
    const discount = subtotal > 100 ? subtotal * 0.10 : 0; 
    const finalPrice = subtotal - discount;

    document.getElementById('total-price').innerText = formatMoney(subtotal);
    document.getElementById('discount-price').innerText = `-${formatMoney(discount)}`;
    document.getElementById('final-price').innerText = formatMoney(finalPrice);
}

function checkout() {
    const cart = getCartData();
    
    if (cart.length === 0) {
        showToast("Cart is empty, go buy something!");
        return;
    }

    // Simulate API call / processing
    localStorage.removeItem('cart');
    showToast("Order placed! Thanks for shopping 🚀");
    
    renderCart();
    updateCartBadge();
    
    // Send them home after a sec
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
}