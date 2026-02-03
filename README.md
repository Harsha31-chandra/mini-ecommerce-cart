# HS Store - Mini E-Commerce Frontend

## 📌 Project Overview
This project is a fully functional Mini E-Commerce frontend application built as part of the **Web Developer Intern Assignment **. It simulates a realistic shopping experience where users can browse products, filter by category, manage a shopping cart, and toggle themes.

The application is built using **Pure Vanilla JavaScript**, ensuring high performance without external libraries or frameworks.

## 🚀 Key Features

### 🛒 Core Functionality
* **Dynamic Product Listing:** Displays 50+ products across 6 categories (Electronics, Fashion, Home, Sports, Beauty, Books).
* **Smart Cart System:** Users can add items, update quantities, and remove products.
* **State Management:** Uses **LocalStorage** to persist cart data. Your cart remains saved even if you refresh or close the browser.
* **Dynamic Calculations:** Real-time updates for Subtotal, Discount (10% off orders > ₹100), and Final Price.

### 🎨 UI/UX Enhancements
* **Dark Mode Support:** A toggle switch that saves the user's theme preference.
* **Advanced Filtering:** Search products by name or filter by specific categories.
* **Responsive Design:** Fully optimized layout for Desktops, Tablets, and Mobile devices.
* **Toast Notifications:** Non-intrusive popups when items are added or removed.
* **Animations:** Smooth hover effects on products and buttons.

## 🛠️ Tech Stack
* **HTML5:** Semantic structure.
* **CSS3:** CSS Variables, Flexbox, Grid, and Animations.
* **JavaScript (ES6+):** DOM manipulation, Event handling, and LocalStorage logic.

## 📂 Folder Structure
```text
/ (Root)
├── index.html          # Main Product Listing Page
├── cart.html           # Shopping Cart Page
├── README.md           # Project Documentation
└── assets/
    ├── css/
    │   └── style.css   # Global Styles & Themes
    └── js/
        ├── products.js # Static Data (Array of 50 products)
        ├── cart.js     # Cart-specific logic
        └── script.js   # Shared logic (Theme, Search, Badges)
        
## 💡 Challenges & Learnings
1. **LocalStorage:** It was initially tricky to get the cart to save after refreshing. I learned that `JSON.parse()` and `JSON.stringify()` are essential for storing arrays.
2. **Dark Mode:** I had to make sure the button text changed from "🌙" to "☀️" when clicked, which took some testing.
3. **Event Bubbling:** I used `onclick` in the HTML for simplicity, but in the future, I'd like to try `addEventListener` for better practice.