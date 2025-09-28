import React, { useState } from 'react';

export default function BarraBusqueda({ onSearch }) {
  const [q, setQ] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    if (q.trim()) {
      onSearch(q.trim());
      setQ('');
    }
  };
  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar ciudad"
        style={{ flex: 1, padding: '8px 12px', borderRadius: 8, border: '1px solid #ddd' }}
      />
      <button type="submit" style={{ padding: '8px 12px', borderRadius: 8 }}>
        Buscar
      </button>
    </form>
  );
}
