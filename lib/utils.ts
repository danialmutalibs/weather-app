// lib/utils.ts
import { WeatherData, ApiError, WeatherResponse } from './types';

export function isWeatherData(data: WeatherResponse): data is WeatherData {
  return 'temperature' in data;
}

export function isApiError(data: WeatherResponse): data is ApiError {
  return 'error' in data;
}

export function getWeatherIconUrl(iconCode: string): string {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

export function formatTemperature(temp: number): string {
  return `${temp}°C`;
}

export function capitalizeFirstLetter(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}