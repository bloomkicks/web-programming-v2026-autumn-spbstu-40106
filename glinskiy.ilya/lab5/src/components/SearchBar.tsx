interface Props {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
}

export function SearchBar({value, onChange, onSubmit}: Props) {
  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    onSubmit();
  };
  return (
    <form className="search" onSubmit={handleSubmit}>
      <input
        data-testid="weather-city"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Введите город..."
      />
      <button data-testid="weather-submit" type="submit">
        Показать
      </button>
    </form>
  );
}

// export function SearchBar({onSelect}: Props) {
//   const [query, setQuery] = useState('');
//   const [cities, setCities] = useState<City[]>([]);
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     if (query.trim().length < 2) {
//       setCities([]);
//       return;
//     }
//     const id = setTimeout(async () => {
//       try {
//         const results: City[] = await searchCities(query);
//         setCities(results);
//         setOpen(true);
//       } catch {
//         setCities([]);
//       }
//     }, 300);
//     return () => clearTimeout(id);
//   }, [query]);

//   const handleSelect = (city: City) => {
//     onSelect(city);
//     setQuery('');
//     setCities([]);
//     setOpen(false);
//   };

//   return (
//     <div className="search">
//       <input
//         data-testid="weather-city"
//         type="text"
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         onFocus={() => cities.length > 0 && setOpen(true)}
//         placeholder="Введите город..."
//       />
//       {open && cities.length > 0 && (
//         <ul>
//           {cities.map((c: City) => (
//             <li key={c.id}>
//               <button
//                 onClick={() => handleSelect(c)}
//                 data-testid="weather-submit"
//               >
//                 {c.name}
//                 {c.admin1 ? `, ${c.admin1}` : ''}, {c.country}
//               </button>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }
