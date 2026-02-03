const products = [
    // --- ELECTRONICS (1-10) ---
    {id: 1, name: "Sony WH-1000XM5", price: 24999, category: "electronics", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=500&q=80"},
    {id: 2, name: "Apple Watch Series 9", price: 41900, category: "electronics", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=500&q=80"},
    {id: 3, name: "Gaming Mouse RGB", price: 1499, category: "electronics", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=80"},
    {id: 4, name: "Mechanical Keyboard", price: 4500, category: "electronics", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=500&q=80"},
    {id: 5, name: "4K Action Camera", price: 8999, category: "electronics", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=500&q=80"},
    {id: 6, name: "Wireless Earbuds", price: 2999, category: "electronics", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=80"},
    {id: 7, name: "VR Headset", price: 25000, category: "electronics", image: "https://static.wixstatic.com/media/08ad48_11ec275da4af4593a7dba31cf257a11d~mv2.jpg/v1/fill/w_1000,h_432,al_c,q_85,usm_0.66_1.00_0.01/08ad48_11ec275da4af4593a7dba31cf257a11d~mv2.jpg"},
    {id: 8, name: "Smart Speaker", price: 9959, category: "electronics", image: "https://buy.budli.in/cdn/shop/files/CopyofUntitled3_aa68047a-41f8-414f-85ea-e88bbb2a9c48.jpg?v=1753095910"},
    {id: 9, name: "Portable Power Bank", price: 1200, category: "electronics", image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=500&q=80"},
    {id: 10, name: "Drone with Camera", price: 15999, category: "electronics", image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=500&q=80"},

    // --- FASHION (11-20) ---
    {id: 11, name: "Nike Air Max", price: 9999, category: "fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80"},
    {id: 12, name: "Denim Jacket", price: 2499, category: "fashion", image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=500&q=80"},
    {id: 13, name: "Leather Backpack", price: 3500, category: "fashion", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80"},
    {id: 14, name: "Classic Aviators", price: 1200, category: "fashion", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=80"},
    {id: 15, name: "Casual Hoodie", price: 1800, category: "fashion", image: "https://5.imimg.com/data5/ECOM/Default/2024/2/383536020/IX/JK/CW/211878485/menshoodiehiphopfashiongradientsweatshirtspring-multicolour-500x500.jpg"},
    {id: 16, name: "Men's Wristwatch", price: 4500, category: "fashion", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80"},
    {id: 17, name: "Running Shoes", price: 2200, category: "fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80"},
    {id: 18, name: "Silk Scarf", price: 900, category: "fashion", image: "https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?auto=format&fit=crop&w=500&q=80"},
    {id: 19, name: "Travel Wallet", price: 1500, category: "fashion", image: "https://www.stealthmodeleather.com/cdn/shop/products/01_-_mens_wallet_bifold_600x.jpg?v=1534790860"},
    {id: 20, name: "Baseball Cap", price: 600, category: "fashion", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=500&q=80"},

    // --- HOME & LIVING (21-30) ---
    {id: 21, name: "Minimalist Desk Lamp", price: 1800, category: "home", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpDvriEEV5zHSpcBkhIzEEGj5OOjY-Lmybbw&s"},
    {id: 22, name: "Ceramic Plant Pot", price: 800, category: "home", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=500&q=80"},
    {id: 23, name: "Coffee Maker", price: 3500, category: "home", image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=500&q=80"},
    {id: 24, name: "Scented Candles", price: 500, category: "home", image: "https://www.theumbrellastore.in/cdn/shop/files/4_179595e4-7830-4088-90a4-a86b6063515b.png?v=1717214669"},
    {id: 25, name: "Soft Throw Blanket", price: 1200, category: "home", image: "https://moonlightbedding.co.uk/cdn/shop/articles/What-Is-Sherpa-Fleece-Blanket-A-Comprehensive-Guide-Featured-Image_bb2d5c7c-9d91-4bcb-85cd-732a341dbbb0.png?v=1741594983&width=2048"},
    {id: 26, name: "Wall Clock", price: 900, category: "home", image: "https://www.jaipurcraftonline.com/cdn/shop/files/71Y6CfrxNuL._SL1500.jpg?v=1693587843"},
    {id: 27, name: "Bamboo Cutlery Set", price: 450, category: "home", image: "https://www.pepperhub.in/wp-content/uploads/2025/06/bamboo-cutlery-2.jpg"},
    {id: 28, name: "Modern Vase", price: 750, category: "home", image: "https://cdn.home-designing.com/wp-content/uploads/2021/01/modern-flower-vase.jpg"},
    {id: 29, name: "Cotton Bed Sheets", price: 1500, category: "home", image: "https://alfastore.co.in/content/images/thumbs/0013093_high-quality-cotton-king-size-double-bed-sheet-3_550.jpeg"},
    {id: 30, name: "Wooden Serving Tray", price: 1100, category: "home", image: "https://m.media-amazon.com/images/I/91k+lPjrgsL.jpg"},

    // --- SPORTS & OUTDOOR (31-40) ---
    {id: 31, name: "Yoga Mat", price: 800, category: "sports", image: "https://4.imimg.com/data4/HQ/IA/MY-5797590/y-oga-mats-500x500.jpg"},
    {id: 32, name: "Dumbbells Pair (5kg)", price: 1500, category: "sports", image: "https://m.media-amazon.com/images/I/61CDLd-rFwL.jpg"},
    {id: 33, name: "Tennis Racket", price: 2500, category: "sports", image: "https://www.khelmart.com/pub/media/catalog/product/cache/712b931dac1b924a11d1b7282ad89910/1/_/1_274.jpg"},
    {id: 34, name: "Football", price: 900, category: "sports", image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=500&q=80"},
    {id: 35, name: "Camping Tent", price: 4500, category: "sports", image: "https://m.media-amazon.com/images/I/81pSTzxLxlL._AC_UF894,1000_QL80_.jpg"},
    {id: 36, name: "Hiking Backpack", price: 3200, category: "sports", image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=500&q=80"},
    {id: 37, name: "Cycling Helmet", price: 1200, category: "sports", image: "https://rukminim2.flixcart.com/image/480/640/xif0q/helmet/e/l/e/adjustable-cycling-helmet-cycle-helmet-bicycle-helmet-for-boys-original-imah46g7thjtpxnq.jpeg?q=90"},
    {id: 38, name: "Water Bottle", price: 600, category: "sports", image: "https://bergnerhome.in/cdn/shop/files/BGIN-6566-1.jpg?v=1736094868&width=2048"},
    {id: 39, name: "Skateboard", price: 2800, category: "sports", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUGvB8-1eqykOHiyQxXUsDhVklecQzgDocJA&s"},
    {id: 40, name: "Resistance Bands", price: 500, category: "sports", image: "https://cdn.thewirecutter.com/wp-content/media/2025/01/resistancebands-2048px-00137.jpg?auto=webp&quality=75&width=1024"},

    // --- BEAUTY & HEALTH (41-45) ---
    {id: 41, name: "Organic Face Serum", price: 1200, category: "beauty", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80"},
    {id: 42, name: "Matte Lipstick", price: 650, category: "beauty", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80"},
    {id: 43, name: "Bamboo Toothbrush", price: 200, category: "beauty", image: "https://www.daisylife.in/cdn/shop/files/Bamboo-Toothbrush_2.jpg?v=1751360706"},
    {id: 44, name: "Perfume Bottle", price: 2500, category: "beauty", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80"},
    {id: 45, name: "Hair Dryer", price: 1800, category: "beauty", image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=500&q=80"},

    // --- BOOKS (46-50) ---
    {id: 46, name: "The Great Gatsby", price: 350, category: "books", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=500&q=80"},
    {id: 47, name: "Atomic Habits", price: 500, category: "books", image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=500&q=80"},
    {id: 48, name: "Coding for Dummies", price: 800, category: "books", image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=500&q=80"},
    {id: 49, name: "Sci-Fi Novel", price: 450, category: "books", image: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=500&q=80"},
    {id: 50, name: "Hardcover Notebook", price: 250, category: "books", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=500&q=80"}
];