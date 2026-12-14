import {useState} from 'react';
import {useWeather} from './hooks/useWeather';
import {SearchBar} from './components/SearchBar';
import {CurrentWeather} from './components/CurrentWeather';
import {Forecast} from './components/Forecast';
import type {City} from './api/weather';
import './styles.css';

const DEFAULT_CITY: City = {
  id: 524901,
  name: 'Москва',
  latitude: 55.7558,
  longitude: 37.6173,
  country: 'Россия',
};

const DAY_OPTIONS = [1, 3, 7] as const;

export function App() {
  const [city, setCity] = useState<City>(DEFAULT_CITY);
  const [days, setDays] = useState<number>(3);

  const {data, isPending, isError, error, isFetching} = useWeather(city, days);

  const current = data?.current;
  const daily = data?.daily ?? [];

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Прогноз погоды</h1>
          <SearchBar onSelect={setCity} />
        </header>

        {isError && (
          <div className="mb-4 rounded-lg bg-red-50 p-4 text-red-700">
            {error instanceof Error ? error.message : 'Ошибка загрузки'}
          </div>
        )}

        {isPending && <div className="mb-4 text-gray-500">Загрузка...</div>}

        {current && (
          <CurrentWeather
            data={current}
            cityName={`${city.name}, ${city.country}`}
          />
        )}

        {daily.length > 0 && (
          <>
            <div className="mt-6 flex items-center gap-2">
              <span className="text-sm font-medium text-gray-600">
                Интервал:
              </span>
              {DAY_OPTIONS.map((d) => (
                <button
                  key={d}
                  onClick={() => setDays(d)}
                  className={`rounded-lg px-3 py-1 text-sm font-medium transition ${
                    days === d
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {d} {d === 1 ? 'день' : d === 3 ? 'дня' : 'дней'}
                </button>
              ))}
            </div>
            <Forecast data={daily} />
          </>
        )}

        {isFetching && !isPending && (
          <p className="mt-4 text-sm text-gray-400">Обновление…</p>
        )}
      </div>
    </div>
  );
}
