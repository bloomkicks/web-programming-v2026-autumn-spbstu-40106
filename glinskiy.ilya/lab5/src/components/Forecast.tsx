import type {DailyForecast} from '../api/weather';
import {getWeatherDescription} from '../utils/weatherCodes';

interface Props {
  data: DailyForecast[];
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('ru-RU', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function Forecast({data}: Props) {
  if (data.length === 0) {
    return null;
  }

  return (
    <section className="mt-6">
      <h3 className="mb-3 text-lg font-medium text-gray-700">Прогноз</h3>
      <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-7">
        {data.map((day) => (
          <div
            key={day.time}
            className="flex flex-col items-center justify-between rounded-xl bg-white p-4 shadow-sm"
          >
            <p className="text-xs font-medium uppercase text-gray-400">
              {formatDate(day.time)}
            </p>
            <p className="mt-2 text-center text-sm text-gray-700 ">
              {getWeatherDescription(day.weather_code)}
            </p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-xl font-semibold text-gray-900">
                {Math.round(day.temperature_2m_max)}°
              </span>
              <span className="text-sm text-gray-400">
                {Math.round(day.temperature_2m_min)}°
              </span>
            </div>
            <p className="mt-2 text-xs text-blue-500">
              {day.precipitation_probability_max}%
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
