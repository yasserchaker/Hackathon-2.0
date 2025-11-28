const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export default {
  API_BASE_URL,
  AI_ENDPOINT: `${API_BASE_URL}/api/ai`,
  WEATHER_ENDPOINT: `${API_BASE_URL}/api/weather`,
  PLANT_INFO_ENDPOINT: `${API_BASE_URL}/api/plants`,
};
