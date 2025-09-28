import React, { useEffect, useState } from 'react';
import BarraBusqueda from '../componentes/BarraBusqueda';
import CartaTiempo from '../componentes/cartaTiempo';
import { getWeatherByCity } from '../services/apiClima';

const storage_key = 'app_clima_favorito';

export default function Home() {
  const [cities, setCities] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    const raw = localStorage.getItem(storage_key);
    return raw ? JSON.parse(raw) : [];
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (favorites.length) fetchMultiple(favorites);
  }, []);

  const fetchMultiple = async (names) => {
    setLoading(true);
    setError(null);
    try {
      const promises = names.map(getWeatherByCity);
      const results = await Promise.allSettled(promises);
      const ok = results.filter(r => r.status === 'fulfilled').map(r => r.value);
      setCities(ok);
    } catch (e) {
      setError('Error al cargar');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherByCity(cityName);
      setCities(prev => prev.some(c => c.id === data.id) ? prev : [data, ...prev]);
    } catch {
      setError('Ciudad no encontrada');
    } finally {
      setLoading(false);
    }
  };

  const toggleFav = (cityName) => {
    setFavorites(prev => {
      const exists = prev.includes(cityName);
      const next = exists ? prev.filter(p => p !== cityName) : [cityName, ...prev];
      localStorage.setItem(storage_key, JSON.stringify(next));
      return next;
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <BarraBusqueda onSearch={handleSearch} />
      <div style={{ marginBottom: 12 }}><strong>Favoritas:</strong> {favorites.join(', ')}</div>
      {loading && <div>Cargando...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <div className="cards-grid">
        {cities.map(c => (
          <CartaTiempo key={c.id} data={c} onToggleFav={toggleFav} isFav={favorites.includes(c.name)} />
        ))}
      </div>
    </div>
  );
}
