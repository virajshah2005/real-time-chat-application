import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, AlertCircle, XCircle, Clock, Wifi, Server, Database, Globe, Users, Activity } from 'lucide-react';
import Navigation from './Navigation';
import Footer from './Footer';

const Status = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');

  const timeframes = [
    { id: '1h', label: '1 Hour' },
    { id: '24h', label: '24 Hours' },
    { id: '7d', label: '7 Days' },
    { id: '30d', label: '30 Days' }
  ];

  const services = [
    {
      name: 'ChatApp Web',
      status: 'operational',
      uptime: '99.99%',
      responseTime: '45ms',
      lastIncident: 'None',
      icon: Globe
    },
    {
      name: 'Voice & Video',
      status: 'operational',
      uptime: '99.95%',
      responseTime: '120ms',
      lastIncident: 'None',
      icon: Users
    },
    {
      name: 'File Sharing',
      status: 'operational',
      uptime: '99.98%',
      responseTime: '85ms',
      lastIncident: 'None',
      icon: Server
    },
    {
      name: 'Database',
      status: 'operational',
      uptime: '99.99%',
      responseTime: '12ms',
      lastIncident: 'None',
      icon: Database
    },
    {
      name: 'API Services',
      status: 'operational',
      uptime: '99.97%',
      responseTime: '65ms',
      lastIncident: 'None',
      icon: Activity
    },
    {
      name: 'Push Notifications',
      status: 'operational',
      uptime: '99.96%',
      responseTime: '95ms',
      lastIncident: 'None',
      icon: Wifi
    }
  ];

  const incidents = [
    {
      id: 1,
      title: 'Scheduled Maintenance - Voice Services',
      status: 'resolved',
      date: '2024-01-15',
      description: 'Routine maintenance completed successfully. All voice services are now fully operational.',
      duration: '2 hours',
      impact: 'minor'
    },
    {
      id: 2,
      title: 'Database Performance Optimization',
      status: 'resolved',
      date: '2024-01-10',
      description: 'Database performance improvements completed. Response times improved by 15%.',
      duration: '1 hour',
      impact: 'none'
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'operational':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'degraded':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case 'outage':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational':
        return 'text-green-500';
      case 'degraded':
        return 'text-yellow-500';
      case 'outage':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <Navigation />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
            alt="Status Background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              System Status
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Real-time status of ChatApp services. We're committed to providing reliable service and transparent communication.
            </p>
            
            {/* Overall Status */}
            <div className="bg-green-900 bg-opacity-50 rounded-xl p-8 max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <CheckCircle className="h-8 w-8 text-green-400" />
                <span className="text-2xl font-bold text-white">All Systems Operational</span>
              </div>
              <p className="text-gray-300">All ChatApp services are running normally</p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeframe Selector */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex justify-center space-x-4">
          {timeframes.map((timeframe) => (
            <button
              key={timeframe.id}
              onClick={() => setSelectedTimeframe(timeframe.id)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedTimeframe === timeframe.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {timeframe.label}
            </button>
          ))}
        </div>
      </div>

      {/* Services Status */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Service Status</h2>
          <p className="text-gray-300">Current status of all ChatApp services</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <service.icon className="h-6 w-6 text-purple-400" />
                  <h3 className="text-lg font-semibold text-white">{service.name}</h3>
                </div>
                {getStatusIcon(service.status)}
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Status:</span>
                  <span className={getStatusColor(service.status)}>Operational</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Uptime:</span>
                  <span className="text-white">{service.uptime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Response Time:</span>
                  <span className="text-white">{service.responseTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Last Incident:</span>
                  <span className="text-white">{service.lastIncident}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Historical Incidents */}
      <div className="bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Recent Incidents</h2>
            <p className="text-gray-300">Past incidents and their resolutions</p>
          </div>

          <div className="space-y-6">
            {incidents.map((incident) => (
              <div key={incident.id} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{incident.title}</h3>
                    <p className="text-gray-400">{incident.description}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-green-500 font-medium">Resolved</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-gray-400">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>{incident.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Activity className="h-4 w-4" />
                    <span>Duration: {incident.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="h-4 w-4" />
                    <span>Impact: {incident.impact}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Performance Metrics</h2>
          <p className="text-gray-300">Key performance indicators for the last 30 days</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">99.99%</h3>
            <p className="text-gray-400">Overall Uptime</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Activity className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">45ms</h3>
            <p className="text-gray-400">Average Response Time</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">150M+</h3>
            <p className="text-gray-400">Active Users</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Server className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">0</h3>
            <p className="text-gray-400">Active Incidents</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Status; 