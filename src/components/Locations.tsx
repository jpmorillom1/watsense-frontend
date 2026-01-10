import React from 'react';
import { Building, MapPin, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

export default function Locations() {
  // Mock data
  const locations = [
    {
      id: 1,
      name: 'Building A - Main Office',
      address: '123 Innovation Drive',
      avgConsumption: 45.3,
      trend: 'down',
      trendValue: 8.2,
      status: 'warning',
      alerts: 2,
      lastReading: '2 hours ago',
    },
    {
      id: 2,
      name: 'Building B - Research Labs',
      address: '456 Science Boulevard',
      avgConsumption: 68.7,
      trend: 'up',
      trendValue: 12.4,
      status: 'normal',
      alerts: 0,
      lastReading: '1 hour ago',
    },
    {
      id: 3,
      name: 'Building C - Cafeteria & Kitchen',
      address: '789 Campus Way',
      avgConsumption: 92.5,
      trend: 'up',
      trendValue: 34.1,
      status: 'danger',
      alerts: 1,
      lastReading: '30 minutes ago',
    },
    {
      id: 4,
      name: 'Building D - Student Housing',
      address: '321 Residence Lane',
      avgConsumption: 156.2,
      trend: 'down',
      trendValue: 5.3,
      status: 'normal',
      alerts: 0,
      lastReading: '15 minutes ago',
    },
    {
      id: 5,
      name: 'Building E - Sports Complex',
      address: '654 Athletic Center',
      avgConsumption: 128.9,
      trend: 'down',
      trendValue: 11.7,
      status: 'normal',
      alerts: 0,
      lastReading: '45 minutes ago',
    },
    {
      id: 6,
      name: 'Building F - Library',
      address: '987 Knowledge Square',
      avgConsumption: 34.6,
      trend: 'up',
      trendValue: 3.2,
      status: 'normal',
      alerts: 0,
      lastReading: '1 hour ago',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'danger':
        return 'border-[#E74C3C] bg-[#E74C3C]/5';
      case 'warning':
        return 'border-[#F39C12] bg-[#F39C12]/5';
      case 'normal':
        return 'border-[#2ECC71] bg-[#2ECC71]/5';
      default:
        return 'border-gray-300 bg-white';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'danger':
        return 'bg-[#E74C3C] text-white';
      case 'warning':
        return 'bg-[#F39C12] text-white';
      case 'normal':
        return 'bg-[#2ECC71] text-white';
      default:
        return 'bg-gray-400 text-white';
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">Total Locations</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">6</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">Active Alerts</p>
          <p className="text-3xl font-bold text-[#E74C3C] mt-1">3</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">Avg Consumption</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">87.7 m³</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">Most Efficient</p>
          <p className="text-lg font-bold text-[#2ECC71] mt-1">Building F</p>
          <p className="text-xs text-gray-500">34.6 m³ avg</p>
        </div>
      </div>

      {/* Locations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {locations.map((location) => (
          <div
            key={location.id}
            className={`bg-white rounded-xl shadow-sm border-2 overflow-hidden hover:shadow-lg transition cursor-pointer ${getStatusColor(location.status)}`}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-[#0B5D5D] rounded-lg flex items-center justify-center">
                  <Building className="w-6 h-6 text-white" />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${getStatusBadge(location.status)}`}>
                  {location.status}
                </span>
              </div>

              <h3 className="font-semibold text-gray-900 mb-2">{location.name}</h3>
              
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <MapPin className="w-4 h-4" />
                <span>{location.address}</span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Avg Consumption</span>
                  <span className="font-bold text-gray-900">{location.avgConsumption} m³</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Trend</span>
                  <span className={`flex items-center gap-1 font-semibold ${location.trend === 'down' ? 'text-[#2ECC71]' : 'text-[#E74C3C]'}`}>
                    {location.trend === 'down' ? (
                      <TrendingDown className="w-4 h-4" />
                    ) : (
                      <TrendingUp className="w-4 h-4" />
                    )}
                    {location.trendValue}%
                  </span>
                </div>

                {location.alerts > 0 && (
                  <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                    <span className="flex items-center gap-1 text-sm text-[#E74C3C]">
                      <AlertCircle className="w-4 h-4" />
                      {location.alerts} active alert{location.alerts > 1 ? 's' : ''}
                    </span>
                  </div>
                )}

                <div className="pt-2 border-t border-gray-200">
                  <span className="text-xs text-gray-500">Last reading: {location.lastReading}</span>
                </div>
              </div>

              <button className="w-full mt-4 bg-[#0B5D5D] text-white py-2 rounded-lg hover:bg-[#094949] transition text-sm">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Location Button */}
      <div className="bg-white rounded-xl shadow-sm border-2 border-dashed border-gray-300 p-8 text-center hover:border-[#0B5D5D] hover:bg-[#0B5D5D]/5 transition cursor-pointer">
        <Building className="w-12 h-12 text-gray-400 mx-auto mb-3" />
        <h3 className="font-semibold text-gray-900 mb-2">Add New Location</h3>
        <p className="text-sm text-gray-600 mb-4">
          Set up monitoring for a new building or area
        </p>
        <button className="bg-[#2ECC71] text-white px-6 py-2 rounded-lg hover:bg-[#27AE60] transition">
          Add Location
        </button>
      </div>
    </div>
  );
}
