import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getWeatherByCity, getForecastByCity } from '../services/apiClima';
import Pronostico from '../componentes/Pronostico';

export default function CiudadDetalle() {
  const { name } = useParams();
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const w = await getWeatherByCity(name);
        const f = await getForecastByCity(name);
        setWeather(w);
        setForecast(f);
      } catch {
        setError('No se pudo cargar la ciudad');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [name]);

  if (loading) return <div>Cargando...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (!weather) return null;

  return (
    <div>
      <h2>{weather.name}, {weather.sys.country}</h2>
      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt={weather.weather[0].description} />
        <div>
          <div style={{ fontSize: 48 }}>{Math.round(weather.main.temp)}°C</div>
          <div>Humedad: {weather.main.humidity}%</div>
          <div>Viento: {weather.wind.speed} m/s</div>
          <div>Sensación: {Math.round(weather.main.feels_like)}°C</div>
        </div>
      </div>
      <h3 style={{ marginTop: 24 }}>Pronóstico (cada 3h)</h3>
      <div className="forecast-container">
        {forecast?.list?.map(item => <Pronostico key={item.dt} item={item} />)}
      </div>
    </div>
  );
}
