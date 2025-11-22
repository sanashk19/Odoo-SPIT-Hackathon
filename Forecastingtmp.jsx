// src/components/Forecasting.jsx
import React, { useState, useEffect } from 'react';
import { BarChart3, Save, TrendingUp } from 'lucide-react';
import { aiAPI } from '../api/client';

const Forecasting = ({ product, onClose }) => {
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadForecast();
  }, [product]);

  const loadForecast = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await aiAPI.predictRestock(product.id, 30);
      setForecastData(response.data);
    } catch (err) {
      console.error('Forecast error:', err);
      setError('Failed to generate forecast');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">Generating forecast...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
        {error}
      </div>
    );
  }

  if (!forecastData) return null;

  const maxStock = Math.max(...forecastData.forecast.map(f => f.predicted_stock), product.stock);

  return (
    <div className="space-y-4">
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <h3 className="font-semibold text-purple-900 mb-2">{product.name}</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-purple-700">Current Stock:</span>
            <span className="ml-2 font-medium">{product.stock} {product.unit}</span>
          </div>
          <div>
            <span className="text-purple-700">Min Stock Level:</span>
            <span className="ml-2 font-medium">{product.min_stock} {product.unit}</span>
          </div>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold">30-Day Forecast</h4>
          <BarChart3 className="text-gray-400" size={20} />
        </div>
        
        {/* Chart */}
        <div className="h-48 flex items-end gap-1 mb-2">
          {forecastData.forecast.slice(0, 30).map((day, i) => {
            const height = Math.max(5, (day.predicted_stock / maxStock) * 100);
            const isLowStock = day.predicted_stock <= product.min_stock;
            
            return (
              <div 
                key={i} 
                className={`flex-1 rounded-t transition-all relative group ${
                  isLowStock ? 'bg-orange-500 hover:bg-orange-600' : 'bg-blue-500 hover:bg-blue-600'
                }`}
                style={{ height: `${height}%` }}
              >
                <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-10">
                  Day {day.day}: {day.predicted_stock.toFixed(1)} units
                  <br />
                  Usage: {day.usage.toFixed(1)} units/day
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="flex justify-between text-xs text-gray-500">
          <span>Day 1</span>
          <span>Day 15</span>
          <span>Day 30</span>
        </div>

        {/* Stock-out warning line */}
        {forecastData.analysis.stock_out_day && (
          <div className="mt-2 flex items-center gap-2 text-xs text-orange-600">
            <div className="w-3 h-0.5 bg-orange-500"></div>
            <span>Projected stock-out at Day {forecastData.analysis.stock_out_day}</span>
          </div>
        )}
      </div>

      {/* Analysis Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className={`${
          forecastData.analysis.stock_out_day 
            ? 'bg-orange-50 border-orange-200' 
            : 'bg-green-50 border-green-200'
        } border rounded-lg p-4`}>
          <p className={`text-sm ${
            forecastData.analysis.stock_out_day 
              ? 'text-orange-700' 
              : 'text-green-700'
          } mb-1`}>
            Stock-out Alert
          </p>
          <p className={`text-2xl font-bold ${
            forecastData.analysis.stock_out_day 
              ? 'text-orange-900' 
              : 'text-green-900'
          }`}>
            {forecastData.analysis.stock_out_day 
              ? `Day ${forecastData.analysis.stock_out_day}` 
              : 'No risk'}
          </p>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-700 mb-1">Suggested Reorder</p>
          <p className="text-2xl font-bold text-blue-900">
            {forecastData.analysis.recommended_reorder_qty} units
          </p>
        </div>
      </div>

      {/* Detailed Analysis */}
      <div className="bg-gray-50 border rounded-lg p-4">
        <h4 className="font-semibold mb-2 flex items-center gap-2">
          <TrendingUp size={18} />
          Analysis Summary
        </h4>
        <div className="space-y-2 text-sm text-gray-700">
          <p>
            <strong>Average Daily Usage:</strong> {forecastData.analysis.avg_daily_usage.toFixed(2)} {product.unit}
          </p>
          <p>
            <strong>Urgency Level:</strong>{' '}
            <span className={`font-medium ${
              forecastData.analysis.reorder_urgency === 'high' 
                ? 'text-red-600' 
                : forecastData.analysis.reorder_urgency === 'medium'
                ? 'text-orange-600'
                : 'text-green-600'
            }`}>
              {forecastData.analysis.reorder_urgency.toUpperCase()}
            </span>
          </p>
          <p>
            {forecastData.analysis.stock_out_day ? (
              <>
                Based on current usage patterns, you will reach minimum stock level in approximately{' '}
                <strong>{forecastData.analysis.stock_out_day} days</strong>. 
                We recommend ordering <strong>{forecastData.analysis.recommended_reorder_qty} {product.unit}</strong> to 
                maintain optimal inventory levels for the next 15 days.
              </>
            ) : (
              <>
                Your current stock level is sufficient for the forecast period. 
                Continue monitoring to ensure optimal inventory levels.
              </>
            )}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button 
          className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium flex items-center justify-center gap-2"
          onClick={() => alert('Purchase order created!')}
        >
          <Save size={18} />
          Create Purchase Order
        </button>
        <button 
          onClick={onClose}
          className="px-4 py-3 border rounded-lg hover:bg-gray-50"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default Forecasting;