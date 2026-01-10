import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp, AlertTriangle, CheckCircle, Droplets, Activity } from 'lucide-react';

export default function Dashboard() {
  // Mock data
  const consumptionData = [
    { date: 'Jan 1', actual: 45, baseline: 42 },
    { date: 'Jan 2', actual: 52, baseline: 43 },
    { date: 'Jan 3', actual: 41, baseline: 42 },
    { date: 'Jan 4', actual: 48, baseline: 44 },
    { date: 'Jan 5', actual: 38, baseline: 41 },
    { date: 'Jan 6', actual: 65, baseline: 43 },
    { date: 'Jan 7', actual: 44, baseline: 42 },
  ];

  const anomalyData = [
    { date: 'Jan 1', anomalies: 0 },
    { date: 'Jan 2', anomalies: 1 },
    { date: 'Jan 3', anomalies: 0 },
    { date: 'Jan 4', anomalies: 0 },
    { date: 'Jan 5', anomalies: 0 },
    { date: 'Jan 6', anomalies: 2 },
    { date: 'Jan 7', anomalies: 0 },
  ];

  return (
    <div className="space-y-6">
      {/* Learning Phase Banner */}
      <div className="bg-[#95A5A6] text-white p-4 rounded-xl flex items-center gap-3">
        <Activity className="w-6 h-6" />
        <div>
          <p className="font-semibold">System in Learning Phase</p>
          <p className="text-sm text-white/90">Collecting data to establish baseline patterns. Full detection capabilities will be available in 5 days.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#0B5D5D]/10 rounded-lg flex items-center justify-center">
              <Droplets className="w-6 h-6 text-[#0B5D5D]" />
            </div>
            <span className="flex items-center gap-1 text-sm text-[#2ECC71]">
              <TrendingDown className="w-4 h-4" />
              8.2%
            </span>
          </div>
          <p className="text-gray-600 text-sm mb-1">Current vs Baseline</p>
          <p className="text-3xl font-bold text-gray-900">94.3%</p>
          <p className="text-xs text-gray-500 mt-2">Below expected consumption</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#F39C12]/10 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-[#F39C12]" />
            </div>
            <span className="flex items-center gap-1 text-sm text-[#F39C12]">
              <TrendingUp className="w-4 h-4" />
              Medium
            </span>
          </div>
          <p className="text-gray-600 text-sm mb-1">Water Waste Risk</p>
          <p className="text-3xl font-bold text-gray-900">6.8</p>
          <p className="text-xs text-gray-500 mt-2">Out of 10</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#E74C3C]/10 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-[#E74C3C]" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Active Alerts</p>
          <p className="text-3xl font-bold text-gray-900">3</p>
          <p className="text-xs text-gray-500 mt-2">2 high priority</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#2ECC71]/10 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-[#2ECC71]" />
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-1">Learning Status</p>
          <p className="text-3xl font-bold text-gray-900">62%</p>
          <p className="text-xs text-gray-500 mt-2">5 days remaining</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Consumption Trend */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-4">Consumption Trend vs Baseline</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={consumptionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="date" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="actual" 
                stroke="#0B5D5D" 
                strokeWidth={2}
                name="Actual"
                dot={{ fill: '#0B5D5D' }}
              />
              <Line 
                type="monotone" 
                dataKey="baseline" 
                stroke="#2ECC71" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Baseline"
                dot={{ fill: '#2ECC71' }}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-sm text-gray-600 mt-4">
            Water consumption in m³ over the last 7 days
          </p>
        </div>

        {/* Daily Anomalies */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-4">Daily Anomalies Detected</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={anomalyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="date" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Bar 
                dataKey="anomalies" 
                fill="#F39C12" 
                name="Anomalies"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-sm text-gray-600 mt-4">
            Number of consumption anomalies detected per day
          </p>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="mb-4">Recent Alerts</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 bg-[#E74C3C]/5 border-l-4 border-[#E74C3C] rounded">
            <AlertTriangle className="w-5 h-5 text-[#E74C3C] mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-gray-900">Possible Water Leak - Building A</p>
              <p className="text-sm text-gray-600 mt-1">
                Consumption is 52% higher than baseline during off-peak hours (2 AM - 6 AM)
              </p>
              <p className="text-xs text-gray-500 mt-2">Detected 2 hours ago</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-[#F39C12]/5 border-l-4 border-[#F39C12] rounded">
            <AlertTriangle className="w-5 h-5 text-[#F39C12] mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-gray-900">Inefficient Usage - Restroom 3rd Floor</p>
              <p className="text-sm text-gray-600 mt-1">
                Peak usage 34% above normal patterns. Consider checking for running fixtures.
              </p>
              <p className="text-xs text-gray-500 mt-2">Detected 5 hours ago</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-[#E74C3C]/5 border-l-4 border-[#E74C3C] rounded">
            <AlertTriangle className="w-5 h-5 text-[#E74C3C] mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-gray-900">Sustained High Consumption - Kitchen Area</p>
              <p className="text-sm text-gray-600 mt-1">
                Consumption has been elevated for 18 consecutive hours. Possible leak or valve issue.
              </p>
              <p className="text-xs text-gray-500 mt-2">Detected 1 day ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
