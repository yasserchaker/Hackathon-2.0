import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sprout, ArrowRight, Leaf, Activity, Cloud } from 'lucide-react';
import { Button, Card } from '../components/ui';

function Home() {
  const features = [
    {
      icon: <Leaf size={32} />,
      title: 'Détection IA',
      description: 'Analysez vos plantes avec notre IA avancée pour détecter les maladies',
    },
    {
      icon: <Activity size={32} />,
      title: 'Monitoring',
      description: 'Suivez la santé de vos cultures en temps réel',
    },
    {
      icon: <Cloud size={32} />,
      title: 'Météo Intelligente',
      description: 'Recommandations basées sur les conditions climatiques',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-primary-500 to-primary-700 text-white">
        <div className="container-custom py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Agriculture Intelligente
                <span className="block text-primary-200">avec l&apos;IA</span>
              </h1>
              <p className="text-xl text-primary-100 mb-8">
                Détectez les maladies des plantes instantanément et optimisez 
                vos récoltes avec notre technologie d&apos;intelligence artificielle.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/diagnose">
                  <Button size="lg" variant="secondary">
                    Commencer l&apos;analyse
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button size="lg" variant="outline" className="bg-white text-primary-600">
                    Tableau de bord
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:flex justify-center"
            >
              <div className="relative">
                <motion.div
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ 
                    rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity },
                  }}
                  className="w-64 h-64 bg-primary-400 rounded-full opacity-20"
                />
                <Sprout className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" size={120} />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="rgb(249 250 251)"/>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Fonctionnalités Principales
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Des outils puissants pour optimiser votre production agricole
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full text-center">
                  <div className="flex flex-col items-center">
                    <div className="bg-primary-100 text-primary-600 p-4 rounded-full mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-linear-to-r from-primary-600 to-secondary-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Prêt à commencer ?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Rejoignez des milliers d&apos;agriculteurs qui utilisent déjà notre plateforme
            </p>
            <Link to="/diagnose">
              <Button size="lg" variant="outline" className="bg-white text-primary-600">
                Analyser vos plantes maintenant
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;
