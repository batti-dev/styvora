document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.getElementById('wishlist-grid');
    
    // Load wishlist from localStorage
    const wishlist = JSON.parse(localStorage.getItem('eagerstyle_wishlist') || '[]');
    
    if (wishlist.length === 0) {
        grid.innerHTML = `
            <div class="empty-wishlist" style="grid-column: 1/-1;">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" class="mb-3" style="color:var(--color-text-light);">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                <h2 style="font-family: var(--font-heading); margin-bottom:20px;">Your wishlist is empty</h2>
                <a href="shop.html" class="btn btn-primary">Start Adding Favorites</a>
            </div>
        `;
        return;
    }

    try {
        const allProducts = await fetchProducts();
        const wishlistedProducts = allProducts.filter(p => wishlist.includes(p.id));
        
        grid.innerHTML = '';
        
        wishlistedProducts.forEach(product => {
            grid.innerHTML += `
                <div class="product-card fade-in-up">
                    <a href="product.html?id=${product.id}" style="display:block;">
                        <div class="product-image-wrapper">
                            <img src="${product.images[0]}" alt="${product.name}" class="product-image main-img">
                            <button class="wishlist-btn active" onclick="event.preventDefault(); removeFromWishlist(this, '${product.id}')">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                            </button>
                        </div>
                    </a>
                    <div class="product-actions">
                        <button class="pill-btn" onclick="App.showQuickView('${product.id}')">
                            <span class="btn-text">Quick View</span>
                            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                        </button>
                        <button class="pill-btn" onclick="event.preventDefault(); if(window.Cart) { window.Cart.addItem({id:'${product.id}', name:'${product.name}', price:${product.price}, images:['${product.images[0]}']}, '${product.sizes[0]}', 1); window.App.showToast('Item added to cart'); }">
                            <span class="btn-text">Add To Cart</span>
                            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                        </button>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title" style="margin-top:15px;"><a href="product.html?id=${product.id}">${product.name}</a></h3>
                        <p class="product-price">Rs. ${product.price.toLocaleString()}</p>
                    </div>
                </div>
            `;
        });
        
        // Re-trigger observer for fade-in animations
        setTimeout(() => {
            document.querySelectorAll('.fade-in-up').forEach(el => el.classList.add('is-visible'));
        }, 50);

    } catch (e) {
        console.error(e);
        grid.innerHTML = '<p style="grid-column:1/-1; text-align:center;">Failed to load wishlist.</p>';
    }
});

window.removeFromWishlist = function(btn, id) {
    App.toggleWishlist(btn, id);
    // Remove the card from the UI
    const card = btn.closest('.product-card');
    card.style.opacity = '0';
    card.style.transform = 'translateY(10px)';
    setTimeout(() => {
        card.remove();
        // Check if wishlist is now empty
        const grid = document.getElementById('wishlist-grid');
        if (grid.children.length === 0) {
            location.reload(); // Simplest way to show the empty state
        }
    }, 400);
};
