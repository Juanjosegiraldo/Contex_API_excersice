"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';

const initialProducts = [
  { id: 1, name: "Laptop HP", category: "Tecnología", price: 1500, stock: 5 },
  { id: 2, name: "Zapatos Nike", category: "Ropa", price: 120, stock: 0 },
  { id: 3, name: "Silla de Oficina", category: "Hogar", price: 250, stock: 12 },
  { id: 4, name: "Monitor Dell", category: "Tecnología", price: 300, stock: 8 },
  { id: 5, name: "Camiseta Básica", category: "Ropa", price: 20, stock: 50 },
  { id: 6, name: "Escritorio L", category: "Hogar", price: 180, stock: 0 }
];

export default function ProductFilter() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('Todas');
  const [sortOrder, setSortOrder] = useState('none'); // none, asc, desc
  const [inStockOnly, setInStockOnly] = useState(false);

  // useMemo computes the filtered and sorted list only when dependencies change
  const filteredProducts = useMemo(() => {
    let result = initialProducts;

    // 1. Filter by search term
    if (searchTerm) {
      result = result.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    // 2. Filter by category
    if (category !== 'Todas') {
      result = result.filter(p => p.category === category);
    }

    // 3. Filter by stock
    if (inStockOnly) {
      result = result.filter(p => p.stock > 0);
    }

    // 4. Sort by price
    if (sortOrder === 'asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [searchTerm, category, sortOrder, inStockOnly]);

  const uniqueCategories = ['Todas', ...new Set(initialProducts.map(p => p.category))];

  return (
    <div className="exercise-wrapper glass">
      <Link href="/" className="back-link">← Back to Dashboard</Link>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>8. Product Filter</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
        <input 
          type="text" 
          className="input" 
          placeholder="Buscar por nombre..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <select 
            className="input" 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
          >
            {uniqueCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select 
            className="input" 
            value={sortOrder} 
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Sin ordenar</option>
            <option value="asc">Precio: Menor a Mayor</option>
            <option value="desc">Precio: Mayor a Menor</option>
          </select>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              style={{ transform: 'scale(1.2)' }}
            />
            Solo con stock disponible
          </label>
        </div>
      </div>

      <p style={{ marginBottom: '1rem', fontWeight: 'bold' }}>
        Productos encontrados: <span style={{ color: 'var(--primary)' }}>{filteredProducts.length}</span>
      </p>

      {filteredProducts.length > 0 ? (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                <th style={{ padding: '1rem' }}>Nombre</th>
                <th style={{ padding: '1rem' }}>Categoría</th>
                <th style={{ padding: '1rem' }}>Precio</th>
                <th style={{ padding: '1rem' }}>Stock</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem' }}>{p.name}</td>
                  <td style={{ padding: '1rem' }}><span className="tag" style={{ margin: 0 }}>{p.category}</span></td>
                  <td style={{ padding: '1rem' }}>${p.price}</td>
                  <td style={{ padding: '1rem', color: p.stock > 0 ? 'var(--primary)' : 'var(--danger)' }}>
                    {p.stock > 0 ? p.stock : 'Agotado'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>
          No hay productos que coincidan con los filtros aplicados.
        </p>
      )}
    </div>
  );
}
