import React from 'react';
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Brain, TrendingUp, CheckCircle, Info, Calendar } from 'lucide-react';

export default function Analysis() {
  // Mock data for baseline vs actual
  const baselineData = [
    { hour: '00:00', baseline: 15, actual: 14, upperThreshold: 18, lowerThreshold: 12 },
    { hour: '03:00', baseline: 12, actual: 22, upperThreshold: 15, lowerThreshold: 9 },
    { hour: '06:00', baseline: 25, actual: 24, upperThreshold: 30, lowerThreshold: 20 },
    { hour: '09:00', baseline: 45, actual: 48, upperThreshold: 54, lowerThreshold: 36 },
    { hour: '12:00', baseline: 52, actual: 50, upperThreshold: 62, lowerThreshold: 42 },
    { hour: '15:00', baseline: 38, actual: 40, upperThreshold: 46, lowerThreshold: 30 },
    { hour: '18:00', baseline: 28, actual: 26, upperThreshold: 34, lowerThreshold: 22 },
    { hour: '21:00', baseline: 20, actual: 19, upperThreshold: 24, lowerThreshold: 16 },
  ];

  // Model training progress data
  const trainingData = [
    { day: 'Day 1', accuracy: 45 },
    { day: 'Day 2', accuracy: 58 },
    { day: 'Day 3', accuracy: 67 },
    { day: 'Day 4', accuracy: 74 },
    { day: 'Day 5', accuracy: 78 },
    { day: 'Day 6', accuracy: 81 },
    { day: 'Day 7', accuracy: 84 },
    { day: 'Day 8', accuracy: 86 },
    { day: 'Day 9', accuracy: 88 },
    { day: 'Day 10', accuracy: 89 },
  ];

  return (
    <div className="space-y-6">
      {/* Model Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-3 mb-2">
            <Brain className="w-5 h-5 text-[#0B5D5D]" />
            <p className="text-sm text-gray-600">Model Confidence</p>
          </div>
          <p className="text-3xl font-bold text-gray-900">89%</p>
          <p className="text-xs text-gray-500 mt-1">Excellent</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-5 h-5 text-[#2ECC71]" />
            <p className="text-sm text-gray-600">Training Days</p>
          </div>
          <p className="text-3xl font-bold text-gray-900">10</p>
          <p className="text-xs text-gray-500 mt-1">of 10 recommended</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-[#2ECC71]" />
            <p className="text-sm text-gray-600">Patterns Learned</p>
          </div>
          <p className="text-3xl font-bold text-gray-900">847</p>
          <p className="text-xs text-gray-500 mt-1">Consumption patterns</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="w-5 h-5 text-[#2ECC71]" />
            <p className="text-sm text-gray-600">Last Updated</p>
          </div>
          <p className="text-lg font-bold text-gray-900">2 hours ago</p>
          <p className="text-xs text-gray-500 mt-1">Auto-update enabled</p>
        </div>
      </div>

      {/* Baseline Curve with Adaptive Thresholds */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="mb-2">Baseline Pattern with Adaptive Thresholds</h3>
            <p className="text-sm text-gray-600">
              The gray band represents dynamic thresholds that adapt to your usage patterns
            </p>
          </div>
          <button className="flex items-center gap-2 text-sm text-[#0B5D5D] hover:underline">
            <Info className="w-4 h-4" />
            How it works
          </button>
        </div>

        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={baselineData}>
            <defs>
              <linearGradient id="thresholdGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0B5D5D" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#0B5D5D" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="hour" stroke="#6B7280" />
            <YAxis stroke="#6B7280" label={{ value: 'Water (m³)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            
            {/* Threshold band */}
            <Area 
              type="monotone" 
              dataKey="upperThreshold" 
              stroke="none"
              fill="url(#thresholdGradient)"
              name="Upper Threshold"
            />
            <Area 
              type="monotone" 
              dataKey="lowerThreshold" 
              stroke="none"
              fill="url(#thresholdGradient)"
              name="Lower Threshold"
            />
            
            {/* Baseline and actual lines */}
            <Line 
              type="monotone" 
              dataKey="baseline" 
              stroke="#2ECC71" 
              strokeWidth={3}
              name="Baseline Pattern"
              dot={{ fill: '#2ECC71', r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="actual" 
              stroke="#0B5D5D" 
              strokeWidth={2}
              name="Actual Consumption"
              dot={{ fill: '#0B5D5D', r: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>

        <div className="mt-4 p-4 bg-[#F4F6F8] rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>What you're seeing:</strong> The green line shows your learned baseline pattern. 
            The dark teal line is actual consumption. When actual usage goes outside the gray band, 
            the system generates an alert.
          </p>
        </div>
      </div>

      {/* Model Training Progress */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="mb-4">Model Training Progress</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trainingData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="day" stroke="#6B7280" />
            <YAxis stroke="#6B7280" domain={[0, 100]} label={{ value: 'Accuracy (%)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="accuracy" 
              stroke="#2ECC71" 
              strokeWidth={3}
              dot={{ fill: '#2ECC71', r: 5 }}
              name="Model Accuracy"
            />
          </LineChart>
        </ResponsiveContainer>
        <p className="text-sm text-gray-600 mt-4">
          The AI model continuously improves as it learns from more data. Current accuracy: <strong>89%</strong>
        </p>
      </div>

      {/* Model Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Detected Patterns */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-4">Detected Patterns</h3>
          <div className="space-y-4">
            <div className="p-4 bg-[#2ECC71]/10 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#2ECC71] mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">Morning Peak Usage</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Consistent spike between 8-10 AM on weekdays
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#2ECC71]/10 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#2ECC71] mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">Weekend Reduction</p>
                  <p className="text-sm text-gray-600 mt-1">
                    40% lower consumption on Saturdays and Sundays
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#2ECC71]/10 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#2ECC71] mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">Low Night-time Use</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Minimal consumption between 11 PM - 6 AM
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#F39C12]/10 rounded-lg">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#F39C12] mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">Unusual Weekday Variation</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Wednesday shows 18% higher usage than other weekdays
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Transparency */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-4">How the AI Works</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-[#0B5D5D] text-white rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <h4 className="font-semibold text-gray-900">Data Collection</h4>
              </div>
              <p className="text-sm text-gray-600 pl-10">
                Continuous monitoring of water consumption across all locations and time periods.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-[#0B5D5D] text-white rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <h4 className="font-semibold text-gray-900">Pattern Learning</h4>
              </div>
              <p className="text-sm text-gray-600 pl-10">
                Machine learning algorithms identify normal usage patterns based on time, day, season, and location.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-[#0B5D5D] text-white rounded-full flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <h4 className="font-semibold text-gray-900">Adaptive Thresholds</h4>
              </div>
              <p className="text-sm text-gray-600 pl-10">
                Dynamic boundaries adjust automatically to account for seasonal changes and usage evolution.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-[#2ECC71] text-white rounded-full flex items-center justify-center text-sm font-bold">
                  4
                </div>
                <h4 className="font-semibold text-gray-900">Anomaly Detection</h4>
              </div>
              <p className="text-sm text-gray-600 pl-10">
                Real-time comparison triggers alerts when consumption deviates significantly from expected patterns.
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-[#F4F6F8] rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Privacy Note:</strong> All analysis is performed on aggregated consumption data. 
              No personal information is used or stored.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
