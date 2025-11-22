import React, { useState, useRef } from 'react';
import { Camera, CheckCircle, Save } from 'lucide-react';
import { aiAPI } from '../api/client';
import { useStore } from '../stores/store';

const VisionScanner = ({ onClose }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [error, setError] = useState(null);
  const videoRef = useRef(null);
  const { fetchProducts } = useStore();

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsScanning(true);
        
        // Auto-scan after 2 seconds
        setTimeout(() => {
          performScan();
        }, 2000);
      }
    } catch (err) {
      console.error('Camera access denied:', err);
      setError('Camera access denied. Using simulation mode.');
      performScan();
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
    }
    setIsScanning(false);
  };

  const performScan = async () => {
    setIsScanning(true);
    setError(null);
    
    try {
      // Call AI vision API
      const response = await aiAPI.scanProduct(null);
      setScanResult(response.data);
      stopCamera();
    } catch (err) {
      console.error('Scan error:', err);
      setError('Scan failed. Please try again.');
    } finally {
      setIsScanning(false);
    }
  };

  const handleCreateReceipt = async () => {
    if (!scanResult) return;

    try {
      // Here you would create a receipt with the scanned data
      // For now, just show success message
      alert(`Receipt created for ${scanResult.quantity} ${scanResult.product.name}`);
      await fetchProducts(); // Refresh products
      onClose();
    } catch (err) {
      console.error('Error creating receipt:', err);
      setError('Failed to create receipt');
    }
  };

  return (
    <div className="space-y-4">
      {!isScanning && !scanResult && !error && (
        <div className="text-center py-8">
          <Camera className="mx-auto mb-4 text-gray-400" size={64} />
          <p className="text-gray-600 mb-4">Point your camera at a product to automatically detect and log it</p>
          <div className="flex gap-2 justify-center">
            <button 
              onClick={startCamera}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              Start Camera
            </button>
            <button 
              onClick={performScan}
              className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium"
            >
              Simulate Scan
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error}
        </div>
      )}

      {isScanning && (
        <div className="relative">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline
            className="w-full rounded-lg bg-black"
            style={{ maxHeight: '400px' }}
          />
          <div className="absolute inset-0 border-4 border-blue-500 rounded-lg pointer-events-none">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center">
              <div className="animate-pulse text-lg font-semibold">Scanning...</div>
              <div className="text-sm">Detecting product...</div>
            </div>
          </div>
        </div>
      )}

      {scanResult && (
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="text-green-600" size={24} />
              <span className="font-semibold text-green-800">Product Detected!</span>
            </div>
            <p className="text-sm text-green-700">
              Confidence: {(scanResult.confidence * 100).toFixed(0)}%
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product</label>
              <input 
                type="text" 
                value={scanResult.product.name}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">SKU</label>
              <input 
                type="text" 
                value={scanResult.product.sku}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quantity Detected</label>
              <input 
                type="number" 
                defaultValue={scanResult.quantity}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input 
                type="text" 
                value={scanResult.product.location}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className={`${scanResult.damage_assessment.detected ? 'bg-orange-50 border-orange-200' : 'bg-blue-50 border-blue-200'} border rounded-lg p-3`}>
            <p className={`text-sm ${scanResult.damage_assessment.detected ? 'text-orange-800' : 'text-blue-800'}`}>
              <strong>Quality Check:</strong> {scanResult.damage_assessment.note}
            </p>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={handleCreateReceipt}
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-medium flex items-center justify-center gap-2"
            >
              <Save size={18} />
              Create Receipt
            </button>
            <button 
              onClick={() => {
                setScanResult(null);
                setError(null);
              }}
              className="px-4 py-2 border rounded hover:bg-gray-50"
            >
              Scan Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisionScanner;