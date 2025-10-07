// components/WeatherCard.tsx
'use client';

import { WeatherData } from '@/lib/types';
import { getWeatherIconUrl, formatTemperature, capitalizeFirstLetter } from '@/lib/utils';

interface WeatherCardProps {
  weatherData: WeatherData;
}

export default function WeatherCard({ weatherData }: WeatherCardProps) {
  const {
    city,
    country,
    temperature,
    feelsLike,
    humidity,
    pressure,
    windSpeed,
    description,
    icon,
    coordinates,
  } = weatherData;

  return (
    <div className="weather-card bg-white rounded-xl shadow-lg p-6 max-w-md mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {city}, {country}
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          Lat: {coordinates.lat.toFixed(2)}, Lon: {coordinates.lon.toFixed(2)}
        </p>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <img
            src={getWeatherIconUrl(icon)}
            alt={description}
            className="w-20 h-20"
          />
          <div className="ml-4">
            <p className="text-4xl font-bold text-gray-800">
              {formatTemperature(temperature)}
            </p>
            <p className="text-lg text-gray-600 capitalize">
              {description}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-gray-600">Feels like</p>
          <p className="font-semibold text-gray-800">
            {formatTemperature(feelsLike)}
          </p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-gray-600">Humidity</p>
          <p className="font-semibold text-gray-800">{humidity}%</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-gray-600">Pressure</p>
          <p className="font-semibold text-gray-800">{pressure} hPa</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-gray-600">Wind Speed</p>
          <p className="font-semibold text-gray-800">{windSpeed} m/s</p>
        </div>
      </div>
    </div>
  );
}