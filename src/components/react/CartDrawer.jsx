import React, { useEffect, useState } from "react";
import { supabase } from '../../lib/supabase.js';
import '../../styles/global.css'; // importa tu CSS del carrito

export default function CartDrawer() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (!window.__PERLYS_CART) return;
    const cart = window.__PERLYS_CART;

    const toggle = () => setOpen(o => !o);
    window.addEventListener("perlys:cart:toggle", toggle);

    const unsub = cart.onChange(data => {
      setItems(data.items);
      setTotal(cart.totalPrice());
    });

    setItems(cart.items);
    setTotal(cart.totalPrice());

    return () => {
      window.removeEventListener("perlys:cart:toggle", toggle);
      unsub();
    };
  }, []);

  const incr = (item) => window.__PERLYS_CART.updateQty(item.id, item.size, item.color, item.qty + 1);
  const decr = (item) => window.__PERLYS_CART.updateQty(item.id, item.size, item.color, item.qty - 1);
  const remove = (item) => window.__PERLYS_CART.remove(item.id, item.size, item.color);

  return (
    <aside className={`cart-drawer ${open ? 'open' : ''}`}>
      <button onClick={() => setOpen(false)}>Cerrar</button>
      {items.length === 0 ? <p>Carrito vacío</p> : items.map(i => (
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
      ))}
      <div>Total: S/ {total.toFixed(2)}</div>
      <button onClick={() => setOpen(false)}>Cerrar</button>
      <button onClick={() => location.href = '/carrito'}>Pagar</button>
    </aside>
  );
}
