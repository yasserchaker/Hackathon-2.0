import axios from 'axios';
import config from '../config/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: config.API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Une erreur est survenue';
    return Promise.reject(new Error(message));
  }
);

/**
 * Upload image for AI disease diagnosis
 * @param {File} imageFile - The image file to analyze
 * @returns {Promise} - AI diagnosis result
 */
export const uploadImageForDiagnosis = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);

  try {
    const response = await apiClient.post('/api/ai/diagnose', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response;
  } catch (error) {
    // Fallback mock data for demo purposes
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          disease: Math.random() > 0.5 ? 'healthy' : 'Mildiou de la tomate',
          confidence: Math.floor(Math.random() * 30) + 70,
          description: 'Le mildiou est une maladie fongique qui affecte les plants de tomates, causée par Phytophthora infestans.',
          treatment: 'Appliquer un fongicide à base de cuivre. Retirer les feuilles infectées. Améliorer la circulation d\'air.',
          symptoms: [
            'Taches brunes sur les feuilles',
            'Flétrissement des tiges',
            'Pourriture des fruits',
          ],
        });
      }, 2000);
    });
  }
};

/**
 * Fetch plant information by QR code
 * @param {string} qrCode - The QR code value
 * @returns {Promise} - Plant information
 */
export const fetchPlantInfo = async (qrCode) => {
  try {
    const response = await apiClient.get(`/api/plants/${qrCode}`);
    return response;
  } catch (error) {
    // Fallback mock data
    return {
      name: 'Tomate Roma #142',
      type: 'Tomate',
      location: 'Serre A - Rangée 3',
      plantedDate: '15 Mars 2025',
      status: Math.random() > 0.3 ? 'healthy' : 'attention',
      lastWatered: '27 Nov 2025',
      nextHarvest: '5 Déc 2025',
    };
  }
};

/**
 * Fetch current weather data
 * @returns {Promise} - Weather information
 */
export const fetchWeatherData = async () => {
  try {
    const response = await apiClient.get('/api/weather/current');
    return response;
  } catch (error) {
    // Fallback mock data
    return {
      temperature: 25,
      humidity: 65,
      windSpeed: 12,
      condition: 'Ensoleillé',
      icon: 'sun',
    };
  }
};

/**
 * Fetch dashboard statistics
 * @returns {Promise} - Dashboard stats
 */
export const fetchDashboardStats = async () => {
  try {
    const response = await apiClient.get('/api/dashboard/stats');
    return response;
  } catch (error) {
    throw error;
  }
};

/**
 * Get plant health history
 * @param {string} plantId - Plant ID
 * @returns {Promise} - Plant health history
 */
export const getPlantHealthHistory = async (plantId) => {
  try {
    const response = await apiClient.get(`/api/plants/${plantId}/health-history`);
    return response;
  } catch (error) {
    throw error;
  }
};

export default apiClient;
