import {useState, useEffect} from 'react';
import {searchCities, type City} from '../api/weather';

interface Props {
  onSelect: (city: City) => void;
}

export function SearchBar({onSelect}: Props) {
  const [query, setQuery] = useState('');
  const [cities, setCities] = useState<City[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (query.trim().length < 2) {
      setCities([]);
      return;
    }
    const id = setTimeout(async () => {
      try {
        const results: City[] = await searchCities(query);
        setCities(results);
        setOpen(true);
      } catch {
        setCities([]);
      }
    }, 300);
    return () => clearTimeout(id);
  }, [query]);

  const handleSelect = (city: City) => {
    onSelect(city);
    setQuery('');
    setCities([]);
    setOpen(false);
  };

  return (
    <div className="search">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => cities.length > 0 && setOpen(true)}
        placeholder="Введите город..."
      />
      {open && cities.length > 0 && (
        <ul>
          {cities.map((c: City) => (
            <li key={c.id}>
              <button onClick={() => handleSelect(c)}>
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
