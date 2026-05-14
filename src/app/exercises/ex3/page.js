"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Initial data outside component so it doesn't recreate on each render
const initialUsers = [
  { id: 1, name: "Ana", role: "Frontend" },
  { id: 2, name: "Carlos", role: "Backend" },
  { id: 3, name: "Maria", role: "Fullstack" },
  { id: 4, name: "Pedro", role: "Frontend" }
];

export default function UserSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsers, setFilteredUsers] = useState(initialUsers);

  // Update filtered list whenever searchTerm changes
  useEffect(() => {
    const term = searchTerm.toLowerCase();
    
    const results = initialUsers.filter(user => 
      user.name.toLowerCase().includes(term) || 
      user.role.toLowerCase().includes(term)
    );
    
    setFilteredUsers(results);
  }, [searchTerm]);

  // Update document title with the amount of users found
  useEffect(() => {
    // Check if we are in the browser
    if (typeof document !== 'undefined') {
      document.title = `${filteredUsers.length} usuarios encontrados`;
    }
  }, [filteredUsers]);

  return (
    <div className="exercise-wrapper glass">
      <Link href="/" className="back-link">← Back to Dashboard</Link>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>3. User Search</h2>

      <div className="input-group">
        <input 
          type="text" 
          className="input"
          placeholder="Buscar por nombre o rol..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div style={{ marginTop: '2rem' }}>
        {filteredUsers.length > 0 ? (
          <ul className="item-list">
            {filteredUsers.map(user => (
              <li key={user.id} className="item-row glass" style={{ marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 'bold' }}>{user.name}</span>
                <span className="tag" style={{ margin: 0 }}>{user.role}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            No se encontraron usuarios con la búsqueda "{searchTerm}"
          </p>
        )}
      </div>
    </div>
  );
}
