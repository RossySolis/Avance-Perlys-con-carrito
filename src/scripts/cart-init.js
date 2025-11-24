import Cart from '../lib/Cart.js';

const cartInstance = new Cart();

// Hace el carrito accesible globalmente en el navegador
window.__PERLYS_CART = cartInstance;

// Evento para avisar que el carrito está listo
window.dispatchEvent(
  new CustomEvent('perlys:cart:ready', { detail: { cart: cartInstance } })
);
