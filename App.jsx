import React, { useState, useEffect } from 'react';
import { Package, Home, ArrowRight, Clock, MapPin, Settings, User, LogOut, Camera, TrendingUp, Plus, Search, Filter, Download, Upload, AlertTriangle, CheckCircle, X, Save, BarChart3 } from 'lucide-react';
import { useStore } from './stores/store';
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import Operations from './components/Operations';
import VisionScanner from './components/VisionScanner';
import Forecasting from './components/Forecastingtmp';
import { createWebSocket } from './api/client';


function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { user, logout, fetchProducts, fetchKPIs } = useStore();

  useEffect(() => {
    // Fetch initial data
    fetchProducts();
    fetchKPIs();

    // Set up WebSocket connection
    const ws = createWebSocket();
    ws.onopen = () => console.log('WebSocket connected');
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log('WebSocket message:', data);
      // Refresh data on updates
      if (data.type === 'operation_created') {
        fetchProducts();
        fetchKPIs();
      }
    };
    ws.onerror = (error) => console.error('WebSocket error:', error);

    return () => ws.close();
  }, []);

  const openModal = (type, product = null) => {
    setModalType(type);
    setSelectedProduct(product);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Package className="text-blue-400" />
            StockMaster
          </h1>
          <p className="text-xs text-gray-400 mt-1">Vision Edition</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <button 
            onClick={() => setCurrentPage('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors ${currentPage === 'dashboard' ? 'bg-blue-600' : 'hover:bg-gray-800'}`}
          >
            <Home size={20} />
            Dashboard
          </button>
          <button 
            onClick={() => setCurrentPage('products')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors ${currentPage === 'products' ? 'bg-blue-600' : 'hover:bg-gray-800'}`}
          >
            <Package size={20} />
            Products
          </button>
          <button 
            onClick={() => setCurrentPage('operations')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors ${currentPage === 'operations' ? 'bg-blue-600' : 'hover:bg-gray-800'}`}
          >
            <ArrowRight size={20} />
            Operations
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-gray-800">
            <Clock size={20} />
            Move History
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-gray-800">
            <MapPin size={20} />
            Warehouses
          </button>
        </nav>

        <div className="p-4 border-t border-gray-800 space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-gray-800">
            <Settings size={20} />
            Settings
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-gray-800">
            <User size={20} />
            Profile
          </button>
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-gray-800 text-red-400"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm">
          <div className="px-8 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                {currentPage === 'dashboard' && 'Dashboard'}
                {currentPage === 'products' && 'Products'}
                {currentPage === 'operations' && 'Operations'}
              </h2>
              <p className="text-sm text-gray-500">Welcome back! Today is {new Date().toLocaleDateString()}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 bg-green-50 text-green-700 rounded-lg text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>System Online</span>
              </div>
              <button 
                onClick={() => openModal('scanner')}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2"
              >
                <Camera size={18} />
                AI Scanner
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-8">
          {currentPage === 'dashboard' && <Dashboard openModal={openModal} />}
          {currentPage === 'products' && <Products openModal={openModal} />}
          {currentPage === 'operations' && <Operations />}
        </main>
      </div>

      {/* Modals */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                {modalType === 'scanner' && <><Camera className="text-blue-600" /> AI Vision Scanner</>}
                {modalType === 'forecast' && <><TrendingUp className="text-purple-600" /> Stock Forecast</>}
              </h2>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              {modalType === 'scanner' && <VisionScanner onClose={closeModal} />}
              {modalType === 'forecast' && selectedProduct && (
                <Forecasting product={selectedProduct} onClose={closeModal} />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;