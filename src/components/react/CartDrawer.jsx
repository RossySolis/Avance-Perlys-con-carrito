import React, { useEffect, useState } from "react";

export default function CartDrawer() {
  const cart = window.__PERLYS_CART;

  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(cart?.items || []);

  useEffect(() => {
    if (!cart) return;

    const toggle = () => setOpen(o => !o);
    window.addEventListener("perlys:cart:toggle", toggle);

    const unsub = cart.onChange((data) => setItems(data.items));

    return () => {
      window.removeEventListener("perlys:cart:toggle", toggle);
      unsub();
    };
  }, []);

  const incr = async (item) => {
    await cart.updateQty(item.id, item.size, item.color, item.qty + 1);
  };

  const decr = async (item) => {
    await cart.updateQty(item.id, item.size, item.color, item.qty - 1);
  };

  const remove = (item) =>
    cart.remove(item.id, item.size, item.color);

  if (!open) {
  return (
    <aside className="cart-drawer hidden"></aside>
  );
}

  return (
    <aside className="cart-drawer">
      <button onClick={() => setOpen(false)}>Cerrar</button>

      {items.length === 0 ? (
        <p>Carrito vacío</p>
      ) : (
        items.map(i => (
          <div key={`${i.id}-${i.size}-${i.color}`} className="cart-item">
            <img src={i.image} alt={i.title} width="60" />
            <div>{i.title}</div>
            <div>{i.size} {i.color}</div>
            <div>S/ {parseFloat(i.price).toFixed(2)}</div>

            <div>
              <button onClick={() => decr(i)}>-</button>
              <span>{i.qty}</span>
              <button onClick={() => incr(i)}>+</button>
              <button onClick={() => remove(i)}>Eliminar</button>
            </div>
          </div>
        ))
      )}

      <div>Total: S/ {cart.totalPrice().toFixed(2)}</div>

      <button onClick={() => (location.href = '/carrito')}>
        Pagar
      </button>
    </aside>
  );
}
