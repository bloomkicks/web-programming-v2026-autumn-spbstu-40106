import type {CurrentWeather as Current} from '../api/weather';
import {getWeatherDescription} from '../utils/weatherCodes';

interface Props {
  data: Current;
  cityName: string;
}

export function CurrentWeather({data, cityName}: Props) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-md">
      <h2 className="text-lg font-medium text-gray-500">{cityName}</h2>
      <div className="mt-2 flex items-end gap-4">
        <span className="text-6xl font-bold text-gray-900">
          {Math.round(data.temperature)}°
        </span>
        <span className="pb-2 text-xl text-gray-600">
          {getWeatherDescription(data.weather_code)}
        </span>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-4 text-sm text-gray-600">
        <div>
          <p className="font-medium text-gray-400">Ощущается</p>
          <p className="text-lg text-gray-900">
            {Math.round(data.apparent_temperature)}°
          </p>
        </div>
        <div>
          <p className="font-medium text-gray-400">Влажность</p>
          <p className="text-lg text-gray-900">{data.humidity}%</p>
        </div>
        <div>
          <p className="font-medium text-gray-400">Ветер</p>
          <p className="text-lg text-gray-900">
            {Math.round(data.wind_speed)} км/ч
          </p>
        </div>
      </div>
    </section>
  );
}
