"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  
  // We use useRef to keep track of the interval ID without causing re-renders
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    } else {
      // Clean up the interval if not active
      clearInterval(intervalRef.current);
    }

    // Cleanup function when component unmounts or dependencies change
    return () => clearInterval(intervalRef.current);
  }, [isActive]);

  const handleStart = () => setIsActive(true);
  const handlePause = () => setIsActive(false);
  const handleReset = () => {
    setIsActive(false);
    setSeconds(0);
  };

  return (
    <div className="exercise-wrapper glass">
      <Link href="/" className="back-link">← Back to Dashboard</Link>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>6. Timer</h2>

      <div style={{ textAlign: 'center', margin: '2rem 0' }}>
        <h3 style={{ fontSize: '4rem', margin: '1rem 0' }}>{seconds}s</h3>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn" onClick={handleStart} disabled={isActive}>Iniciar</button>
          <button className="btn" onClick={handlePause} disabled={!isActive}>Pausar</button>
          <button className="btn danger" onClick={handleReset} disabled={seconds === 0 && !isActive}>Reiniciar</button>
        </div>
      </div>
    </div>
  );
}
