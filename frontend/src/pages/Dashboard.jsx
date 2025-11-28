import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Activity, Droplets, Sun } from 'lucide-react';
import { Card, Chart } from '../components/ui';

function Dashboard() {
  const [stats, setStats] = useState({
    totalPlants: 0,
    healthyPlants: 0,
    diseased: 0,
    waterLevel: 0,
  });

  const [chartData] = useState([
    { name: 'Lun', healthy: 45, diseased: 5 },
    { name: 'Mar', healthy: 52, diseased: 3 },
    { name: 'Mer', healthy: 48, diseased: 7 },
    { name: 'Jeu', healthy: 60, diseased: 4 },
    { name: 'Ven', healthy: 55, diseased: 6 },
    { name: 'Sam', healthy: 58, diseased: 2 },
    { name: 'Dim', healthy: 62, diseased: 3 },
  ]);

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setStats({
        totalPlants: 156,
        healthyPlants: 142,
        diseased: 14,
        waterLevel: 75,
      });
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const statCards = [
    {
      title: 'Total Plantes',
      value: stats.totalPlants,
      icon: <Activity size={24} />,
      color: 'bg-blue-500',
      change: '+12%',
    },
    {
      title: 'Plantes Saines',
      value: stats.healthyPlants,
      icon: <TrendingUp size={24} />,
      color: 'bg-green-500',
      change: '+8%',
    },
    {
      title: 'Maladies Détectées',
      value: stats.diseased,
      icon: <Sun size={24} />,
      color: 'bg-orange-500',
      change: '-3%',
    },
    {
      title: 'Niveau d\'eau',
      value: `${stats.waterLevel}%`,
      icon: <Droplets size={24} />,
      color: 'bg-cyan-500',
      change: '+5%',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Tableau de Bord
          </h1>
          <p className="text-gray-600 mb-8">
            Vue d&apos;ensemble de votre exploitation agricole
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card hover={false}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                    <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'} mt-1`}>
                      {stat.change} ce mois
                    </p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-full text-white`}>
                    {stat.icon}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card title="Santé des Plantes (7 jours)">
              <Chart
                data={chartData}
                type="area"
                dataKey="healthy"
                height={300}
                color="#22c55e"
              />
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card title="Maladies Détectées (7 jours)">
              <Chart
                data={chartData}
                type="bar"
                dataKey="diseased"
                height={300}
                color="#f59e0b"
              />
            </Card>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card title="Activité Récente">
            <div className="space-y-4">
              {[
                { time: '10:30', action: 'Analyse IA effectuée', plant: 'Tomate #45', status: 'success' },
                { time: '09:15', action: 'Maladie détectée', plant: 'Pomme de terre #12', status: 'warning' },
                { time: '08:00', action: 'Arrosage automatique', plant: 'Serre A', status: 'info' },
                { time: 'Hier', action: 'Récolte planifiée', plant: 'Tomate #30-40', status: 'success' },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex items-center space-x-4">
                    <div className={`
                      w-2 h-2 rounded-full
                      ${activity.status === 'success' ? 'bg-green-500' : ''}
                      ${activity.status === 'warning' ? 'bg-orange-500' : ''}
                      ${activity.status === 'info' ? 'bg-blue-500' : ''}
                    `} />
                    <div>
                      <p className="font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-500">{activity.plant}</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

export default Dashboard;
