// src/lib/Cart.js

export default class CartClass {
  constructor() {
    // Cargar del localStorage si existe
    const saved = JSON.parse(localStorage.getItem('perlys-cart') || '{}');
    this.items = saved.items || [];
    this.listeners = [];
  }

  // Notificar cambios a botones y drawer
  notify() {
    const data = { items: this.items };
    this.listeners.forEach(fn => fn(data));
    localStorage.setItem('perlys-cart', JSON.stringify(data));
  }

  // Suscribirse a cambios
  onChange(callback) {
    this.listeners.push(callback);
    callback({ items: this.items });
    return () => {
      this.listeners = this.listeners.filter(fn => fn !== callback);
    };
  }

  // Agregar producto
  add(item) {
    const existing = this.items.find(i => i.id === item.id);
    if (existing) {
      existing.qty += item.qty || 1;
    } else {
      this.items.push({ ...item, qty: item.qty || 1 });
    }
    this.notify();
  }

  // Actualizar cantidad
  updateQty(id, qty) {
    const item = this.items.find(i => i.id === id);
    if (!item) return;
    item.qty = qty;
    if (item.qty <= 0) {
      this.remove(id);
      return;
    }
    this.notify();
  }

  // Eliminar producto
  remove(id) {
    this.items = this.items.filter(i => i.id !== id);
    this.notify();
  }

  // Total de items
  totalItems() {
    return this.items.reduce((s, i) => s + i.qty, 0);
  }

  // Total en soles
  totalPrice() {
    return this.items.reduce((s, i) => s + i.qty * parseFloat(i.price || 0), 0);
  }
}
