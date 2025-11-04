// utils/api.js - Third-Party API Integration (B4)
import axios from 'axios';
import Constants from 'expo-constants';

// Get API keys from environment variables
const OPENWEATHER_API_KEY = Constants.expoConfig?.extra?.OPENWEATHER_API_KEY || 'YOUR_OPENWEATHER_API_KEY_HERE';

/**
 * Fetch deals from Fake Store API (B4 requirement)
 * Treats products as hotel deals for demonstration
 */
export const fetchDealsFromFakeStore = async () => {
  try {
    const response = await axios.get('https://fakestoreapi.com/products?limit=10');
    
    // Transform products into hotel deals format
    const deals = response.data.map(product => ({
      id: product.id.toString(),
      name: product.title,
      location: 'Various Locations',
      rating: product.rating.rate,
      pricePerNight: Math.round(product.price * 10), // Scale price to reasonable hotel range
      image: product.image,
      description: product.description,
      discount: Math.round(Math.random() * 30 + 10), // Random discount 10-40%
      originalPrice: Math.round(product.price * 10),
    }));
    
    return { success: true, data: deals };
  } catch (error) {
    console.error('Error fetching deals from Fake Store API:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Fetch weather data from OpenWeatherMap API (B4 requirement)
 * @param {string} location - City name (e.g., "New York, USA")
 */
export const fetchWeatherForLocation = async (location) => {
  try {
    // Extract city name from location string
    const city = location.split(',')[0].trim();
    
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          q: city,
          appid: OPENWEATHER_API_KEY,
          units: 'metric', // Celsius
        }
      }
    );
    
    // Transform weather data into readable format
    const weatherData = {
      temperature: Math.round(response.data.main.temp),
      feelsLike: Math.round(response.data.main.feels_like),
      description: response.data.weather[0].description,
      icon: response.data.weather[0].icon,
      humidity: response.data.main.humidity,
      windSpeed: response.data.wind.speed,
      city: response.data.name,
    };
    
    return { success: true, data: weatherData };
  } catch (error) {
    console.error('Error fetching weather:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Get weather icon URL from OpenWeatherMap
 * @param {string} iconCode - Weather icon code from API
 */
export const getWeatherIconUrl = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

/**
 * Fetch additional hotel data from Fake Store API (can be used for hotel details)
 * @param {string} hotelId - Hotel ID
 */
export const fetchHotelDetailsFromAPI = async (hotelId) => {
  try {
    const response = await axios.get(`https://fakestoreapi.com/products/${hotelId}`);
    
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Error fetching hotel details:', error);
    return { success: false, error: error.message };
  }
};
