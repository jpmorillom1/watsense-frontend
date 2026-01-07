import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Droplet, AlertTriangle, TrendingDown, CheckCircle, ArrowRight, Zap, Building, Home } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Droplet className="w-8 h-8 text-[#0B5D5D]" />
            <span className="text-xl font-bold text-[#0B5D5D]">AquaGuard</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-gray-600 hover:text-[#0B5D5D]">How It Works</a>
            <a href="#who" className="text-gray-600 hover:text-[#0B5D5D]">Who Is It For</a>
            <a href="#impact" className="text-gray-600 hover:text-[#0B5D5D]">Impact</a>
            <button 
              onClick={() => navigate('/login')}
              className="text-[#0B5D5D] hover:text-[#094949]"
            >
              Login
            </button>
            <button 
              onClick={() => navigate('/register')}
              className="bg-[#2ECC71] text-white px-6 py-2 rounded-lg hover:bg-[#27AE60] transition"
            >
              Get Started
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="mb-6">Detect Water Waste Before It Becomes a Problem</h1>
            <p className="text-xl text-gray-600 mb-8">
              An AI-powered platform that learns water usage patterns and detects inefficiencies and leaks in real time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate('/register')}
                className="bg-[#2ECC71] text-white px-8 py-4 rounded-lg hover:bg-[#27AE60] transition flex items-center justify-center gap-2"
              >
                Get Started <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-[#0B5D5D] text-[#0B5D5D] px-8 py-4 rounded-lg hover:bg-[#0B5D5D] hover:text-white transition"
              >
                How It Works
              </button>
            </div>
          </div>
          <div className="relative">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1516344301847-92e6c9ff876f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGJ1aWxkaW5nJTIwaXNvbWV0cmljfGVufDF8fHx8MTc2Nzc1NDA4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Smart Building Technology"
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-[#F4F6F8] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12">Water Waste Is Often Invisible</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <AlertTriangle className="w-12 h-12 text-[#E74C3C] mb-4" />
              <h3 className="mb-3">Hidden Leaks</h3>
              <p className="text-gray-600">
                Small leaks go unnoticed for months, wasting thousands of liters and increasing costs.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <TrendingDown className="w-12 h-12 text-[#F39C12] mb-4" />
              <h3 className="mb-3">Inefficient Patterns</h3>
              <p className="text-gray-600">
                Consumption spikes and inefficiencies are hard to spot without baseline comparison.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <Zap className="w-12 h-12 text-[#95A5A6] mb-4" />
              <h3 className="mb-3">Lack of Insights</h3>
              <p className="text-gray-600">
                Raw data doesn't tell you what's wrong or how to fix it without intelligent analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="how-it-works" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12">From Consumption Data to Smart Decisions</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0B5D5D] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
              <h3 className="mb-2">Collect Data</h3>
              <p className="text-gray-600 text-sm">Upload consumption data or connect sensors</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0B5D5D] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
              <h3 className="mb-2">Build Baseline</h3>
              <p className="text-gray-600 text-sm">AI learns your normal usage patterns</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0B5D5D] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
              <h3 className="mb-2">Detect Anomalies</h3>
              <p className="text-gray-600 text-sm">Adaptive thresholds catch irregularities</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#2ECC71] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">4</div>
              <h3 className="mb-2">Get Alerts</h3>
              <p className="text-gray-600 text-sm">Actionable recommendations delivered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section id="impact" className="bg-[#0B5D5D] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-white">Proven Environmental Impact</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-[#2ECC71] mb-2">32%</div>
              <div className="text-xl">Average Water Saved</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#2ECC71] mb-2">94%</div>
              <div className="text-xl">Early Leak Detection</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#2ECC71] mb-2">28%</div>
              <div className="text-xl">Cost Reduction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Is It For */}
      <section id="who" className="py-16 bg-[#F4F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12">Who Is It For</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <Home className="w-12 h-12 text-[#0B5D5D] mx-auto mb-4" />
              <h3 className="mb-2">Households</h3>
              <p className="text-gray-600 text-sm">Monitor family consumption and reduce bills</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <Building className="w-12 h-12 text-[#0B5D5D] mx-auto mb-4" />
              <h3 className="mb-2">Universities</h3>
              <p className="text-gray-600 text-sm">Campus-wide water management</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <Building className="w-12 h-12 text-[#0B5D5D] mx-auto mb-4" />
              <h3 className="mb-2">Public Buildings</h3>
              <p className="text-gray-600 text-sm">Municipal infrastructure monitoring</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <Building className="w-12 h-12 text-[#0B5D5D] mx-auto mb-4" />
              <h3 className="mb-2">Small Business</h3>
              <p className="text-gray-600 text-sm">Reduce operational costs</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Start Monitoring Water. Start Protecting the Future.</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join the movement towards sustainable water consumption. Get started today.
          </p>
          <button 
            onClick={() => navigate('/register')}
            className="bg-[#2ECC71] text-white px-12 py-4 rounded-lg hover:bg-[#27AE60] transition text-lg"
          >
            Create an Account
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B5D5D] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Droplet className="w-6 h-6" />
                <span className="font-bold">AquaGuard</span>
              </div>
              <p className="text-sm text-gray-300">
                AI-powered water monitoring for a sustainable future.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">How It Works</a></li>
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Sustainability Mission</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">Documentation</a></li>
                <li><a href="#" className="hover:text-white">GitHub</a></li>
                <li><a href="#" className="hover:text-white">Research</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#0B5D5D]/30 mt-8 pt-8 text-center text-sm text-gray-300">
            © 2026 AquaGuard. Built for environmental innovation.
          </div>
        </div>
      </footer>
    </div>
  );
}
