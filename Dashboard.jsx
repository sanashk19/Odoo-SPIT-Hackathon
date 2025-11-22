import React, { useEffect } from 'react';
import { Package, AlertTriangle, Download, Upload, Camera, TrendingUp } from 'lucide-react';
import { useStore } from '../stores/store';

const Dashboard = ({ openModal }) => {
  const { kpis, fetchKPIs, products, operations, fetchProducts } = useStore();

  useEffect(() => {
    fetchKPIs();
    fetchProducts();
  }, []);

  const kpiData = kpis || {
    total_products: 0,
    low_stock: 0,
    pending_receipts: 0,
    pending_deliveries: 0
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Products</p>
              <p className="text-3xl font-bold text-blue-600">{kpiData.total_products}</p>
            </div>
            <Package className="w-12 h-12 text-blue-500 opacity-20" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Low Stock Items</p>
              <p className="text-3xl font-bold text-orange-600">{kpiData.low_stock}</p>
            </div>
            <AlertTriangle className="w-12 h-12 text-orange-500 opacity-20" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending Receipts</p>
              <p className="text-3xl font-bold text-green-600">{kpiData.pending_receipts}</p>
            </div>
            <Download className="w-12 h-12 text-green-500 opacity-20" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending Deliveries</p>
              <p className="text-3xl font-bold text-purple-600">{kpiData.pending_deliveries}</p>
            </div>
            <Upload className="w-12 h-12 text-purple-500 opacity-20" />
          </div>
        </div>
      </div>

      {/* Low Stock Alerts */}
      {products.filter(p => p.stock < p.min_stock).length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="text-orange-500" />
            Low Stock Alerts
          </h2>
          <div className="space-y-2">
            {products.filter(p => p.stock < p.min_stock).map(product => (
              <div key={product.id} className="flex items-center justify-between p-3 bg-orange-50 rounded border border-orange-200">
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-gray-600">
                    Current: {product.stock} {product.unit} | Min: {product.min_stock} {product.unit}
                  </p>
                </div>
                <button 
                  onClick={() => openModal('forecast', product)}
                  className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 text-sm"
                >
                  Reorder
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Features Promo */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-lg shadow text-white">
        <h3 className="text-xl font-semibold mb-2">🚀 AI-Powered Features</h3>
        <p className="mb-4 opacity-90">Try our unique AI capabilities to streamline your inventory management</p>
        <div className="flex gap-3">
          <button 
            onClick={() => openModal('scanner')}
            className="px-6 py-2 bg-white text-blue-600 rounded font-medium hover:bg-gray-100 flex items-center gap-2"
          >
            <Camera size={18} />
            Vision Scanner
          </button>
          <button 
            onClick={() => openModal('forecast')}
            className="px-6 py-2 bg-white/20 text-white rounded font-medium hover:bg-white/30 flex items-center gap-2"
          >
            <TrendingUp size={18} />
            View Forecasts
          </button>
        </div>
      </div>

      {/* Recent Products */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Recent Products</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.slice(0, 5).map(product => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium">{product.name}</td>
                  <td className="px-4 py-3 text-sm">{product.category}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`font-medium ${product.stock < product.min_stock ? 'text-orange-600' : 'text-green-600'}`}>
                      {product.stock} {product.unit}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm">{product.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;