import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, Camera, Loader, AlertCircle, CheckCircle } from 'lucide-react';
import { Button, Card, Modal } from '../components/ui';
import { uploadImageForDiagnosis } from '../services/api';

function Diagnose() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Veuillez sélectionner une image valide');
        return;
      }
      
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError(null);
      setResult(null);
    }
  };

  const handleDiagnose = async () => {
    if (!selectedImage) {
      setError('Veuillez sélectionner une image');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await uploadImageForDiagnosis(selectedImage);
      setResult(response);
      setShowModal(true);
    } catch (err) {
      setError(err.message || 'Erreur lors de l\'analyse');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getSeverityColor = (confidence) => {
    if (confidence > 80) return 'text-red-600 bg-red-100';
    if (confidence > 50) return 'text-orange-600 bg-orange-100';
    return 'text-yellow-600 bg-yellow-100';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Diagnostic IA des Plantes
          </h1>
          <p className="text-gray-600">
            Téléchargez une photo de votre plante pour détecter les maladies
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            {/* Upload Area */}
            <div className="space-y-6">
              {!previewUrl ? (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center cursor-pointer hover:border-primary-500 transition-colors"
                >
                  <Upload className="mx-auto text-gray-400 mb-4" size={48} />
                  <p className="text-lg font-medium text-gray-700 mb-2">
                    Cliquez pour télécharger une image
                  </p>
                  <p className="text-sm text-gray-500">
                    PNG, JPG jusqu&apos;à 10MB
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative rounded-lg overflow-hidden">
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-full h-auto max-h-96 object-contain bg-gray-100"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button
                      onClick={handleDiagnose}
                      loading={loading}
                      disabled={loading}
                      size="lg"
                      className="flex-1"
                    >
                      <Camera className="mr-2" size={20} />
                      Analyser la plante
                    </Button>
                    <Button
                      onClick={handleReset}
                      variant="outline"
                      size="lg"
                    >
                      Nouvelle image
                    </Button>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg"
                >
                  <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
                  <p className="text-red-700">{error}</p>
                </motion.div>
              )}

              {/* Loading State */}
              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-8"
                >
                  <Loader className="animate-spin text-primary-600 mb-4" size={48} />
                  <p className="text-gray-600">Analyse en cours...</p>
                </motion.div>
              )}
            </div>
          </Card>
        </motion.div>

        {/* Result Modal */}
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title="Résultat du Diagnostic"
          size="lg"
        >
          {result && (
            <div className="space-y-6">
              {result.disease === 'healthy' ? (
                <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                  <div>
                    <p className="font-semibold text-green-900">Plante en bonne santé!</p>
                    <p className="text-sm text-green-700">Aucune maladie détectée</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">Maladie détectée:</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(result.confidence)}`}>
                        {result.confidence}% de confiance
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">
                      {result.disease}
                    </p>
                  </div>

                  {result.description && (
                    <div>
                      <h4 className="font-semibold mb-2">Description:</h4>
                      <p className="text-gray-700">{result.description}</p>
                    </div>
                  )}

                  {result.treatment && (
                    <div>
                      <h4 className="font-semibold mb-2">Traitement recommandé:</h4>
                      <p className="text-gray-700">{result.treatment}</p>
                    </div>
                  )}

                  {result.symptoms && (
                    <div>
                      <h4 className="font-semibold mb-2">Symptômes:</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-700">
                        {result.symptoms.map((symptom, index) => (
                          <li key={index}>{symptom}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}

              <div className="flex gap-3 pt-4">
                <Button onClick={handleReset} className="flex-1">
                  Nouvelle analyse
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

export default Diagnose;
