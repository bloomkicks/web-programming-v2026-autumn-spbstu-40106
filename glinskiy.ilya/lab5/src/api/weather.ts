const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export interface City {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
}

export interface CurrentWeather {
  temperature: number;
  apparent_temperature: number;
  humidity: number;
  wind_speed: number;
  weather_code: number;
  time: string;
}

export interface DailyForecast {
  time: string;
  weather_code: number;
  temperature_2m_max: number;
  temperature_2m_min: number;
  precipitation_probability_max: number;
}

export async function searchCities(query: string): Promise<City[]> {
  const res = await fetch(
    `${GEO_URL}?name=${encodeURIComponent(query)}&count=5&language=ru&format=json`,
  );
  if (!res.ok) {
    throw new Error('Ошибка поиска города');
  }

  const data = await res.json();
  return data.results ?? [];
}

export async function fetchWeather(
  lat: number,
  lon: number,
  days: number,
): Promise<{current: CurrentWeather; daily: DailyForecast[]}> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current:
      'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: String(days),
  });

  const res = await fetch(`${FORECAST_URL}?${params.toString()}`);
  if (!res.ok) {
    throw new Error('Ошибка загрузки погоды');
  }

  const data = await res.json();

  const current: CurrentWeather = {
    temperature: data.current.temperature_2m,
    apparent_temperature: data.current.apparent_temperature,
    humidity: data.current.relative_humidity_2m,
    wind_speed: data.current.wind_speed_10m,
    weather_code: data.current.weather_code,
    time: data.current.time,
  };

  const daily: DailyForecast[] = data.daily.time.map(
    (date: string, i: number) => ({
      time: date,
      weather_code: data.daily.weather_code[i],
      temperature_2m_max: data.daily.temperature_2m_max[i],
      temperature_2m_min: data.daily.temperature_2m_min[i],
      precipitation_probability_max:
        data.daily.precipitation_probability_max[i],
    }),
  );

  return {current, daily};
}
