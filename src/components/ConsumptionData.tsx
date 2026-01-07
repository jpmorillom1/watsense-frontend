import React, { useState } from 'react';
import { Upload, Plus, Download, CheckCircle, AlertCircle, Calendar } from 'lucide-react';

export default function ConsumptionData() {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showManualEntry, setShowManualEntry] = useState(false);

  // Mock data
  const consumptionRecords = [
    { id: 1, date: '2026-01-07', time: '14:30', location: 'Building A', volume: 48.5, source: 'Sensor', status: 'validated' },
    { id: 2, date: '2026-01-07', time: '10:15', location: 'Building B', volume: 32.8, source: 'Manual', status: 'validated' },
    { id: 3, date: '2026-01-06', time: '18:45', location: 'Building A', volume: 65.2, source: 'Sensor', status: 'anomaly' },
    { id: 4, date: '2026-01-06', time: '12:30', location: 'Building C', volume: 28.4, source: 'Upload', status: 'validated' },
    { id: 5, date: '2026-01-06', time: '08:20', location: 'Building B', volume: 41.7, source: 'Sensor', status: 'validated' },
    { id: 6, date: '2026-01-05', time: '16:55', location: 'Building A', volume: 38.9, source: 'Manual', status: 'validated' },
    { id: 7, date: '2026-01-05', time: '11:10', location: 'Building C', volume: 45.3, source: 'Sensor', status: 'validated' },
    { id: 8, date: '2026-01-04', time: '15:40', location: 'Building B', volume: 52.1, source: 'Upload', status: 'anomaly' },
  ];

  return (
    <div className="space-y-6">
      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => setShowUploadModal(true)}
          className="flex items-center justify-center gap-2 bg-[#2ECC71] text-white px-6 py-3 rounded-lg hover:bg-[#27AE60] transition"
        >
          <Upload className="w-5 h-5" />
          Upload CSV
        </button>
        <button
          onClick={() => setShowManualEntry(true)}
          className="flex items-center justify-center gap-2 bg-[#0B5D5D] text-white px-6 py-3 rounded-lg hover:bg-[#094949] transition"
        >
          <Plus className="w-5 h-5" />
          Manual Entry
        </button>
        <button className="flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition">
          <Download className="w-5 h-5" />
          Export Data
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">Total Records</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">2,847</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">Last 7 Days</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">342</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">Validated</p>
          <p className="text-2xl font-bold text-[#2ECC71] mt-1">98.4%</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600">Data Sources</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">3</p>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Volume (m³)
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Source
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {consumptionRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-gray-900">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      {record.date} {record.time}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {record.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {record.volume}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#0B5D5D]/10 text-[#0B5D5D]">
                      {record.source}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {record.status === 'validated' ? (
                      <span className="inline-flex items-center gap-1 text-sm text-[#2ECC71]">
                        <CheckCircle className="w-4 h-4" />
                        Validated
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-sm text-[#F39C12]">
                        <AlertCircle className="w-4 h-4" />
                        Anomaly
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="mb-4">Upload Consumption Data</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 mb-2">Drop CSV file here or click to browse</p>
              <input type="file" accept=".csv" className="hidden" id="file-upload" />
              <label
                htmlFor="file-upload"
                className="inline-block bg-[#0B5D5D] text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-[#094949] transition"
              >
                Select File
              </label>
            </div>
            <div className="bg-[#F4F6F8] p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-600">
                <strong>CSV Format:</strong> date, time, location, volume
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowUploadModal(false)}
                className="flex-1 border-2 border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowUploadModal(false)}
                className="flex-1 bg-[#2ECC71] text-white px-4 py-2 rounded-lg hover:bg-[#27AE60] transition"
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manual Entry Modal */}
      {showManualEntry && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="mb-4">Manual Entry</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B5D5D]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                <input
                  type="time"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B5D5D]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B5D5D]">
                  <option>Building A</option>
                  <option>Building B</option>
                  <option>Building C</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Volume (m³)</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="0.0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B5D5D]"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowManualEntry(false)}
                className="flex-1 border-2 border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowManualEntry(false)}
                className="flex-1 bg-[#2ECC71] text-white px-4 py-2 rounded-lg hover:bg-[#27AE60] transition"
              >
                Save Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
