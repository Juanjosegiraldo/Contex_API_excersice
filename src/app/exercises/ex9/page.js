"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function FocusInput() {
  const [text, setText] = useState('');
  
  // Create a reference to the input element
  const inputRef = useRef(null);

  // Auto focus the input when the component mounts
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleFocusClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="exercise-wrapper glass">
      <Link href="/" className="back-link">← Back to Dashboard</Link>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>9. Focus Input</h2>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <input 
          ref={inputRef}
          type="text" 
          className="input" 
          style={{ flexGrow: 1 }}
          placeholder="Escribe algo aquí..." 
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn" onClick={handleFocusClick}>
          Enfocar buscador
        </button>
      </div>

      <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.1)', borderRadius: '8px', minHeight: '100px' }}>
        <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Texto escrito:</h4>
        <p style={{ fontSize: '1.25rem' }}>{text || <span style={{ opacity: 0.5 }}>Nada aún...</span>}</p>
      </div>
    </div>
  );
}
