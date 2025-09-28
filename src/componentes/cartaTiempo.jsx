import React from 'react';
import { Link } from 'react-router-dom';

export default function CartaTiempo({ data, onToggleFav, isFav }) {
  if (!data) return null;
  const { name, sys: { country }, main: { temp }, weather } = data;
  const desc = weather[0]?.description;
  const icon = weather[0]?.icon;
  return (
    <div className="weather-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ margin: 0 }}>{name}, {country}</h3>
          <p style={{ margin: 0, fontSize: 12 }}>{desc}</p>
        </div>
        {icon && <img alt={desc} src={`https://openweathermap.org/img/wn/${icon}@2x.png`} />}
      </div>
      <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 24 }}>{Math.round(temp)}°C</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => onToggleFav?.(name)}>{isFav ? '★' : '☆'}</button>
          <Link to={`/city/${encodeURIComponent(name)}`}><button>Detalle</button></Link>
        </div>
      </div>
    </div>
  );
}
