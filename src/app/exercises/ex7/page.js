"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';

const initialCart = [
  { id: 1, name: "Teclado Mecánico", price: 120, quantity: 1 },
  { id: 2, name: "Ratón Inalámbrico", price: 45, quantity: 2 },
  { id: 3, name: "Monitor 24 pulgadas", price: 200, quantity: 1 }
];

export default function ShoppingCart() {
  const [cart, setCart] = useState(initialCart);

  // Increase quantity of a product
  const handleIncrease = (id) => {
    setCart(prevCart => 
      prevCart.map(item => 
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrease quantity of a product (minimum 1)
  const handleDecrease = (id) => {
    setCart(prevCart => 
      prevCart.map(item => 
        item.id === id && item.quantity > 1 
          ? { ...item, quantity: item.quantity - 1 } 
          : item
      )
    );
  };

  // Remove a product from the cart
  const handleRemove = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  // Derived state: Total amount and Total quantity
  // We use useMemo to avoid recalculating unnecessarily if other state changes
  const { totalAmount, totalItems } = useMemo(() => {
    return cart.reduce((acc, item) => {
      acc.totalAmount += item.price * item.quantity;
      acc.totalItems += item.quantity;
      return acc;
    }, { totalAmount: 0, totalItems: 0 });
  }, [cart]);

  return (
    <div className="exercise-wrapper glass">
      <Link href="/" className="back-link">← Back to Dashboard</Link>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>7. Shopping Cart</h2>

      <div style={{ marginBottom: '2rem' }}>
        {cart.length > 0 ? (
          <ul className="item-list">
            {cart.map(item => (
              <li key={item.id} className="item-row glass" style={{ marginBottom: '0.5rem' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ color: 'var(--primary)' }}>{item.name}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Precio unitario: ${item.price}
                  </p>
                  <p style={{ fontWeight: 'bold' }}>
                    Subtotal: ${item.price * item.quantity}
                  </p>
                </div>

                <div className="flex-gap">
                  <button 
                    className="btn" 
                    onClick={() => handleDecrease(item.id)}
                    disabled={item.quantity <= 1}
                    style={{ padding: '0.25rem 0.5rem' }}
                  >-</button>
                  <span style={{ fontWeight: 'bold', width: '20px', textAlign: 'center' }}>
                    {item.quantity}
                  </span>
                  <button 
                    className="btn" 
                    onClick={() => handleIncrease(item.id)}
                    style={{ padding: '0.25rem 0.5rem' }}
                  >+</button>
                  
                  <button 
                    className="btn danger" 
                    onClick={() => handleRemove(item.id)}
                    style={{ padding: '0.25rem 0.75rem', marginLeft: '1rem' }}
                  >Eliminar</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>El carrito está vacío.</p>
        )}
      </div>

      {cart.length > 0 && (
        <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
          <h3>Resumen del Pedido</h3>
          <p style={{ marginTop: '0.5rem' }}>Total de productos: <strong>{totalItems}</strong></p>
          <p style={{ marginTop: '0.5rem', fontSize: '1.25rem' }}>Total General: <strong style={{ color: 'var(--primary)' }}>${totalAmount}</strong></p>
        </div>
      )}
    </div>
  );
}
