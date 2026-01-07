import React, { useState } from 'react';
import { AlertTriangle, Filter, CheckCircle, XCircle } from 'lucide-react';

export default function Alerts() {
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  // Mock data
  const alerts = [
    {
      id: 1,
      severity: 'high',
      title: 'Possible Water Leak - Building A',
      description: 'Consumption is 52% higher than baseline during off-peak hours (2 AM - 6 AM). This pattern is consistent with a continuous leak.',
      comparison: 'Expected: 12.4 m³ | Actual: 18.8 m³',
      recommendation: 'Inspect plumbing system in Building A, particularly restrooms and utility areas. Check for running toilets or dripping faucets.',
      location: 'Building A',
      timestamp: '2 hours ago',
      status: 'active',
    },
    {
      id: 2,
      severity: 'medium',
      title: 'Inefficient Usage - Restroom 3rd Floor',
      description: 'Peak usage is 34% above normal patterns during business hours.',
      comparison: 'Expected: 8.2 m³ | Actual: 11.0 m³',
      recommendation: 'Consider checking for running fixtures or educating building occupants about water conservation.',
      location: 'Building B - 3rd Floor',
      timestamp: '5 hours ago',
      status: 'active',
    },
    {
      id: 3,
      severity: 'high',
      title: 'Sustained High Consumption - Kitchen Area',
      description: 'Consumption has been elevated for 18 consecutive hours, significantly above baseline.',
      comparison: 'Expected: 15.5 m³ | Actual: 28.7 m³',
      recommendation: 'Immediate inspection recommended. Possible valve issue or equipment malfunction in kitchen area.',
      location: 'Building C - Kitchen',
      timestamp: '1 day ago',
      status: 'active',
    },
    {
      id: 4,
      severity: 'low',
      title: 'Minor Consumption Spike',
      description: 'Brief spike in water usage detected, 18% above baseline.',
      comparison: 'Expected: 22.0 m³ | Actual: 26.0 m³',
      recommendation: 'Monitor for recurring patterns. May be related to scheduled cleaning or maintenance.',
      location: 'Building A',
      timestamp: '2 days ago',
      status: 'resolved',
    },
    {
      id: 5,
      severity: 'medium',
      title: 'Unusual Night-time Usage',
      description: 'Unexpected water consumption between 11 PM and 3 AM.',
      comparison: 'Expected: 2.1 m³ | Actual: 5.8 m³',
      recommendation: 'Verify if usage is authorized. Check irrigation systems and security regarding after-hours access.',
      location: 'Building B',
      timestamp: '3 days ago',
      status: 'resolved',
    },
  ];

  const filteredAlerts = filterSeverity === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.severity === filterSeverity);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-[#E74C3C]/5 border-[#E74C3C] text-[#E74C3C]';
      case 'medium':
        return 'bg-[#F39C12]/5 border-[#F39C12] text-[#F39C12]';
      case 'low':
        return 'bg-[#95A5A6]/5 border-[#95A5A6] text-[#95A5A6]';
      default:
        return 'bg-gray-100 border-gray-400 text-gray-600';
    }
  };

  const getSeverityBadge = (severity: string) => {
    const baseClass = "px-3 py-1 rounded-full text-xs font-semibold uppercase";
    switch (severity) {
      case 'high':
        return `${baseClass} bg-[#E74C3C] text-white`;
      case 'medium':
        return `${baseClass} bg-[#F39C12] text-white`;
      case 'low':
        return `${baseClass} bg-[#95A5A6] text-white`;
      default:
        return `${baseClass} bg-gray-400 text-white`;
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-[#E74C3C]">
          <p className="text-sm text-gray-600">High Priority</p>
          <p className="text-3xl font-bold text-[#E74C3C] mt-1">2</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-[#F39C12]">
          <p className="text-sm text-gray-600">Medium Priority</p>
          <p className="text-3xl font-bold text-[#F39C12] mt-1">2</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-[#95A5A6]">
          <p className="text-sm text-gray-600">Low Priority</p>
          <p className="text-3xl font-bold text-[#95A5A6] mt-1">1</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-[#2ECC71]">
          <p className="text-sm text-gray-600">Resolved (7 days)</p>
          <p className="text-3xl font-bold text-[#2ECC71] mt-1">12</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex items-center gap-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Filter by severity:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setFilterSeverity('all')}
              className={`px-4 py-2 rounded-lg text-sm transition ${
                filterSeverity === 'all'
                  ? 'bg-[#0B5D5D] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterSeverity('high')}
              className={`px-4 py-2 rounded-lg text-sm transition ${
                filterSeverity === 'high'
                  ? 'bg-[#E74C3C] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              High
            </button>
            <button
              onClick={() => setFilterSeverity('medium')}
              className={`px-4 py-2 rounded-lg text-sm transition ${
                filterSeverity === 'medium'
                  ? 'bg-[#F39C12] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Medium
            </button>
            <button
              onClick={() => setFilterSeverity('low')}
              className={`px-4 py-2 rounded-lg text-sm transition ${
                filterSeverity === 'low'
                  ? 'bg-[#95A5A6] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Low
            </button>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.map((alert) => (
          <div
            key={alert.id}
            className={`bg-white rounded-xl shadow-sm border-l-4 overflow-hidden ${getSeverityColor(alert.severity)}`}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className={`w-6 h-6 mt-1 ${alert.severity === 'high' ? 'text-[#E74C3C]' : alert.severity === 'medium' ? 'text-[#F39C12]' : 'text-[#95A5A6]'}`} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{alert.title}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <span>{alert.location}</span>
                      <span>•</span>
                      <span>{alert.timestamp}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={getSeverityBadge(alert.severity)}>
                    {alert.severity}
                  </span>
                  {alert.status === 'resolved' ? (
                    <span className="flex items-center gap-1 px-3 py-1 bg-[#2ECC71] text-white rounded-full text-xs font-semibold">
                      <CheckCircle className="w-3 h-3" />
                      Resolved
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-xs font-semibold">
                      Active
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-3 pl-9">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Detected Pattern:</p>
                  <p className="text-sm text-gray-600">{alert.description}</p>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-gray-700 mb-1">Comparison to Baseline:</p>
                  <p className="text-sm text-gray-900 font-mono">{alert.comparison}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Recommended Action:</p>
                  <p className="text-sm text-gray-600">{alert.recommendation}</p>
                </div>

                {alert.status === 'active' && (
                  <div className="flex gap-3 pt-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#2ECC71] text-white rounded-lg hover:bg-[#27AE60] transition text-sm">
                      <CheckCircle className="w-4 h-4" />
                      Mark as Resolved
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition text-sm">
                      <XCircle className="w-4 h-4" />
                      Dismiss
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
