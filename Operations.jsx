import React, { useEffect } from 'react';
import { Download, Upload, Plus } from 'lucide-react';
import { useStore } from '../stores/store';

const Operations = () => {
  const { operations, fetchOperations } = useStore();

  useEffect(() => {
    fetchOperations();
  }, []);

  const receipts = operations.filter(op => op.operation_type === 'receipt');
  const deliveries = operations.filter(op => op.operation_type === 'delivery');

  const getStatusColor = (status) => {
    const colors = {
      done: 'bg-green-100 text-green-800',
      waiting: 'bg-yellow-100 text-yellow-800',
      ready: 'bg-blue-100 text-blue-800',
      draft: 'bg-gray-100 text-gray-800',
      canceled: 'bg-red-100 text-red-800',
    };
    return colors[status] || colors.draft;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Operations</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Receipts */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Download className="text-green-600" />
              Receipts
            </h2>
            <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center gap-2">
              <Plus size={18} />
              New
            </button>
          </div>
          
          {receipts.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No receipts yet. Create one to start tracking incoming stock.
            </div>
          ) : (
            <div className="space-y-2">
              {receipts.map(receipt => (
                <div key={receipt.id} className="p-4 border rounded hover:bg-gray-50 cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">{receipt.operation_id}</p>
                      <p className="text-sm text-gray-500">{receipt.partner}</p>
                    </div>
                    <span className={`px-3 py-1 rounded text-xs font-medium ${getStatusColor(receipt.status)}`}>
                      {receipt.status}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {formatDate(receipt.date)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Deliveries */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Upload className="text-purple-600" />
              Deliveries
            </h2>
            <button className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 flex items-center gap-2">
              <Plus size={18} />
              New
            </button>
          </div>
          
          {deliveries.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No deliveries yet. Create one to start tracking outgoing stock.
            </div>
          ) : (
            <div className="space-y-2">
              {deliveries.map(delivery => (
                <div key={delivery.id} className="p-4 border rounded hover:bg-gray-50 cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">{delivery.operation_id}</p>
                      <p className="text-sm text-gray-500">{delivery.partner}</p>
                    </div>
                    <span className={`px-3 py-1 rounded text-xs font-medium ${getStatusColor(delivery.status)}`}>
                      {delivery.status}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {formatDate(delivery.date)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-500">Total Receipts</p>
          <p className="text-2xl font-bold text-green-600">{receipts.length}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-500">Total Deliveries</p>
          <p className="text-2xl font-bold text-purple-600">{deliveries.length}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-500">Pending Receipts</p>
          <p className="text-2xl font-bold text-yellow-600">
            {receipts.filter(r => r.status === 'waiting').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-gray-500">Ready Deliveries</p>
          <p className="text-2xl font-bold text-blue-600">
            {deliveries.filter(d => d.status === 'ready').length}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Operations;