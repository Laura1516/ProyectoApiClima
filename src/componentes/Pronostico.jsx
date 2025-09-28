import React from 'react';

export default function Pronostico({ item }) {
  if (!item) return null;
  const icon = item.weather[0]?.icon;
  return (
    <div className="forecast-card">
      <div style={{ fontSize: 12 }}>{item.dt_txt}</div>
      {icon && <img alt="icon" src={`https://openweathermap.org/img/wn/${icon}.png`} />}
      <div style={{ fontSize: 18 }}>{Math.round(item.main.temp)}°C</div>
    </div>
  );
}
