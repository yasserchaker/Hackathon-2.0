import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Droplets, Wind, ThermometerSun, Sun, CloudRain } from 'lucide-react';
import { Card, Chart } from '../components/ui';
import { fetchWeatherData } from '../services/api';

function Weather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [forecast] = useState([
    { day: 'Lun', temp: 24, humidity: 65 },
    { day: 'Mar', temp: 26, humidity: 70 },
    { day: 'Mer', temp: 23, humidity: 75 },
    { day: 'Jeu', temp: 25, humidity: 68 },
    { day: 'Ven', temp: 27, humidity: 60 },
    { day: 'Sam', temp: 28, humidity: 55 },
    { day: 'Dim', temp: 26, humidity: 62 },
  ]);

  useEffect(() => {
    loadWeather();
  }, []);

  const loadWeather = async () => {
    try {
      const data = await fetchWeatherData();
      setWeather(data);
    } catch (error) {
      console.error('Error loading weather:', error);
      // Set default data for demo
      setWeather({
        temperature: 25,
        humidity: 65,
        windSpeed: 12,
        condition: 'Ensoleillé',
        icon: 'sun',
      });
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (condition) => {
    const icons = {
      sun: <Sun size={48} />,
      cloud: <Cloud size={48} />,
      rain: <CloudRain size={48} />,
    };
    return icons[condition] || icons.sun;
  };

  const recommendations = [
    {
      title: 'Arrosage',
      description: 'Conditions optimales. Arrosage le matin recommandé.',
      icon: <Droplets size={24} />,
      color: 'text-blue-600',
    },
    {
      title: 'Protection',
      description: 'Pas de gel prévu. Aucune protection nécessaire.',
      icon: <ThermometerSun size={24} />,
      color: 'text-orange-600',
    },
    {
      title: 'Récolte',
      description: 'Bonnes conditions pour la récolte cette semaine.',
      icon: <Sun size={24} />,
      color: 'text-yellow-600',
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Météo Agricole
          </h1>
          <p className="text-gray-600 mb-8">
            Conditions climatiques et recommandations pour vos cultures
          </p>
        </motion.div>

        {/* Current Weather */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <Card className="bg-linear-to-br from-primary-500 to-primary-700 text-white">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex items-center space-x-6">
                <div className="text-white opacity-90">
                  {getWeatherIcon(weather.icon)}
                </div>
                <div>
                  <p className="text-5xl font-bold">{weather.temperature}°C</p>
                  <p className="text-xl text-primary-100 mt-2">{weather.condition}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Droplets size={20} />
                    <span className="text-sm">Humidité</span>
                  </div>
                  <p className="text-2xl font-bold">{weather.humidity}%</p>
                </div>

                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Wind size={20} />
                    <span className="text-sm">Vent</span>
                  </div>
                  <p className="text-2xl font-bold">{weather.windSpeed} km/h</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Forecast Charts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card title="Prévisions Température (7 jours)">
              <Chart
                data={forecast}
                type="line"
                dataKey="temp"
                xAxisKey="day"
                height={250}
                color="#f59e0b"
              />
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card title="Humidité (7 jours)">
              <Chart
                data={forecast}
                type="area"
                dataKey="humidity"
                xAxisKey="day"
                height={250}
                color="#3b82f6"
              />
            </Card>
          </motion.div>
        </div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Recommandations
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {recommendations.map((rec, index) => (
              <Card key={index}>
                <div className="flex items-start space-x-4">
                  <div className={`${rec.color} flex-shrink-0`}>
                    {rec.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {rec.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {rec.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Weather;
