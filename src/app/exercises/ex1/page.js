"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function SmartCounter() {
  // Initialize state at 0
  const [count, setCount] = useState(0);

  // Handlers for the buttons
  const handleIncrement = () => {
    setCount(prev => prev + 1);
  };

  const handleDecrement = () => {
    // Prevent negative numbers
    if (count > 0) {
      setCount(prev => prev - 1);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="exercise-wrapper glass">
      <Link href="/" className="back-link">← Back to Dashboard</Link>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>1. Smart Counter</h2>
      
      <div style={{ textAlign: 'center', margin: '2rem 0' }}>
        <h3 style={{ fontSize: '4rem', margin: '1rem 0' }}>{count}</h3>
        
        {/* Warning message if count >= 10 */}
        {count >= 10 && (
          <p style={{ color: 'var(--danger)', marginBottom: '1rem', fontWeight: 'bold' }}>
            Has llegado al límite recomendado
          </p>
        )}

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn" onClick={handleDecrement} disabled={count === 0}>Disminuir</button>
          <button className="btn" onClick={handleReset}>Reiniciar</button>
          <button className="btn" onClick={handleIncrement}>Incrementar</button>
        </div>
      </div>
    </div>
  );
}
