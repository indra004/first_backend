## 📄 3. script.js
Action: file_editor view /app/smartshop/script.js
Observation: /app/smartshop/script.js:
1|// Product Database
2|const products = [
3|    // Electronics
4|    {
5|        id: 1,
6|        name: "Premium Wireless Headphones",
7|        price: 1999,
8|        category: "electronics",
9|        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
10|        rating: 4.5,
11|        description: "High-quality wireless headphones with noise cancellation and premium sound quality."
12|    },
13|    {
14|        id: 2,
15|        name: "Smart Watch Pro",
16|        price: 2999,
17|        category: "electronics",
18|        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
19|        rating: 4.8,
20|        description: "Feature-packed smartwatch with health tracking, GPS, and water resistance."
21|    },
22|    {
23|        id: 3,
24|        name: "Wireless Earbuds",
25|        price: 1499,
26|        category: "electronics",
27|        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80",
28|        rating: 4.3,
29|        description: "Compact wireless earbuds with superior sound quality and long battery life."
30|    },
31|    {
32|        id: 4,
33|        name: "Portable Bluetooth Speaker",
34|        price: 1299,
35|        category: "electronics",
36|        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=400&q=80",
37|        rating: 4.6,
38|        description: "Powerful portable speaker with 360° sound and waterproof design."
39|    },
40|    
41|    // Fashion
42|    {
43|        id: 5,
44|        name: "Premium Leather Jacket",
45|        price: 3499,
46|        category: "fashion",
47|        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80",
48|        rating: 4.7,
49|        description: "Stylish genuine leather jacket perfect for any occasion."
50|    },
51|    {
52|        id: 6,
53|        name: "Designer Sunglasses",
54|        price: 899,
55|        category: "fashion",
56|        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
57|        rating: 4.4,
58|        description: "Trendy sunglasses with UV protection and polarized lenses."
59|    },
60|    {
61|        id: 7,
62|        name: "Classic Denim Jeans",
63|        price: 1599,
64|        category: "fashion",
65|        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=400&q=80",
66|        rating: 4.2,
67|        description: "Comfortable and durable denim jeans with a perfect fit."
68|    },
69|    {
70|        id: 8,
71|        name: "Sports Sneakers",
72|        price: 2299,
73|        category: "fashion",
74|        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
75|        rating: 4.9,
76|        description: "High-performance sneakers for sports and casual wear."
77|    },
78|    
79|    // Accessories
80|    {
81|        id: 9,
82|        name: "Urban Backpack",
83|        price: 899,
84|        category: "accessories",
85|        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80",
86|        rating: 4.5,
87|        description: "Spacious and stylish backpack perfect for daily commute."
88|    },
89|    {
90|        id: 10,
91|        name: "Leather Wallet",
92|        price: 599,
93|        category: "accessories",
94|        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=400&q=80",
95|        rating: 4.3,
96|        description: "Premium leather wallet with multiple card slots."
97|    },
98|    {
99|        id: 11,
100|        name: "Travel Duffle Bag",
101|        price: 1899,
102|        category: "accessories",
103|        image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=400&q=80",
104|        rating: 4.6,
105|        description: "Large capacity duffle bag perfect for weekend getaways."
106|    },
107|    {
108|        id: 12,
109|        name: "Designer Belt",
110|        price: 799,
111|        category: "accessories",
112|        image: "https://images.unsplash.com/photo-1624222247344-70e0c4a6c49d?auto=format&fit=crop&w=400&q=80",
113|        rating: 4.4,
114|        description: "Elegant leather belt with stylish buckle design."
115|    },
116|    
117|    // Home & Kitchen
118|    {
119|        id: 13,
120|        name: "Coffee Maker Pro",
121|        price: 2499,
122|        category: "home",
123|        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=400&q=80",
124|        rating: 4.7,
125|        description: "Professional coffee maker with multiple brewing options."
126|    },
127|    {
128|        id: 14,
129|        name: "Air Fryer Deluxe",
130|        price: 3299,
131|        category: "home",
132|        image: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=400&q=80",
133|        rating: 4.8,
134|        description: "Healthy cooking with oil-free air frying technology."
135|    },
136|    {
137|        id: 15,
138|        name: "Kitchen Knife Set",
139|        price: 1199,
140|        category: "home",
141|        image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=400&q=80",
142|        rating: 4.5,
143|        description: "Professional-grade stainless steel knife set."
144|    },
145|    {
146|        id: 16,
147|        name: "Decorative Table Lamp",
148|        price: 899,
149|        category: "home",
150|        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80",
151|        rating: 4.4,
152|        description: "Modern table lamp with adjustable brightness."
153|    }
154|];
155|
156|// State Management
157|let cart = JSON.parse(localStorage.getItem('cart')) || [];
158|let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
159|let currentCategory = 'all';
160|let currentSearchTerm = '';
161|
162|// Initialize
163|document.addEventListener('DOMContentLoaded', function() {
164|    // Check if we're on index page
165|    if (document.getElementById('productsGrid')) {
166|        displayProducts(products);
167|        updateCartCount();
168|        updateWishlistCount();
169|    }
170|    
171|    // Check if we're on checkout page
172|    if (document.getElementById('orderItems')) {
173|        displayOrderSummary();
174|    }
175|    
176|    // Load dark mode preference
177|    if (localStorage.getItem('darkMode') === 'true') {
178|        document.body.classList.add('dark');
179|        const themeIcon = document.getElementById('theme-icon');
180|        if (themeIcon) {
181|            themeIcon.classList.remove('fa-moon');
182|            themeIcon.classList.add('fa-sun');
183|        }
184|    }
185|});
186|
187|// Display Products
188|function displayProducts(productsToDisplay) {
189|    const grid = document.getElementById('productsGrid');
190|    if (!grid) return;
191|    
192|    if (productsToDisplay.length === 0) {
193|        grid.innerHTML = '<div class="no-products"><i class="fas fa-box-open"></i><p>No products found</p></div>';
194|        return;
195|    }
196|    
197|    grid.innerHTML = productsToDisplay.map(product => `
198|        <div class="product-card" data-category="${product.category}" data-price="${product.price}" data-id="${product.id}">
199|            <div class="product-image">
200|                <img src="${product.image}" alt="${product.name}" loading="lazy">
201|                <div class="product-badges">
202|                    ${product.price < 1000 ? '<span class="badge-deal">Great Deal</span>' : ''}
203|                </div>
204|                <div class="product-actions">
205|                    <button class="action-btn" onclick="toggleWishlistItem(${product.id})" title="Add to Wishlist" data-testid="wishlist-btn-${product.id}">
206|                        <i class="fa${isInWishlist(product.id) ? 's' : 'r'} fa-heart"></i>
207|                    </button>
208|                    <button class="action-btn" onclick="showQuickView(${product.id})" title="Quick View" data-testid="quick-view-btn-${product.id}">
209|                        <i class="fas fa-eye"></i>
210|                    </button>
211|                </div>
212|            </div>
213|            <div class="product-info">
214|                <div class="product-category">${product.category}</div>
215|                <h3 class="product-name">${product.name}</h3>
216|                <div class="product-rating">
217|                    ${generateStars(product.rating)}
218|                    <span class="rating-text">(${product.rating})</span>
219|                </div>
220|                <p class="product-description">${product.description}</p>
221|                <div class="product-footer">
222|                    <div class="product-price">₹${product.price.toLocaleString()}</div>
223|                    <button class="btn-add-cart" onclick="addToCart(${product.id})" data-testid="add-to-cart-btn-${product.id}">
224|                        <i class="fas fa-cart-plus"></i> Add to Cart
225|                    </button>
226|                </div>
227|            </div>
228|        </div>
229|    `).join('');
230|}
231|
232|// Generate Star Rating
233|function generateStars(rating) {
234|    const fullStars = Math.floor(rating);
235|    const hasHalfStar = rating % 1 !== 0;
236|    let stars = '';
237|    
238|    for (let i = 0; i < fullStars; i++) {
239|        stars += '<i class="fas fa-star"></i>';
240|    }
241|    if (hasHalfStar) {
242|        stars += '<i class="fas fa-star-half-alt"></i>';
243|    }
244|    const emptyStars = 5 - Math.ceil(rating);
245|    for (let i = 0; i < emptyStars; i++) {
246|        stars += '<i class="far fa-star"></i>';
247|    }
248|    
249|    return stars;
250|}
251|
252|// Cart Functions
253|function addToCart(productId) {
254|    const product = products.find(p => p.id === productId);
255|    const existingItem = cart.find(item => item.id === productId);
256|    
257|    if (existingItem) {
258|        existingItem.quantity++;
259|    } else {
260|        cart.push({ ...product, quantity: 1 });
261|    }
262|    
263|    saveCart();
264|    updateCartCount();
265|    showToast(`${product.name} added to cart!`, 'success');
266|}
267|
268|function removeFromCart(productId) {
269|    cart = cart.filter(item => item.id !== productId);
270|    saveCart();
271|    updateCartCount();
272|    displayCartItems();
273|    showToast('Item removed from cart', 'info');
274|}
275|
276|function updateCartQuantity(productId, change) {
277|    const item = cart.find(item => item.id === productId);
278|    if (item) {
279|        item.quantity += change;
280|        if (item.quantity <= 0) {
281|            removeFromCart(productId);
282|        } else {
283|            saveCart();
284|            displayCartItems();
285|        }
286|    }
287|}
288|
289|function saveCart() {
290|    localStorage.setItem('cart', JSON.stringify(cart));
291|}
292|
293|function updateCartCount() {
294|    const count = cart.reduce((total, item) => total + item.quantity, 0);
295|    const cartCountElement = document.getElementById('cart-count');
296|    if (cartCountElement) {
297|        cartCountElement.textContent = count;
298|        if (count > 0) {
299|            cartCountElement.style.display = 'flex';
300|        } else {
301|            cartCountElement.style.display = 'none';
302|        }
303|    }
304|}
305|
306|function toggleCart() {
307|    const sidebar = document.getElementById('cartSidebar');
308|    const overlay = document.getElementById('overlay');
309|    
310|    if (sidebar.classList.contains('active')) {
311|        sidebar.classList.remove('active');
312|        overlay.classList.remove('active');
313|    } else {
314|        sidebar.classList.add('active');
315|        overlay.classList.add('active');
316|        displayCartItems();
317|    }
318|}
319|
320|function displayCartItems() {
321|    const cartItemsContainer = document.getElementById('cartItems');
322|    const cartTotal = document.getElementById('cartTotal');
323|    
324|    if (!cartItemsContainer) return;
325|    
326|    if (cart.length === 0) {
327|        cartItemsContainer.innerHTML = '<div class="empty-cart"><i class="fas fa-shopping-cart"></i><p>Your cart is empty</p></div>';
328|        if (cartTotal) cartTotal.textContent = '₹0';
329|        return;
330|    }
331|    
332|    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
333|    
334|    cartItemsContainer.innerHTML = cart.map(item => `
335|        <div class="cart-item" data-testid="cart-item-${item.id}">
336|            <img src="${item.image}" alt="${item.name}">
337|            <div class="cart-item-info">
338|                <h4>${item.name}</h4>
339|                <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
340|                <div class="quantity-controls">
341|                    <button onclick="updateCartQuantity(${item.id}, -1)" data-testid="decrease-qty-${item.id}">
342|                        <i class="fas fa-minus"></i>
343|                    </button>
344|                    <span data-testid="quantity-${item.id}">${item.quantity}</span>
345|                    <button onclick="updateCartQuantity(${item.id}, 1)" data-testid="increase-qty-${item.id}">
346|                        <i class="fas fa-plus"></i>
347|                    </button>
348|                </div>
349|            </div>
350|            <button class="remove-btn" onclick="removeFromCart(${item.id})" data-testid="remove-item-${item.id}">
351|                <i class="fas fa-trash"></i>
352|            </button>
353|        </div>
354|    `).join('');
355|    
356|    if (cartTotal) {
357|        cartTotal.textContent = `₹${total.toLocaleString()}`;
358|    }
359|}
360|
361|// Wishlist Functions
362|function toggleWishlistItem(productId) {
363|    const product = products.find(p => p.id === productId);
364|    const index = wishlist.findIndex(item => item.id === productId);
365|    
366|    if (index > -1) {
367|        wishlist.splice(index, 1);
368|        showToast('Removed from wishlist', 'info');
369|    } else {
370|        wishlist.push(product);
371|        showToast(`${product.name} added to wishlist!`, 'success');
372|    }
373|    
374|    saveWishlist();
375|    updateWishlistCount();
376|    
377|    // Update heart icon in product card
378|    const productCard = document.querySelector(`[data-id="${productId}"]`);
379|    if (productCard) {
380|        const heartIcon = productCard.querySelector('.action-btn i.fa-heart');
381|        if (heartIcon) {
382|            heartIcon.classList.toggle('fas');
383|            heartIcon.classList.toggle('far');
384|        }
385|    }
386|    
387|    // Update wishlist sidebar if open
388|    if (document.getElementById('wishlistSidebar').classList.contains('active')) {
389|        displayWishlistItems();
390|    }
391|}
392|
393|function isInWishlist(productId) {
394|    return wishlist.some(item => item.id === productId);
395|}
396|
397|function saveWishlist() {
398|    localStorage.setItem('wishlist', JSON.stringify(wishlist));
399|}
400|
401|function updateWishlistCount() {
402|    const wishlistCountElement = document.getElementById('wishlist-count');
403|    if (wishlistCountElement) {
404|        wishlistCountElement.textContent = wishlist.length;
405|        if (wishlist.length > 0) {
406|            wishlistCountElement.style.display = 'flex';
407|        } else {
408|            wishlistCountElement.style.display = 'none';
409|        }
410|    }
411|}
412|
413|function toggleWishlist() {
414|    const sidebar = document.getElementById('wishlistSidebar');
415|    const overlay = document.getElementById('overlay');
416|    
417|    if (sidebar.classList.contains('active')) {
418|        sidebar.classList.remove('active');
419|        overlay.classList.remove('active');
420|    } else {
421|        // Close cart if open
422|        document.getElementById('cartSidebar').classList.remove('active');
423|        sidebar.classList.add('active');
424|        overlay.classList.add('active');
425|        displayWishlistItems();
426|    }
427|}
428|
429|function displayWishlistItems() {
430|    const wishlistItemsContainer = document.getElementById('wishlistItems');
431|    
432|    if (!wishlistItemsContainer) return;
433|    
434|    if (wishlist.length === 0) {
435|        wishlistItemsContainer.innerHTML = '<div class="empty-cart"><i class="fas fa-heart"></i><p>Your wishlist is empty</p></div>';
436|        return;
437|    }
438|    
439|    wishlistItemsContainer.innerHTML = wishlist.map(item => `
440|        <div class="cart-item">
441|            <img src="${item.image}" alt="${item.name}">
442|            <div class="cart-item-info">
443|                <h4>${item.name}</h4>
444|                <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
445|                <button class="btn-add-cart-small" onclick="addToCart(${item.id}); toggleWishlistItem(${item.id});">
446|                    <i class="fas fa-cart-plus"></i> Add to Cart
447|                </button>
448|            </div>
449|            <button class="remove-btn" onclick="toggleWishlistItem(${item.id})">
450|                <i class="fas fa-trash"></i>
451|            </button>
452|        </div>
453|    `).join('');
454|}
455|
456|// Filter and Search Functions
457|function filterByCategory(category) {
458|    currentCategory = category;
459|    
460|    // Update active category pill
461|    document.querySelectorAll('.category-pill').forEach(pill => {
462|        pill.classList.remove('active');
463|    });
464|    document.querySelector(`[data-category="${category}"]`).classList.add('active');
465|    
466|    applyFilters();
467|}
468|
469|function filterProducts() {
470|    const priceLimit = document.getElementById('priceFilter').value;
471|    document.getElementById('priceValue').textContent = `₹${priceLimit}`;
472|    applyFilters();
473|}
474|
475|function searchProducts() {
476|    currentSearchTerm = document.getElementById('searchInput').value.toLowerCase();
477|    applyFilters();
478|}
479|
480|function applyFilters() {
481|    let filtered = products;
482|    
483|    // Category filter
484|    if (currentCategory !== 'all') {
485|        filtered = filtered.filter(p => p.category === currentCategory);
486|    }
487|    
488|    // Price filter
489|    const priceLimit = parseInt(document.getElementById('priceFilter').value);
490|    filtered = filtered.filter(p => p.price <= priceLimit);
491|    
492|    // Search filter
493|    if (currentSearchTerm) {
494|        filtered = filtered.filter(p => 
495|            p.name.toLowerCase().includes(currentSearchTerm) ||
496|            p.description.toLowerCase().includes(currentSearchTerm) ||
497|            p.category.toLowerCase().includes(currentSearchTerm)
498|        );
499|    }
500|    
501|    displayProducts(filtered);
502|}
503|
504|function sortProducts() {
505|    const sortValue = document.getElementById('sortFilter').value;
506|    let filtered = Array.from(document.querySelectorAll('.product-card'));
507|    const grid = document.getElementById('productsGrid');
508|    
509|    const sortedProducts = filtered.map(card => {
510|        const id = parseInt(card.dataset.id);
511|        return products.find(p => p.id === id);
512|    });
513|    
514|    switch(sortValue) {
515|        case 'price-low':
516|            sortedProducts.sort((a, b) => a.price - b.price);
517|            break;
518|        case 'price-high':
519|            sortedProducts.sort((a, b) => b.price - a.price);
520|            break;
521|        case 'rating':
522|            sortedProducts.sort((a, b) => b.rating - a.rating);
523|            break;
524|    }
525|    
526|    displayProducts(sortedProducts);
527|}
528|
529|// Quick View
530|function showQuickView(productId) {
531|    const product = products.find(p => p.id === productId);
532|    const modal = document.getElementById('quickViewModal');
533|    const overlay = document.getElementById('overlay');
534|    const content = document.getElementById('quickViewContent');
535|    
536|    content.innerHTML = `
537|        <div class="quick-view-grid">
538|            <div class="quick-view-image">
539|                <img src="${product.image}" alt="${product.name}">
540|            </div>
541|            <div class="quick-view-info">
542|                <div class="product-category">${product.category}</div>
543|                <h2>${product.name}</h2>
544|                <div class="product-rating">
545|                    ${generateStars(product.rating)}
546|                    <span class="rating-text">(${product.rating})</span>
547|                </div>
548|                <p class="product-description">${product.description}</p>
549|                <div class="product-price large">₹${product.price.toLocaleString()}</div>
550|                <div class="quick-view-actions">
551|                    <button class="btn-primary" onclick="addToCart(${product.id}); closeQuickView();">
552|                        <i class="fas fa-cart-plus"></i> Add to Cart
553|                    </button>
554|                    <button class="btn-secondary" onclick="toggleWishlistItem(${product.id})">
555|                        <i class="fa${isInWishlist(product.id) ? 's' : 'r'} fa-heart"></i> ${isInWishlist(product.id) ? 'Remove from' : 'Add to'} Wishlist
556|                    </button>
557|                </div>
558|            </div>
559|        </div>
560|    `;
561|    
562|    modal.classList.add('active');
563|    overlay.classList.add('active');
564|}
565|
566|function closeQuickView() {
567|    document.getElementById('quickViewModal').classList.remove('active');
568|    document.getElementById('overlay').classList.remove('active');
569|}
570|
571|// Theme Toggle
572|function toggleDark() {
573|    document.body.classList.toggle('dark');
574|    const isDark = document.body.classList.contains('dark');
575|    localStorage.setItem('darkMode', isDark);
576|    
577|    const themeIcon = document.getElementById('theme-icon');
578|    if (themeIcon) {
579|        if (isDark) {
580|            themeIcon.classList.remove('fa-moon');
581|            themeIcon.classList.add('fa-sun');
582|        } else {
583|            themeIcon.classList.remove('fa-sun');
584|            themeIcon.classList.add('fa-moon');
585|        }
586|    }
587|}
588|
589|// Toast Notification
590|function showToast(message, type = 'success') {
591|    const toast = document.getElementById('toast');
592|    toast.textContent = message;
593|    toast.className = `toast ${type} show`;
594|    
595|    setTimeout(() => {
596|        toast.classList.remove('show');
597|    }, 3000);
598|}
599|
600|// Close All Overlays
601|function closeAll() {
602|    document.getElementById('cartSidebar').classList.remove('active');
603|    document.getElementById('wishlistSidebar').classList.remove('active');
604|    document.getElementById('quickViewModal').classList.remove('active');
605|    document.getElementById('overlay').classList.remove('active');
606|}
607|
608|// Checkout Functions
609|function goToCheckout() {
610|    if (cart.length === 0) {
611|        showToast('Your cart is empty!', 'error');
612|        return;
613|    }
614|    window.location.href = 'checkout.html';
615|}
616|
617|function displayOrderSummary() {
618|    const orderItemsContainer = document.getElementById('orderItems');
619|    const subtotalElement = document.getElementById('subtotal');
620|    const shippingElement = document.getElementById('shipping');
621|    const taxElement = document.getElementById('tax');
622|    const grandTotalElement = document.getElementById('grandTotal');
623|    
624|    if (!orderItemsContainer) return;
625|    
626|    if (cart.length === 0) {
627|        orderItemsContainer.innerHTML = '<div class="empty-order"><i class="fas fa-shopping-cart"></i><p>No items in cart</p><a href="index.html" class="btn-primary">Start Shopping</a></div>';
628|        return;
629|    }
630|    
631|    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
632|    const shipping = subtotal > 2000 ? 0 : 100;
633|    const tax = Math.round(subtotal * 0.18);
634|    const grandTotal = subtotal + shipping + tax;
635|    
636|    orderItemsContainer.innerHTML = cart.map(item => `
637|        <div class="order-item">
638|            <img src="${item.image}" alt="${item.name}">
639|            <div class="order-item-info">
640|                <h4>${item.name}</h4>
641|                <div class="order-item-details">
642|                    <span>Qty: ${item.quantity}</span>
643|                    <span>₹${(item.price * item.quantity).toLocaleString()}</span>
644|                </div>
645|            </div>
646|        </div>
647|    `).join('');
648|    
649|    subtotalElement.textContent = `₹${subtotal.toLocaleString()}`;
650|    shippingElement.textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
651|    taxElement.textContent = `₹${tax.toLocaleString()}`;
652|    grandTotalElement.textContent = `₹${grandTotal.toLocaleString()}`;
653|}
654|
655|function selectPayment(method) {
656|    document.getElementById(method).checked = true;
657|}
658|
659|function applyPromo() {
660|    const promoCode = document.getElementById('promoCode').value.toUpperCase();
661|    const discountRow = document.getElementById('discountRow');
662|    const discountElement = document.getElementById('discount');
663|    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
664|    
665|    let discount = 0;
666|    
667|    if (promoCode === 'SAVE10') {
668|        discount = Math.round(subtotal * 0.1);
669|        showToast('Promo code applied! 10% discount', 'success');
670|    } else if (promoCode === 'SAVE20') {
671|        discount = Math.round(subtotal * 0.2);
672|        showToast('Promo code applied! 20% discount', 'success');
673|    } else if (promoCode === 'FLAT500') {
674|        discount = 500;
675|        showToast('Promo code applied! ₹500 off', 'success');
676|    } else {
677|        showToast('Invalid promo code', 'error');
678|        discountRow.style.display = 'none';
679|        return;
680|    }
681|    
682|    discountRow.style.display = 'flex';
683|    discountElement.textContent = `-₹${discount.toLocaleString()}`;
684|    
685|    // Recalculate total
686|    const shipping = subtotal > 2000 ? 0 : 100;
687|    const tax = Math.round((subtotal - discount) * 0.18);
688|    const grandTotal = subtotal - discount + shipping + tax;
689|    
690|    document.getElementById('tax').textContent = `₹${tax.toLocaleString()}`;
691|    document.getElementById('grandTotal').textContent = `₹${grandTotal.toLocaleString()}`;
692|}
693|
694|function placeOrder() {
695|    // Validate form
696|    const form = document.getElementById('checkoutForm');
697|    if (!form.checkValidity()) {
698|        form.reportValidity();
699|        return;
700|    }
701|    
702|    // Get selected payment method
703|    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
704|    
705|    // Generate order ID
706|    const orderId = 'ORD' + Date.now();
707|    
708|    // Show success modal
709|    document.getElementById('orderId').textContent = orderId;
710|    document.getElementById('successModal').classList.add('active');
711|    document.getElementById('overlay').classList.add('active');
712|    
713|    // Clear cart
714|    cart = [];
715|    saveCart();
716|    updateCartCount();
717|    
718|    // Store order in localStorage (for demo purposes)
719|    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
720|    orders.push({
721|        id: orderId,
722|        date: new Date().toISOString(),
723|        paymentMethod: paymentMethod,
724|        total: document.getElementById('grandTotal').textContent
725|    });
726|    localStorage.setItem('orders', JSON.stringify(orders));
727|}
728|