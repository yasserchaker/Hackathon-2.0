import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { QrCode, Camera, AlertCircle } from 'lucide-react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { Button, Card, Modal } from '../components/ui';
import { fetchPlantInfo } from '../services/api';

function QRScanner() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [plantData, setPlantData] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    let scanner = null;

    if (scanning) {
      scanner = new Html5QrcodeScanner('qr-reader', {
        fps: 10,
        qrbox: { width: 250, height: 250 },
      });

      scanner.render(onScanSuccess, onScanError);
    }

    return () => {
      if (scanner) {
        scanner.clear().catch(console.error);
      }
    };
  }, [scanning]);

  const onScanSuccess = async (decodedText) => {
    setResult(decodedText);
    setScanning(false);
    setError(null);

    try {
      const data = await fetchPlantInfo(decodedText);
      setPlantData(data);
      setShowModal(true);
    } catch (err) {
      setError('Erreur lors de la récupération des informations');
    }
  };

  const onScanError = (err) => {
    // Ignore frequent scanning errors
    if (!err.includes('NotFoundException')) {
      console.error(err);
    }
  };

  const startScanning = () => {
    setScanning(true);
    setResult(null);
    setError(null);
    setPlantData(null);
  };

  const stopScanning = () => {
    setScanning(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Scanner QR Code
          </h1>
          <p className="text-gray-600">
            Scannez le code QR de votre plante ou serre pour obtenir des informations
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            {!scanning ? (
              <div className="text-center py-12">
                <QrCode className="mx-auto text-primary-600 mb-6" size={80} />
                <h3 className="text-xl font-semibold mb-4">
                  Prêt à scanner
                </h3>
                <p className="text-gray-600 mb-8">
                  Positionnez le QR code devant votre caméra
                </p>
                <Button onClick={startScanning} size="lg">
                  <Camera className="mr-2" size={20} />
                  Démarrer le scan
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div id="qr-reader" className="w-full" />
                <Button onClick={stopScanning} variant="outline" className="w-full">
                  Arrêter le scan
                </Button>
              </div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg mt-4"
              >
                <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
                <p className="text-red-700">{error}</p>
              </motion.div>
            )}
          </Card>
        </motion.div>

        {/* Result Modal */}
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title="Informations de la Plante"
          size="lg"
        >
          {plantData && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">ID Plante:</h3>
                <p className="text-gray-700 font-mono bg-gray-100 p-3 rounded">
                  {result}
                </p>
              </div>

              {plantData.name && (
                <div>
                  <h3 className="text-lg font-semibold mb-2">Nom:</h3>
                  <p className="text-gray-700">{plantData.name}</p>
                </div>
              )}

              {plantData.type && (
                <div>
                  <h3 className="text-lg font-semibold mb-2">Type:</h3>
                  <p className="text-gray-700">{plantData.type}</p>
                </div>
              )}

              {plantData.location && (
                <div>
                  <h3 className="text-lg font-semibold mb-2">Emplacement:</h3>
                  <p className="text-gray-700">{plantData.location}</p>
                </div>
              )}

              {plantData.plantedDate && (
                <div>
                  <h3 className="text-lg font-semibold mb-2">Date de plantation:</h3>
                  <p className="text-gray-700">{plantData.plantedDate}</p>
                </div>
              )}

              {plantData.status && (
                <div>
                  <h3 className="text-lg font-semibold mb-2">État:</h3>
                  <span className={`
                    px-3 py-1 rounded-full text-sm font-medium
                    ${plantData.status === 'healthy' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}
                  `}>
                    {plantData.status === 'healthy' ? 'Saine' : 'Attention requise'}
                  </span>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Button onClick={startScanning} className="flex-1">
                  Scanner un autre code
                </Button>
                <Button onClick={() => setShowModal(false)} variant="outline">
                  Fermer
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}

export default QRScanner;
