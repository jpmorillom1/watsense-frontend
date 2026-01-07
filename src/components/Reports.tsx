import React, { useState } from 'react';
import { FileText, Download, Calendar, Building, TrendingDown, Droplets, AlertTriangle, Leaf } from 'lucide-react';

export default function Reports() {
  const [reportPeriod, setReportPeriod] = useState('monthly');
  const [selectedLocation, setSelectedLocation] = useState('all');

  return (
    <div className="space-y-6">
      {/* Report Configuration */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="mb-4">Generate Report</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Report Period</label>
            <select
              value={reportPeriod}
              onChange={(e) => setReportPeriod(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B5D5D]"
            >
              <option value="weekly">Last 7 Days</option>
              <option value="monthly">Last 30 Days</option>
              <option value="quarterly">Last Quarter</option>
              <option value="yearly">Last Year</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B5D5D]"
            >
              <option value="all">All Locations</option>
              <option value="building-a">Building A</option>
              <option value="building-b">Building B</option>
              <option value="building-c">Building C</option>
              <option value="building-d">Building D</option>
              <option value="building-e">Building E</option>
              <option value="building-f">Building F</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Export Format</label>
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 bg-[#E74C3C] text-white px-4 py-2 rounded-lg hover:bg-[#C0392B] transition">
                <FileText className="w-4 h-4" />
                PDF
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 bg-[#2ECC71] text-white px-4 py-2 rounded-lg hover:bg-[#27AE60] transition">
                <Download className="w-4 h-4" />
                CSV
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Report Preview */}
      <div className="bg-white rounded-xl shadow-sm p-8">
        <div className="border-b border-gray-200 pb-6 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h2>Water Consumption Report</h2>
              <p className="text-gray-600 mt-2">Monthly Summary - December 2025</p>
              <p className="text-sm text-gray-500 mt-1">Generated on January 7, 2026</p>
            </div>
            <div className="flex items-center gap-2">
              <Droplets className="w-12 h-12 text-[#0B5D5D]" />
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="mb-8">
          <h3 className="mb-4">Executive Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-[#F4F6F8] rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Droplets className="w-5 h-5 text-[#0B5D5D]" />
                <p className="text-sm text-gray-600">Total Consumption</p>
              </div>
              <p className="text-2xl font-bold text-gray-900">3,847 m³</p>
              <p className="text-xs text-[#2ECC71] mt-1">↓ 8.2% vs last month</p>
            </div>

            <div className="p-4 bg-[#F4F6F8] rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="w-5 h-5 text-[#2ECC71]" />
                <p className="text-sm text-gray-600">Water Saved</p>
              </div>
              <p className="text-2xl font-bold text-[#2ECC71]">344 m³</p>
              <p className="text-xs text-gray-600 mt-1">Compared to baseline</p>
            </div>

            <div className="p-4 bg-[#F4F6F8] rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-[#F39C12]" />
                <p className="text-sm text-gray-600">Waste Detected</p>
              </div>
              <p className="text-2xl font-bold text-[#F39C12]">187 m³</p>
              <p className="text-xs text-gray-600 mt-1">From 8 incidents</p>
            </div>

            <div className="p-4 bg-[#F4F6F8] rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Leaf className="w-5 h-5 text-[#2ECC71]" />
                <p className="text-sm text-gray-600">CO₂ Saved</p>
              </div>
              <p className="text-2xl font-bold text-[#2ECC71]">142 kg</p>
              <p className="text-xs text-gray-600 mt-1">Environmental impact</p>
            </div>
          </div>
        </div>

        {/* Consumption Breakdown */}
        <div className="mb-8">
          <h3 className="mb-4">Consumption by Location</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <div className="flex-1 flex items-center gap-3">
                <Building className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Building D - Student Housing</span>
              </div>
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-[#0B5D5D] h-2 rounded-full" style={{ width: '42%' }}></div>
                </div>
              </div>
              <span className="text-sm font-semibold text-gray-900 w-20 text-right">1,615 m³</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1 flex items-center gap-3">
                <Building className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Building E - Sports Complex</span>
              </div>
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-[#0B5D5D] h-2 rounded-full" style={{ width: '35%' }}></div>
                </div>
              </div>
              <span className="text-sm font-semibold text-gray-900 w-20 text-right">1,346 m³</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1 flex items-center gap-3">
                <Building className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Building C - Cafeteria</span>
              </div>
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-[#F39C12] h-2 rounded-full" style={{ width: '14%' }}></div>
                </div>
              </div>
              <span className="text-sm font-semibold text-gray-900 w-20 text-right">539 m³</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1 flex items-center gap-3">
                <Building className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Building A - Main Office</span>
              </div>
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-[#2ECC71] h-2 rounded-full" style={{ width: '7%' }}></div>
                </div>
              </div>
              <span className="text-sm font-semibold text-gray-900 w-20 text-right">269 m³</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1 flex items-center gap-3">
                <Building className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Building B - Research Labs</span>
              </div>
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-[#2ECC71] h-2 rounded-full" style={{ width: '5%' }}></div>
                </div>
              </div>
              <span className="text-sm font-semibold text-gray-900 w-20 text-right">192 m³</span>
            </div>
          </div>
        </div>

        {/* Key Findings */}
        <div className="mb-8">
          <h3 className="mb-4">Key Findings</h3>
          <div className="space-y-3">
            <div className="p-4 bg-[#2ECC71]/10 border-l-4 border-[#2ECC71] rounded">
              <p className="font-semibold text-gray-900 mb-1">✓ Successful Efficiency Improvements</p>
              <p className="text-sm text-gray-600">
                Overall consumption decreased by 8.2% compared to last month, saving 344 m³ of water.
              </p>
            </div>

            <div className="p-4 bg-[#F39C12]/10 border-l-4 border-[#F39C12] rounded">
              <p className="font-semibold text-gray-900 mb-1">⚠ Building C Requires Attention</p>
              <p className="text-sm text-gray-600">
                Kitchen area shows 34% higher consumption than baseline. Possible equipment inefficiency or leak detected.
              </p>
            </div>

            <div className="p-4 bg-[#2ECC71]/10 border-l-4 border-[#2ECC71] rounded">
              <p className="font-semibold text-gray-900 mb-1">✓ Early Leak Detection Success</p>
              <p className="text-sm text-gray-600">
                System detected and alerted 3 potential leaks, preventing an estimated 89 m³ of water waste.
              </p>
            </div>
          </div>
        </div>

        {/* Environmental Impact */}
        <div className="mb-8">
          <h3 className="mb-4">Environmental Impact</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-[#2ECC71]/10 rounded-lg text-center">
              <Leaf className="w-8 h-8 text-[#2ECC71] mx-auto mb-2" />
              <p className="text-3xl font-bold text-[#2ECC71]">142 kg</p>
              <p className="text-sm text-gray-600 mt-1">CO₂ Emissions Saved</p>
            </div>
            <div className="p-4 bg-[#2ECC71]/10 rounded-lg text-center">
              <Droplets className="w-8 h-8 text-[#2ECC71] mx-auto mb-2" />
              <p className="text-3xl font-bold text-[#2ECC71]">344 m³</p>
              <p className="text-sm text-gray-600 mt-1">Water Conserved</p>
            </div>
            <div className="p-4 bg-[#2ECC71]/10 rounded-lg text-center">
              <TrendingDown className="w-8 h-8 text-[#2ECC71] mx-auto mb-2" />
              <p className="text-3xl font-bold text-[#2ECC71]">$847</p>
              <p className="text-sm text-gray-600 mt-1">Cost Savings</p>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div>
          <h3 className="mb-4">Recommendations</h3>
          <ol className="space-y-3 list-decimal list-inside">
            <li className="text-gray-700">
              <strong>Immediate:</strong> Inspect Building C kitchen area for equipment leaks or malfunctions
            </li>
            <li className="text-gray-700">
              <strong>Short-term:</strong> Install water-efficient fixtures in high-consumption areas
            </li>
            <li className="text-gray-700">
              <strong>Long-term:</strong> Consider implementing water recycling system for Building D and E
            </li>
            <li className="text-gray-700">
              <strong>Education:</strong> Launch water conservation awareness campaign for building occupants
            </li>
          </ol>
        </div>
      </div>

      {/* Previous Reports */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="mb-4">Previous Reports</h3>
        <div className="space-y-3">
          {[
            { month: 'November 2025', consumption: 4187, saved: 298 },
            { month: 'October 2025', consumption: 4512, saved: 156 },
            { month: 'September 2025', consumption: 4289, saved: 234 },
          ].map((report, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="font-medium text-gray-900">{report.month}</p>
                  <p className="text-sm text-gray-600">{report.consumption} m³ total consumption</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-[#2ECC71]">↓ {report.saved} m³ saved</span>
                <button className="text-[#0B5D5D] hover:underline text-sm">
                  View Report
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
