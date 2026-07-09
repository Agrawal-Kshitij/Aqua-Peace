// Simple in-memory cart management (using localStorage)

const CART_KEY = 'peace_aqua_cart';

export const cartService = {
  // Get all cart items
  getCart: () => {
    try {
      const cart = localStorage.getItem(CART_KEY);
      return cart ? JSON.parse(cart) : [];
    } catch (error) {
      console.error('Error getting cart:', error);
      return [];
    }
  },

  // Add item to cart
  addToCart: (product, quantity = 1) => {
    try {
      const cart = cartService.getCart();
      const existingItem = cart.find(
        (item) => item.productId === product._id && item.bottleSize === product.bottleSize
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.push({
          productId: product._id,
          productName: product.name,
          bottleSize: product.bottleSize,
          bottlesPerBox: product.bottlesPerBox,
          pricePerBox: product.wholesalePrice,
          quantity,
          subtotal: product.wholesalePrice * quantity,
        });
      }

      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      return cart;
    } catch (error) {
      console.error('Error adding to cart:', error);
      return [];
    }
  },

  // Update item quantity
  updateCartItem: (productId, bottleSize, quantity) => {
    try {
      const cart = cartService.getCart();
      const item = cart.find(
        (item) => item.productId === productId && item.bottleSize === bottleSize
      );

      if (item) {
        if (quantity <= 0) {
          return cartService.removeFromCart(productId, bottleSize);
        }
        item.quantity = quantity;
        item.subtotal = item.pricePerBox * quantity;
      }

      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      return cart;
    } catch (error) {
      console.error('Error updating cart:', error);
      return [];
    }
  },

  // Remove item from cart
  removeFromCart: (productId, bottleSize) => {
    try {
      const cart = cartService.getCart();
      const filteredCart = cart.filter(
        (item) => !(item.productId === productId && item.bottleSize === bottleSize)
      );

      localStorage.setItem(CART_KEY, JSON.stringify(filteredCart));
      return filteredCart;
    } catch (error) {
      console.error('Error removing from cart:', error);
      return [];
    }
  },

  // Clear entire cart
  clearCart: () => {
    try {
      localStorage.removeItem(CART_KEY);
      return [];
    } catch (error) {
      console.error('Error clearing cart:', error);
      return [];
    }
  },

  // Get cart total
  getCartTotal: () => {
    const cart = cartService.getCart();
    return cart.reduce((total, item) => total + item.subtotal, 0);
  },

  // Get cart item count
  getCartCount: () => {
    const cart = cartService.getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
  },

  // Calculate cart summary
  getCartSummary: () => {
    const cart = cartService.getCart();
    const totalItems = cart.reduce((count, item) => count + item.quantity, 0);
    const totalBoxes = cart.length;
    const totalAmount = cartService.getCartTotal();

    return {
      items: cart,
      totalItems,
      totalBoxes,
      totalAmount,
    };
  },
};

export default cartService;
