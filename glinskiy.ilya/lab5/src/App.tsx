import {useState} from 'react';
import {useWeather} from './hooks/useWeather';
import {SearchBar} from './components/SearchBar';
import {CurrentWeather} from './components/CurrentWeather';
import {Forecast} from './components/Forecast';
import type {City} from './api/weather';
import './styles.css';

const DEFAULT_CITY: City = {
  id: 498817,
  name: 'Санкт-Петербург',
  latitude: 59.93863,
  longitude: 30.31413,
  country: 'Россия',
};

const DAY_OPTIONS = [1, 3, 7] as const;

export const App = () => {
  const [city, setCity] = useState<City>(DEFAULT_CITY);
  const [days, setDays] = useState<number>(3);
  const {current, daily, loading, error} = useWeather(city, days);

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>Прогноз погоды</h1>
          <SearchBar onSelect={setCity} />
        </header>

        {error && <div className="error">{error}</div>}
        {loading && <div className="loading">Загрузка...</div>}

        {current && !loading && (
          <CurrentWeather
            data={current}
            cityName={`${city.name}, ${city.country}`}
          />
        )}

        {!loading && daily.length > 0 && (
          <>
            <div className="interval">
              <span>Интервал:</span>
              {DAY_OPTIONS.map((d) => (
                <button
                  key={d}
                  onClick={() => setDays(d)}
                  className={days === d ? 'active' : ''}
                >
                  {d} {d === 1 ? 'день' : d === 3 ? 'дня' : 'дней'}
                </button>
              ))}
            </div>
            <Forecast data={daily} />
          </>
        )}
      </div>
    </div>
  );
};
