const App = (function() {

    // DOM Elements
    let loaderBox, header, searchBtn, searchOverlay, searchClose, searchInput, searchResults, backToTopBtn;

    // Initialization
    const init = () => {
        loaderBox = document.querySelector('.page-loader');
        header = document.querySelector('.header');
        
        searchBtn = document.querySelector('.icon-btn-search');
        searchOverlay = document.querySelector('.search-overlay');
        searchClose = document.querySelector('.close-search');
        searchInput = document.querySelector('.search-input');
        searchResults = document.querySelector('.search-results');
        backToTopBtn = document.querySelector('.back-to-top');

        setupEventListeners();
        observeScroll();
        hideLoader();
        injectWhatsApp();
        setupMobileMenu();
    };

    // Standardized Mobile Navigation
    const setupMobileMenu = () => {
        const hamburger = document.querySelector('.hamburger');
        const mobileNav = document.querySelector('.mobile-nav');
        const closeBtn = document.querySelector('.close-btn');
        
        if (!hamburger || !mobileNav) return;

        const openMenu = () => {
            mobileNav.classList.add('active');
            document.body.classList.add('nav-open');
        };

        const closeMenu = () => {
            mobileNav.classList.remove('active');
            document.body.classList.remove('nav-open');
        };

        hamburger.addEventListener('click', (e) => {
            e.preventDefault();
            openMenu();
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                closeMenu();
            });
        }

        // Close on link click
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                closeMenu();
            });
        });

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
                closeMenu();
            }
        });
    };

    // Inject WhatsApp Button
    const injectWhatsApp = () => {
        if (document.querySelector('.whatsapp-float')) return; // Avoid duplicates
        
        const floatBtn = document.createElement('a');
        floatBtn.href = 'https://wa.me/923096795286';
        floatBtn.target = '_blank';
        floatBtn.className = 'whatsapp-float';
        floatBtn.setAttribute('aria-label', 'WhatsApp Chat');
        floatBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
        `;
        document.body.appendChild(floatBtn);
    };

    // Hide initial loader
    const hideLoader = () => {
        if (!loaderBox) return;
        setTimeout(() => {
            loaderBox.classList.add('hidden');
            setTimeout(() => loaderBox.remove(), 800);
        }, 300);
    };

    // Event Listeners
    const setupEventListeners = () => {
        // Sticky Header & Back to top
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                if (header) header.classList.add('is-sticky');
                if (backToTopBtn) backToTopBtn.classList.add('visible');
            } else {
                if (header) header.classList.remove('is-sticky');
                if (backToTopBtn) backToTopBtn.classList.remove('visible');
            }
        });

        // Search Overlay
        if (searchBtn && searchOverlay) {
            searchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                searchOverlay.classList.add('active');
                if (searchInput) {
                    setTimeout(() => searchInput.focus(), 300);
                }
            });
        }

        if (searchClose && searchOverlay) {
            searchClose.addEventListener('click', () => {
                searchOverlay.classList.remove('active');
            });
        }

        // Live Search Debounce
        if (searchInput) {
            let timeout;
            searchInput.addEventListener('input', (e) => {
                clearTimeout(timeout);
                timeout = setTimeout(() => {
                    performSearch(e.target.value);
                }, 300);
            });
        }
    };

    // Perform Live Search
    const performSearch = async (query) => {
        if (!query.trim() || !window.products) {
            if (searchResults) searchResults.innerHTML = '';
            return;
        }

        const lowerQ = query.toLowerCase();
        const results = window.products.filter(p => p.name.toLowerCase().includes(lowerQ) || p.category.toLowerCase().includes(lowerQ)).slice(0, 6); // max 6

        if (!searchResults) return;

        if (results.length === 0) {
            searchResults.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--color-text-light);">No products found matching your search.</div>';
            return;
        }

        let html = '';
        results.forEach(p => {
            html += `
                <a href="product.html?id=${p.id}" class="search-result-item" style="display:block; text-align:center;">
                    <img src="${p.images[0]}" alt="${p.name}" style="aspect-ratio: 3/4; object-fit: cover; width: 100%; border: 1px solid var(--color-border);"/>
                    <h5 class="mt-2" style="font-size: 0.8rem; text-transform:uppercase; letter-spacing:1px; font-family:var(--font-body);">${p.name}</h5>
                    <p style="color:var(--color-text-light); font-size:0.8rem;">Rs. ${p.price.toLocaleString()}</p>
                </a>
            `;
        });
        searchResults.innerHTML = html;
    };

    // Scroll Animations Observer
    const observeScroll = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
    };

    // Toast Notification System
    const showToast = (message) => {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<span>${message}</span>`;
        container.appendChild(toast);

        // trigger reflow
        void toast.offsetWidth;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400); // transition duration
        }, 3000);
    };

    // Quick View Modal
    const showQuickView = async (id) => {
        const product = await getProductById(id);
        if (!product) return;

        let overlay = document.querySelector('.modal-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'modal-overlay';
            document.body.appendChild(overlay);

            // Close when clicking outside content
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) closeQuickView();
            });
        }

        // Generate images html
        // If the product doesn't have 4 images, duplicate the existing ones to simulate front/back/left/right
        let imgs = [...product.images];
        while(imgs.length < 4) { imgs.push(imgs[0]); }
        
        const imagesHtml = imgs.map((img, idx) => 
            `<img src="${img}" class="modal-image ${idx===0 ? 'active' : ''}" data-index="${idx}">`
        ).join('');

        const dotsHtml = imgs.map((_, idx) => 
            `<button class="dot ${idx===0 ? 'active' : ''}" data-index="${idx}"></button>`
        ).join('');

        const modalHtml = `
            <div class="modal-content" style="max-width:1000px; border-radius:4px; overflow:hidden;">
                <button class="modal-close" style="border:none;" onclick="App.closeQuickView()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
                <div class="modal-grid">
                    <div class="modal-slider-container">
                        ${imagesHtml}
                        <button class="slider-btn prev">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="15 18 9 12 15 6"></polyline></svg>
                        </button>
                        <button class="slider-btn next">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
                        </button>
                        <div class="slider-dots">
                            ${dotsHtml}
                        </div>
                    </div>
                    <div class="modal-details" style="padding: 2rem 3rem;">
                        <h2 class="modal-title" style="font-size: 1.1rem; text-transform:uppercase; font-family:var(--font-body); font-weight:600; margin-bottom:10px;">${product.name}</h2>
                        <p class="product-price mb-3" style="font-size: 1.1rem; color: #555;">Rs. ${product.price.toLocaleString()}</p>
                        
                        <p style="font-size: 0.75rem; color:var(--color-text-light); margin-bottom: 25px;">Shipping calculated at checkout.</p>
                        
                        <p class="modal-desc" style="font-size: 0.85rem; line-height:1.6;">${product.description}</p>
                        
                        <div style="display:flex; gap:10px; margin-bottom:20px; align-items:center;">
                            <div class="qty-controls" style="display:flex; border:1px solid var(--color-border); border-radius:25px; height:45px; width:100px;">
                                <button class="qty-btn m-qty-minus" style="width:30px; font-size:1.2rem;">-</button>
                                <input type="text" class="qty-input m-qty-val" value="1" readonly style="width:40px; text-align:center; border:none; background:transparent;">
                                <button class="qty-btn m-qty-plus" style="width:30px; font-size:1.2rem;">+</button>
                            </div>
                            <button class="btn btn-outline" style="border-radius:25px; height:45px; flex:1; font-size:0.8rem; border-color:var(--color-border);">WHATSAPP NO...</button>
                            <button class="btn btn-outline" style="border-radius:50%; width:45px; height:45px; padding:0; border-color:var(--color-border); display:flex; align-items:center; justify-content:center;">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                            </button>
                        </div>
                        
                        <button class="btn btn-primary modal-add-cart" id="qv-add" style="border-radius:25px; height:45px; width:100%; margin-bottom: 25px;">BUY IT NOW</button>
                        
                        <div style="font-size: 0.8rem; color:var(--color-text-light); line-height:2;">
                            <p><strong style="color:var(--color-primary); font-weight:600;">Vendor:</strong> Eager Style</p>
                            <p><strong style="color:var(--color-primary); font-weight:600;">Availability:</strong> In Stock</p>
                            <p><strong style="color:var(--color-primary); font-weight:600;">Categories:</strong> ${product.category}</p>
                        </div>
                        
                        <a href="product.html?id=${product.id}" style="margin-top:20px; display:inline-block; font-size:0.85rem; font-weight:600; text-decoration:underline;">View full details →</a>
                    </div>
                </div>
            </div>
        `;

        overlay.innerHTML = modalHtml;

        // Slider Logic
        const sliderImgs = overlay.querySelectorAll('.modal-image');
        const dots = overlay.querySelectorAll('.dot');
        const prevBtn = overlay.querySelector('.prev');
        const nextBtn = overlay.querySelector('.next');
        let currIdx = 0;



        const setSlide = (idx) => {
            sliderImgs.forEach(i => i.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));
            sliderImgs[idx].classList.add('active');
            dots[idx].classList.add('active');

        };

        prevBtn.addEventListener('click', () => {
            currIdx = currIdx === 0 ? sliderImgs.length - 1 : currIdx - 1;
            setSlide(currIdx);
        });
        nextBtn.addEventListener('click', () => {
            currIdx = currIdx === sliderImgs.length - 1 ? 0 : currIdx + 1;
            setSlide(currIdx);
        });
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currIdx = index;
                setSlide(currIdx);
            });
        });

        // Add to cart logic
        let qty = 1;
        const qtyVal = overlay.querySelector('.m-qty-val');
        overlay.querySelector('.m-qty-minus').addEventListener('click', () => {
            if(qty > 1) { qty--; qtyVal.value = qty; }
        });
        overlay.querySelector('.m-qty-plus').addEventListener('click', () => {
            qty++; qtyVal.value = qty;
        });

        const addBtn = overlay.querySelector('#qv-add');
        addBtn.addEventListener('click', () => {
            if (window.Cart) {
                // Defaulting to first size for quick view buy it now
                window.Cart.addItem(product, product.sizes[0], qty);
                closeQuickView();
            }
        });

        // Trigger reflow
        void overlay.offsetWidth;
        overlay.classList.add('active');
    };

    const closeQuickView = () => {
        const overlay = document.querySelector('.modal-overlay');
        if (overlay) {
            overlay.classList.remove('active');
            setTimeout(() => { if(overlay) overlay.remove(); }, 400); // transition duration
        }
    };

    // Login / Signup Modal
    const showAuthModal = (mode = 'login') => {
        let overlay = document.querySelector('.auth-modal-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'auth-modal-overlay';
            document.body.appendChild(overlay);

            // Close when clicking outside content
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) closeAuthModal();
            });
        }

        const modalHtml = `
            <div class="auth-modal-content">
                <span class="auth-close" onclick="App.closeAuthModal()">&times;</span>
                <div class="auth-tabs">
                    <div class="auth-tab ${mode === 'login' ? 'active' : ''}" onclick="App.switchAuthMode('login')">Login</div>
                    <div class="auth-tab ${mode === 'signup' ? 'active' : ''}" onclick="App.switchAuthMode('signup')">Sign Up</div>
                </div>

                <!-- Login Form -->
                <form class="auth-form ${mode === 'login' ? 'active' : ''}" id="login-form" onsubmit="App.handleAuth(event, 'login')">
                    <div class="auth-input-group">
                        <label class="auth-label">Email Address</label>
                        <input type="email" class="auth-input" placeholder="you@example.com" required>
                    </div>
                    <div class="auth-input-group">
                        <label class="auth-label">Password</label>
                        <input type="password" class="auth-input" placeholder="••••••••" required>
                    </div>
                    <div style="text-align: right; margin-bottom: 20px;">
                        <a href="#" style="font-size: 0.8rem; color: var(--color-text-light);">Forgot Password?</a>
                    </div>
                    <button type="submit" class="btn btn-primary auth-btn">Login</button>
                </form>

                <!-- Signup Form -->
                <form class="auth-form ${mode === 'signup' ? 'active' : ''}" id="signup-form" onsubmit="App.handleAuth(event, 'signup')">
                    <div class="auth-input-group">
                        <label class="auth-label">Full Name</label>
                        <input type="text" class="auth-input" placeholder="Your Name" required>
                    </div>
                    <div class="auth-input-group">
                        <label class="auth-label">Email Address</label>
                        <input type="email" class="auth-input" placeholder="you@example.com" required>
                    </div>
                    <div class="auth-input-group">
                        <label class="auth-label">Password</label>
                        <input type="password" class="auth-input" placeholder="••••••••" required>
                    </div>
                    <button type="submit" class="btn btn-primary auth-btn">Create Account</button>
                </form>

                <div class="social-login">
                    <p>Or continue with</p>
                    <div class="social-btns">
                        <button class="social-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-1.92 5.36-7.84 5.36-5.12 0-9.28-4.24-9.28-9.52s4.16-9.52 9.28-9.52c2.92 0 4.88 1.24 6 2.32l2.6-2.6C18.88 1.24 15.8 0 12.48 0 5.56 0 0 5.56 0 12.48s5.56 12.48 12.48 12.48c7.24 0 12.04-5.12 12.04-12.24 0-.84-.08-1.48-.24-2.24h-11.8z"/></svg>
                            Google
                        </button>
                        <button class="social-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                            Facebook
                        </button>
                    </div>
                </div>
            </div>
        `;

        overlay.innerHTML = modalHtml;
        document.body.style.overflow = 'hidden';
        
        // Trigger reflow
        void overlay.offsetWidth;
        overlay.classList.add('active');
    };

    const closeAuthModal = () => {
        const overlay = document.querySelector('.auth-modal-overlay');
        if (overlay) {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
            setTimeout(() => { if(overlay) overlay.remove(); }, 400);
        }
    };

    const switchAuthMode = (mode) => {
        const tabs = document.querySelectorAll('.auth-tab');
        const forms = document.querySelectorAll('.auth-form');
        
        tabs.forEach(t => t.classList.remove('active'));
        forms.forEach(f => f.classList.remove('active'));

        if(mode === 'login') {
            tabs[0].classList.add('active');
            forms[0].classList.add('active');
        } else {
            tabs[1].classList.add('active');
            forms[1].classList.add('active');
        }
    };

    const handleAuth = (e, type) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        const originalText = btn.innerText;
        
        btn.disabled = true;
        btn.innerHTML = `<span class="spinner" style="width:16px; height:16px; border-width:2px; display:inline-block; vertical-align:middle; border-top-color:white;"></span> Processing...`;

        setTimeout(() => {
            showToast(type === 'login' ? 'Logged in successfully!' : 'Account created successfully!');
            closeAuthModal();
            btn.disabled = false;
            btn.innerText = originalText;
        }, 1500);
    };

    const toggleWishlist = (btn, productId) => {
        let wishlist = JSON.parse(localStorage.getItem('eagerstyle_wishlist') || '[]');
        const index = wishlist.indexOf(productId);
        
        if (index > -1) {
            wishlist.splice(index, 1);
            btn.classList.remove('active');
            showToast('Removed from Wishlist');
        } else {
            wishlist.push(productId);
            btn.classList.add('active');
            showToast('Added to Wishlist');
        }
        
        localStorage.setItem('eagerstyle_wishlist', JSON.stringify(wishlist));
    };

    const isInWishlist = (productId) => {
        const wishlist = JSON.parse(localStorage.getItem('eagerstyle_wishlist') || '[]');
        return wishlist.includes(productId);
    };

    // Hover Zoom Magnifier (Pro Version with Fixed Positioning)
    const initZoom = (targetImg, targetZoom) => {
        let img = (typeof targetImg === 'string') ? document.querySelector(targetImg) : targetImg;
        let zoom = (typeof targetZoom === 'string') ? document.querySelector(targetZoom) : targetZoom;
        
        if(!img || !zoom) return;

        // Ensure there is a lens
        let lens = img.parentElement.querySelector('.zoom-lens');
        if(!lens) {
            lens = document.createElement('div');
            lens.className = 'zoom-lens';
            img.parentElement.appendChild(lens);
        }

        let isLocked = false;

        const updateZoom = (e) => {
            if (window.innerWidth < 992) return;
            
            const rect = img.getBoundingClientRect();
            const parentRect = img.parentElement.getBoundingClientRect();
            
            // Calculate lens size based on magnification (2.3x)
            const lensW = rect.width / 2.3;
            const lensH = rect.height / 2.3;
            
            lens.style.width = lensW + 'px';
            lens.style.height = lensH + 'px';

            // Calculate mouse position relative to PARENT (important for lens placement)
            let x = e.clientX - parentRect.left - (lensW / 2);
            let y = e.clientY - parentRect.top - (lensH / 2);

            // Bounds relative to the image within the parent
            // Since img might be offset in parent, we find img's top-left rel to parent
            const imgRelX = rect.left - parentRect.left;
            const imgRelY = rect.top - parentRect.top;

            if(x > imgRelX + rect.width - lensW) x = imgRelX + rect.width - lensW;
            if(x < imgRelX) x = imgRelX;
            if(y > imgRelY + rect.height - lensH) y = imgRelY + rect.height - lensH;
            if(y < imgRelY) y = imgRelY;

            lens.style.left = x + 'px';
            lens.style.top = y + 'px';

            // Position the fixed zoom window next to the image in viewport
            zoom.style.top = rect.top + 'px';
            zoom.style.left = (rect.right + 20) + 'px'; // 20px offset to the right
            zoom.style.height = rect.height + 'px'; // Match image height

            // For zoom background, we still need ratio relative to the image
            const ratioX = (x - imgRelX) / (rect.width - lensW);
            const ratioY = (y - imgRelY) / (rect.height - lensH);

            zoom.style.backgroundImage = `url("${img.src}")`;
            zoom.style.backgroundPosition = `${ratioX * 100}% ${ratioY * 100}%`;
            zoom.style.backgroundSize = `${rect.width * 2.3}px ${rect.height * 2.3}px`;
            
            zoom.classList.add('active');
            lens.classList.add('active');
        };

        const mouseMoveHandler = (e) => {
            if (isLocked) return;
            updateZoom(e);
        };

        const mouseLeaveHandler = () => {
            if(!isLocked) {
                zoom.classList.remove('active');
                lens.classList.remove('active');
            }
        };

        const clickHandler = (e) => {
            if (window.innerWidth < 992) return;
            isLocked = !isLocked;
            zoom.classList.toggle('locked', isLocked);
            
            if(isLocked) {
                showToast('Zoom Locked - Click to unlock');
            } else {
                updateZoom(e);
            }
        };

        // Re-attach listeners
        img.removeEventListener('mousemove', img._mouseMoveHandler);
        img.removeEventListener('mouseleave', img._mouseLeaveHandler);
        img.removeEventListener('click', img._clickHandler);

        img._mouseMoveHandler = mouseMoveHandler;
        img._mouseLeaveHandler = mouseLeaveHandler;
        img._clickHandler = clickHandler;

        img.addEventListener('mousemove', mouseMoveHandler);
        img.addEventListener('mouseleave', mouseLeaveHandler);
        img.addEventListener('click', clickHandler);
        
        lens.style.pointerEvents = 'none'; 

        if(!img.parentElement.querySelector('.zoom-instr')) {
            const instr = document.createElement('div');
            instr.className = 'zoom-instr';
            instr.innerText = 'Hover to Zoom | Click to Lock';
            img.parentElement.appendChild(instr);
        }
    };

    document.addEventListener('DOMContentLoaded', init);

    return {
        showToast,
        showQuickView,
        closeQuickView,
        showAuthModal,
        closeAuthModal,
        switchAuthMode,
        handleAuth,
        toggleWishlist,
        isInWishlist,
        initZoom
    };

})();

window.App = App;


