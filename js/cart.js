const Cart = (function() {
    let cartItems = [];

    // Load from localStorage
    const loadCart = () => {
        const stored = localStorage.getItem('eagerstyle_cart');
        if (stored) {
            try {
                cartItems = JSON.parse(stored);
            } catch (e) {
                cartItems = [];
            }
        }
    };

    // Save to localStorage
    const saveCart = () => {
        localStorage.setItem('eagerstyle_cart', JSON.stringify(cartItems));
        updateBadge();
    };

    // Add Item
    const addItem = (product, size, quantity = 1) => {
        const existingIndex = cartItems.findIndex(item => item.id === product.id && item.size === size);
        
        if (existingIndex > -1) {
            cartItems[existingIndex].quantity += quantity;
        } else {
            cartItems.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                size: size,
                quantity: quantity
            });
        }
        saveCart();
        
        // Show Global Toast if App logic exists
        if (window.App && typeof window.App.showToast === 'function') {
            window.App.showToast(`${product.name} Added to Cart`);
        }
    };

    // Remove Item
    const removeItem = (id, size) => {
        cartItems = cartItems.filter(item => !(item.id === id && item.size === size));
        saveCart();
    };

    // Update Quantity
    const updateQuantity = (id, size, change) => {
        const item = cartItems.find(i => i.id === id && i.size === size);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                removeItem(id, size);
            } else {
                saveCart();
            }
        }
    };

    // Get Cart Subtotal
    const getSubtotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    // Get All Items
    const getItems = () => [...cartItems];

    // Clear Cart
    const clearCart = () => {
        cartItems = [];
        saveCart();
    };

    // Update UI Badge
    const updateBadge = () => {
        const badges = document.querySelectorAll('.cart-badge');
        const count = cartItems.reduce((acc, item) => acc + item.quantity, 0);
        
        badges.forEach(badge => {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        });
    };

    // Initialize
    loadCart();
    
    // Auto-update badge on script load in case DOMLoaded happens later
    document.addEventListener('DOMContentLoaded', updateBadge);

    return {
        addItem,
        removeItem,
        updateQuantity,
        getSubtotal,
        getItems,
        clearCart,
        updateBadge
    };
})();

window.Cart = Cart;
