// app/page.tsx
'use client';

import { useState } from 'react';
import SearchForm from '@/components/SearchForm';
import WeatherCard from '@/components/WeatherCard';
import { WeatherData, ApiError, WeatherResponse } from '@/lib/types';
import { isWeatherData, isApiError } from '@/lib/utils';

export default function Home() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  const searchWeather = async (city: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      const data: WeatherResponse = await response.json();

      if (!response.ok) {
        if (isApiError(data)) {
          throw new Error(data.error);
        }
        throw new Error('Unknown error occurred');
      }

      if (isWeatherData(data)) {
        setWeatherData(data);
        // Add to search history (unique entries, latest first)
        setSearchHistory(prev => 
          [city, ...prev.filter(item => item.toLowerCase() !== city.toLowerCase())].slice(0, 5)
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
      setWeatherData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearchFromHistory = (city: string) => {
    searchWeather(city);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-blue-600 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Weather App
          </h1>
          <p className="text-blue-100">
            Get real-time weather information for any city
          </p>
        </div>

        <SearchForm onSearch={searchWeather} isLoading={isLoading} />

        {/* Search History */}
        {searchHistory.length > 0 && (
          <div className="max-w-md mx-auto mb-6">
            <h3 className="text-white text-sm font-semibold mb-2">Recent Searches:</h3>
            <div className="flex flex-wrap gap-2">
              {searchHistory.map((city, index) => (
                <button
                  key={index}
                  onClick={() => handleSearchFromHistory(city)}
                  className="px-3 py-1 bg-white/20 text-white text-sm rounded-full hover:bg-white/30 transition-colors"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="max-w-md mx-auto mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
  <div className="max-w-md mx-auto text-center">
    <div className="border-4 border-white border-t-transparent rounded-full h-12 w-12 animate-spin mx-auto"></div>
    <p className="text-white mt-2">Loading weather data...</p>
  </div>
)}

        {/* Weather Data */}
        {weatherData && !isLoading && (
          <WeatherCard weatherData={weatherData} />
        )}

        {/* Empty State */}
        {!weatherData && !isLoading && !error && (
          <div className="max-w-md mx-auto text-center bg-white/10 backdrop-blur-sm rounded-xl p-8">
            <p className="text-white text-lg">
              Enter a city name to get started!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}