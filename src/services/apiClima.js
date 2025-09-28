import axios from 'axios';

const api_key = '2d939e2816b6bd22d3069d59a8b3c37b';
const url = 'https://api.openweathermap.org/data/2.5';

const weatherApi = axios.create({ baseURL: url });

export const getWeatherByCity = async (city) => {
  const res = await weatherApi.get('/weather', {
    params: { q: city, appid: api_key, units: 'metric', lang: 'es' },
  });
  return res.data;
};

export const getForecastByCity = async (city) => {
  const res = await weatherApi.get('/forecast', {
    params: { q: city, appid: api_key, units: 'metric', lang: 'es' },
  });
  return res.data;
};
