// src/components/SearchBar.tsx
import {useState} from 'react';
import {useCitySearch} from '../hooks/useWeather';
import type {City} from '../api/weather';

interface Props {
  onSelect: (city: City) => void;
}

export function SearchBar({onSelect}: Props) {
  const [query, setQuery] = useState('');
  const {data: cities = [], isFetching} = useCitySearch(query);

  const handleSelect = (city: City) => {
    onSelect(city);
    setQuery('');
  };

  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Введите город..."
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
      />
      {isFetching && (
        <span className="absolute right-3 top-2.5 text-xs text-gray-400">
          …
        </span>
      )}
      {!!query && cities.length > 0 && (
        <ul className="absolute z-10 mt-1 w-full rounded-lg border border-gray-200 bg-white shadow-lg">
          {cities.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => handleSelect(c)}
                className="w-full px-4 py-2 text-left text-sm text-gray-800 hover:bg-blue-50"
              >
                {c.name}
                {c.admin1 ? `, ${c.admin1}` : ''}, {c.country}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
