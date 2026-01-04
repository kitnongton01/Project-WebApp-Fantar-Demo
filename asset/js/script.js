document.addEventListener('DOMContentLoaded', () => {
    // GSAP Entry Animations
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });

    tl.from(".sidebar", { x: -100, opacity: 0 })
        .from(".header", { y: -50, opacity: 0 }, "-=0.5")
        .from(".discovery h2", { y: 30, opacity: 0 }, "-=0.7")
        .from(".filter-btn", { scale: 0.8, opacity: 0, stagger: 0.1 }, "-=0.8")
        .from(".main-hero", { scale: 0.9, opacity: 0 }, "-=0.7")
        .from(".product-card", { y: 50, opacity: 0, stagger: 0.15 }, "-=0.8")
        .from(".top-selling", { y: 50, opacity: 0 }, "-=0.5");

    // Interactive hover effects for product cards
    const cards = document.querySelectorAll('.product-card, .selling-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card.querySelector('img'), { scale: 1.1, duration: 0.4 });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card.querySelector('img'), { scale: 1, duration: 0.4 });
        });
    });

    // Logout button interaction
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('mouseenter', () => {
            gsap.to(logoutBtn.querySelector('i'), { x: 5, duration: 0.3 });
        });
        logoutBtn.addEventListener('mouseleave', () => {
            gsap.to(logoutBtn.querySelector('i'), { x: 0, duration: 0.3 });
        });
    }

    // Navigation item click interaction
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Check if it's a link, if so let default happen
            if (item.tagName === 'A' || item.closest('a')) return;

            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Subtle click punch
            gsap.to(item, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 });
        });
    });

    // Filter button click interaction
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Pagination interaction
    const pageBtns = document.querySelectorAll('.page-btn');
    const products = document.querySelectorAll('.product-grid-full .product-card');
    const itemsPerPage = 8;
    let currentPage = 1;

    // Initialize View
    showPage(1);

    pageBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Handle Next Arrow
            if (btn.querySelector('.fa-arrow-right')) {
                if (currentPage < 3) {
                    currentPage++;
                    updatePaginationUI();
                    showPage(currentPage);
                }
                return;
            }

            // Handle Numbers
            const pageNum = parseInt(btn.innerText);
            if (!isNaN(pageNum)) {
                currentPage = pageNum;
                updatePaginationUI();
                showPage(currentPage);
            }
        });
    });

    function updatePaginationUI() {
        pageBtns.forEach(b => b.classList.remove('active'));
        // Find button with text == currentPage
        pageBtns.forEach(b => {
            if (parseInt(b.innerText) === currentPage) {
                b.classList.add('active');
            }
        });
    }

    function showPage(page) {
        const start = (page - 1) * itemsPerPage;
        const end = start + itemsPerPage;

        products.forEach((product, index) => {
            if (index >= start && index < end) {
                product.style.display = 'flex';
                // Reset animation for new items
                gsap.fromTo(product, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, delay: (index % itemsPerPage) * 0.1 });
            } else {
                product.style.display = 'none';
            }
        });

        // Scroll to top of grid
        const grid = document.querySelector('.product-grid-full');
        if (grid) {
            grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // Layout Switching Logic
    const modeTabs = document.querySelectorAll('.tab');
    const body = document.body;

    // Check saved preference
    const savedMode = localStorage.getItem('viewMode');
    if (savedMode === 'website') {
        body.classList.add('website-mode');
        // Ensure tabs exist before trying to update them
        if (modeTabs.length > 0) {
            updateActiveTab('website');
        }
    }

    modeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const mode = tab.getAttribute('data-mode');

            if (mode === 'website') {
                body.classList.add('website-mode');
                localStorage.setItem('viewMode', 'website');
            } else {
                body.classList.remove('website-mode');
                localStorage.setItem('viewMode', 'dashboard');
            }
            updateActiveTab(mode);
        });
    });

    function updateActiveTab(mode) {
        modeTabs.forEach(t => {
            if (t.getAttribute('data-mode') === mode) {
                t.classList.add('active');
            } else {
                t.classList.remove('active');
            }
        });
    }

    // Request Form Submission
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            const nameInput = document.querySelector('.request-form input[type="text"]');
            if (nameInput && nameInput.value.trim() !== "") {
                const originalText = submitBtn.innerText;
                submitBtn.innerText = "Request Sent!";
                submitBtn.style.backgroundColor = "#4caf50"; // Green

                setTimeout(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.style.backgroundColor = ""; // Reset
                    document.querySelector('.request-form').reset();
                }, 3000);
            } else {
                alert("Please enter a product name.");
            }
        });
    }
    // === SEARCH & FILTERING LOGIC ===
    const searchInput = document.getElementById('category-search');
    const filterTags = document.querySelectorAll('.filter-tags .tag');
    const productCards = document.querySelectorAll('.product-grid-full .product-card');

    if (searchInput && productCards.length > 0) {
        // Event Listeners
        searchInput.addEventListener('input', filterProducts);

        filterTags.forEach(tag => {
            tag.addEventListener('click', () => {
                // Update active tag style
                filterTags.forEach(t => t.classList.remove('active'));
                tag.classList.add('active');
                filterProducts();
            });
        });

        function filterProducts() {
            const searchTerm = searchInput.value.toLowerCase();
            const activeTag = document.querySelector('.filter-tags .tag.active').textContent.toLowerCase();

            productCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const category = card.getAttribute('data-category');

                // Check Search Match
                const matchesSearch = title.includes(searchTerm);

                // Check Category Match
                // If activeTag is 'all', matches everything.
                const matchesCategory = activeTag === 'all' || category === activeTag;

                if (matchesSearch && matchesCategory) {
                    card.style.display = 'flex';
                    // Reset opacity, scale AND y-position to ensure alignment
                    gsap.to(card, { opacity: 1, scale: 1, y: 0, duration: 0.3, clearProps: "transform" });
                    // clearProps: "transform" removes the inline transform style after animation, preventing layout glitches
                } else {
                    card.style.display = 'none';
                    gsap.to(card, { opacity: 0, scale: 0.9, duration: 0.3 });
                }
            });
        }
    }
    // === PRODUCT DETAILS LOGIC ===

    // 1. Capture Product Click (on index, category, popular, etc.)
    const allProductCards = document.querySelectorAll('.product-card, .selling-card, .hero-grid .product-card');

    allProductCards.forEach(card => {
        if (card.hasAttribute('data-request-listener')) return;
        card.setAttribute('data-request-listener', 'true');

        card.addEventListener('click', (e) => {
            // Prevent if clicking add-to-cart button directly (handled by cart.js)
            if (e.target.closest('.add-cart-btn-icon') || e.target.closest('.cta-btn')) {
                return;
            }

            // Extract Data
            const imgEl = card.querySelector('img');
            const titleEl = card.querySelector('h3');
            const priceEl = card.querySelector('.price');
            const categoryEl = card.getAttribute('data-category') || 'Furniture'; // Default if missing

            if (imgEl && titleEl && priceEl) {
                const productData = {
                    image: imgEl.getAttribute('src'), // Use getAttribute to keep relative path if needed, or src for absolute
                    title: titleEl.innerText,
                    price: priceEl.innerText,
                    category: categoryEl
                };

                // Save to LocalStorage
                localStorage.setItem('fantar_selected_product', JSON.stringify(productData));
            }
        });
    });

    // 2. Render Product Details (only if on product_details.html)
    const detailContainer = document.querySelector('.product-detail-container');
    if (detailContainer) {
        const storedProduct = localStorage.getItem('fantar_selected_product');

        if (storedProduct) {
            const product = JSON.parse(storedProduct);

            // Update UI Elements
            const mainImg = detailContainer.querySelector('.main-image img');
            const title = detailContainer.querySelector('h1');
            const price = detailContainer.querySelector('h2.price');
            const tag = detailContainer.querySelector('.product-tag');

            if (mainImg) mainImg.src = product.image;
            if (title) title.innerText = product.title;
            if (price) price.innerText = product.price;
            if (tag && product.category) tag.innerText = product.category.charAt(0).toUpperCase() + product.category.slice(1); // Capitalize

            // Optional: Update document title
            document.title = `Fantar | ${product.title}`;
        }

        // 3. Quantity Control Logic
        const qtyControl = detailContainer.querySelector('.qty-control');
        if (qtyControl) {
            const minusBtn = qtyControl.querySelector('button:first-child');
            const plusBtn = qtyControl.querySelector('button:last-child');
            const qtySpan = qtyControl.querySelector('span');

            if (minusBtn && plusBtn && qtySpan) {
                minusBtn.addEventListener('click', () => {
                    let currentQty = parseInt(qtySpan.innerText);
                    if (currentQty > 1) {
                        qtySpan.innerText = currentQty - 1;
                    }
                });

                plusBtn.addEventListener('click', () => {
                    let currentQty = parseInt(qtySpan.innerText);
                    qtySpan.innerText = currentQty + 1;
                });
            }
        }
    }
});
