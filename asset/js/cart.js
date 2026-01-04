
// Cart Logic using LocalStorage

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();

    // If we are on the cart page, render items
    if (document.getElementById('cart-items-container')) {
        renderCartItems();
    }

    // Attach click listeners to "Add to Cart" buttons globally
    attachAddToCartListeners();
});

// === CORE CART FUNCTIONS ===

function getCart() {
    return JSON.parse(localStorage.getItem('fantar_cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('fantar_cart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(product) {
    let cart = getCart();
    const existingItem = cart.find(item => item.name === product.name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart(cart);

    // Visual Feedback
    // alert(`${product.name} added to cart!`); // Disabled for animation flow
}

function removeFromCart(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCartItems(); // Re-render if on cart page
}

function updateQuantity(index, change) {
    let cart = getCart();
    if (cart[index]) {
        cart[index].quantity += change;
        if (cart[index].quantity < 1) cart[index].quantity = 1;
        saveCart(cart);
        renderCartItems();
    }
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => {
        const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
        return total + (price * item.quantity);
    }, 0);
}

function checkout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Clear Cart
    localStorage.removeItem('fantar_cart');
    updateCartCount();
    renderCartItems();

    // Show Success Message
    // Using a simple alert for now as requested "show we ordered"
    alert("Order Placed Successfully! Thank you for your purchase.");
}

// === UI UPDATES ===

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Find the cart icon container
    const cartIconContainers = document.querySelectorAll('.header-right .cart');

    cartIconContainers.forEach(container => {
        let badge = container.querySelector('.cart-badge');
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'cart-badge';
            badge.style.cssText = `
                background-color: #ff6b6b;
                color: white;
                font-size: 10px;
                font-weight: bold;
                padding: 2px 6px;
                border-radius: 50%;
                position: absolute;
                top: -5px;
                right: -10px;
            `;
            // Make sure parent is relative
            container.style.position = 'relative';
            const icon = container.querySelector('i');
            if (icon) container.insertBefore(badge, icon.nextSibling);
        }

        if (totalItems > 0) {
            badge.style.display = 'inline-block';
            badge.textContent = totalItems;
        } else {
            badge.style.display = 'none';
        }
    });
}

function attachAddToCartListeners() {
    // Select all elements that look like add to cart buttons
    const buttons = document.querySelectorAll('.product-card .add-cart-btn-icon, .selling-card .add-cart-btn-icon, .cta-btn, .add-to-cart-btn, .product-card i.fa-plus');

    buttons.forEach(btn => {
        if (btn.hasAttribute('data-has-cart-listener')) return;
        btn.setAttribute('data-has-cart-listener', 'true');

        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const card = btn.closest('.product-card') ||
                btn.closest('.selling-card') ||
                btn.closest('.product-detail-container') ||
                document.querySelector('.product-detail-container');

            if (card) {
                let name, price, img;

                const nameEl = card.querySelector('h3, h1');
                const priceEl = card.querySelector('.price, .product-price');
                const imgEl = card.querySelector('img');

                if (nameEl && priceEl && imgEl) {
                    name = nameEl.innerText;
                    price = priceEl.innerText;
                    img = imgEl.src;

                    // Trigger Animation
                    animateFlyToCart(imgEl, () => {
                        addToCart({ name, price, img });
                    });
                }
            }
        });
    });
}

function animateFlyToCart(sourceImg, callback) {
    const cartIcon = document.querySelector('.header-right .cart i');
    if (!cartIcon || !sourceImg) {
        callback();
        return;
    }

    // Create clone
    const clone = sourceImg.cloneNode(true);
    const startRect = sourceImg.getBoundingClientRect();
    const endRect = cartIcon.getBoundingClientRect();

    // Style clone
    clone.style.position = 'fixed';
    clone.style.top = `${startRect.top}px`;
    clone.style.left = `${startRect.left}px`;
    clone.style.width = `${startRect.width}px`;
    clone.style.height = `${startRect.height}px`;
    clone.style.zIndex = '9999';
    clone.style.pointerEvents = 'none';
    clone.style.borderRadius = '50%';
    clone.style.transition = 'none'; // Disable CSS transitions for GSAP control

    document.body.appendChild(clone);

    // Animate
    gsap.to(clone, {
        duration: 0.8,
        top: endRect.top,
        left: endRect.left,
        width: 30,
        height: 30,
        opacity: 0.5,
        ease: "power2.inOut",
        onComplete: () => {
            clone.remove();
            callback();

            // Shake cart icon for effect
            gsap.fromTo(cartIcon,
                { rotation: -10 },
                { rotation: 10, duration: 0.1, yoyo: true, repeat: 5, ease: "linear", onComplete: () => gsap.set(cartIcon, { rotation: 0 }) }
            );
        }
    });
}

function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    const summaryTotal = document.getElementById('cart-total-price');
    const subtotal = document.getElementById('cart-subtotal');

    if (!container) return;

    const cart = getCart();

    if (cart.length === 0) {
        container.innerHTML = '<div style="text-align:center; padding: 40px; color: var(--text-muted);">Your cart is empty.</div>';
        if (summaryTotal) summaryTotal.textContent = '฿0.00';
        if (subtotal) subtotal.textContent = '฿0.00';
        return;
    }

    container.innerHTML = '';

    cart.forEach((item, index) => {
        const priceVal = parseFloat(item.price.replace(/[^0-9.]/g, ''));
        const totalLine = (priceVal * item.quantity).toFixed(2);

        const itemHTML = `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.img}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p class="item-color">Default</p>
                    <p class="item-price">${item.price}</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                </div>
                <div class="cart-item-total">
                    ฿${totalLine}
                </div>
                <div class="cart-item-remove">
                    <button onclick="removeFromCart(${index})"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        `;
        container.innerHTML += itemHTML;
    });

    const total = getCartTotal().toFixed(2);
    if (summaryTotal) summaryTotal.textContent = `฿${total}`;
    if (subtotal) subtotal.textContent = `฿${total}`;
}
