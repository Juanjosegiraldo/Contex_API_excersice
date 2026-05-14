"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // AbortController to clean up request if component unmounts
    const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal: controller.signal
        });
        
        if (!response.ok) {
          throw new Error('Error al cargar usuarios');
        }
        
        const data = await response.json();
        setUsers(data);
        setError(null);
      } catch (err) {
        // Ignore abort errors
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();

    // Cleanup function
    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div className="exercise-wrapper glass">
      <Link href="/" className="back-link">← Back to Dashboard</Link>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>5. User List (API)</h2>

      {isLoading && <p style={{ textAlign: 'center', margin: '2rem 0' }}>Cargando usuarios...</p>}
      
      {error && <p style={{ color: 'var(--danger)', textAlign: 'center', margin: '2rem 0' }}>Error: {error}</p>}

      {!isLoading && !error && (
        <ul className="item-list">
          {users.map(user => (
            <li key={user.id} className="item-row glass" style={{ marginBottom: '0.5rem', flexDirection: 'column', alignItems: 'flex-start' }}>
              <h4 style={{ color: 'var(--primary)', marginBottom: '0.25rem' }}>{user.name}</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Email: {user.email}</p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Ciudad: {user.address.city}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
