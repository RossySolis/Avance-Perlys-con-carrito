import React, { useEffect, useState } from 'react';

export default function CartButton() {
  const [cart, setCart] = useState(null);
  const [count, setCount] = useState(0);

  // Esperar a que el carrito global esté listo
  useEffect(() => {
    function checkCart() {
      if (window.__PERLYS_CART) {
        setCart(window.__PERLYS_CART);

        // Inicializar contador
        setCount(window.__PERLYS_CART.totalItems());

        return true;
      }
      return false;
    }

    // Revisar cada 50ms hasta que el carrito exista
    const interval = setInterval(() => {
      if (checkCart()) clearInterval(interval);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Subscribirse a cambios del carrito
  useEffect(() => {
    if (!cart) return;

    const unsub = cart.onChange((data) => {
      const total = data.items.reduce((sum, i) => sum + i.qty, 0);
      setCount(total);
    });

    return unsub;
  }, [cart]);

  return (
    <button
      onClick={() =>
        window.dispatchEvent(new CustomEvent('perlys:cart:toggle'))
      }
    >
      🛒 <span>{count}</span>
    </button>
  );
}
