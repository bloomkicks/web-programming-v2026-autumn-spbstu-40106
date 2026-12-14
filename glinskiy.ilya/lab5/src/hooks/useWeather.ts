import {useQuery} from '@tanstack/react-query';
import {fetchWeather, searchCities, type City} from '../api/weather';

export function useWeather(city: City, days: number) {
  return useQuery({
    queryKey: ['weather', city.latitude, city.longitude, days],
    queryFn: () => fetchWeather(city.latitude, city.longitude, days),
    enabled: Boolean(city),
    staleTime: 1000 * 60 * 5,
  });
}

export function useCitySearch(query: string) {
  return useQuery({
    queryKey: ['city-search', query],
    queryFn: () => searchCities(query),
    enabled: query.trim().length >= 2,
    staleTime: 1000 * 60 * 10,
    placeholderData: (previousData) => previousData,
  });
}
