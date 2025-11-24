import React, { useEffect, useState } from "react";

export default function Carrito() {
  const [cart, setCart] = useState(null);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (!window.__PERLYS_CART) return;

    const cartInstance = window.__PERLYS_CART;
    setCart(cartInstance);
    setItems(cartInstance.items);
    setTotal(cartInstance.totalPrice());

    const unsub = cartInstance.onChange((data) => {
      setItems(data.items);
      setTotal(cartInstance.totalPrice());
    });

    return unsub;
  }, []);

  const incr = async (item) => {
    if (!cart) return;
    await cart.updateQty(item.id, item.size, item.color, item.qty + 1);
  };

  const decr = async (item) => {
    if (!cart) return;
    await cart.updateQty(item.id, item.size, item.color, item.qty - 1);
  };

  const remove = (item) => {
    if (!cart) return;
    cart.remove(item.id, item.size, item.color);
  };

  if (!cart || items.length === 0) {
    return <p>Tu carrito está vacío.</p>;
  }

  return (
    <div className="page-cart">
      <h2>Detalle de tu carrito</h2>
      {items.map((i) => (
        <div key={`${i.id}-${i.size}-${i.color}`} className="cart-item">
          <img src={i.image} alt={i.title} width="80" />
          <div>
            <b>{i.title}</b> <br />
            {i.size ?? ""} {i.color ?? ""}
          </div>
          <div>
            Cantidad:
            <button onClick={() => decr(i)}>-</button>
            <span>{i.qty}</span>
            <button onClick={() => incr(i)}>+</button>
          </div>
          <div>Precio unitario: S/ {parseFloat(i.price).toFixed(2)}</div>
          <div>Subtotal: S/ {(i.qty * i.price).toFixed(2)}</div>
          <button onClick={() => remove(i)}>Eliminar</button>
          <hr />
        </div>
      ))}
      <h3>Total: S/ {total.toFixed(2)}</h3>
      <button
        className="btn btn-success w-100 mt-3"
        onClick={() => (location.href = "/checkout")}
      >
        Confirmar compra
      </button>
    </div>
  );
}
