import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Clock, DollarSign, Users, Briefcase, Heart, Star, ArrowRight } from 'lucide-react';
import Navigation from './Navigation';
import Footer from './Footer';

const Jobs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const departments = [
    { id: 'all', name: 'All Departments' },
    { id: 'engineering', name: 'Engineering' },
    { id: 'design', name: 'Design' },
    { id: 'product', name: 'Product' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'sales', name: 'Sales' },
    { id: 'hr', name: 'Human Resources' }
  ];

  const jobs = [
    {
      id: 1,
      title: 'Senior Frontend Engineer',
      department: 'engineering',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120,000 - $180,000',
      experience: '5+ years',
      description: 'Build the next generation of real-time communication features using React, TypeScript, and WebRTC.',
      requirements: ['React/TypeScript', 'WebRTC', 'Real-time systems', 'Team leadership'],
      posted: '2 days ago',
      applicants: 45
    },
    {
      id: 2,
      title: 'UX/UI Designer',
      department: 'design',
      location: 'Remote',
      type: 'Full-time',
      salary: '$90,000 - $130,000',
      experience: '3+ years',
      description: 'Create beautiful, intuitive interfaces that millions of users love and use every day.',
      requirements: ['Figma', 'User research', 'Prototyping', 'Design systems'],
      posted: '1 week ago',
      applicants: 32
    },
    {
      id: 3,
      title: 'Product Manager',
      department: 'product',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$110,000 - $160,000',
      experience: '4+ years',
      description: 'Drive product strategy and execution for our core communication features.',
      requirements: ['Product strategy', 'Data analysis', 'User research', 'Agile methodology'],
      posted: '3 days ago',
      applicants: 28
    },
    {
      id: 4,
      title: 'Backend Engineer',
      department: 'engineering',
      location: 'Austin, TX',
      type: 'Full-time',
      salary: '$100,000 - $150,000',
      experience: '4+ years',
      description: 'Scale our infrastructure to handle millions of concurrent users and real-time data.',
      requirements: ['Node.js', 'PostgreSQL', 'Redis', 'Microservices'],
      posted: '5 days ago',
      applicants: 38
    },
    {
      id: 5,
      title: 'Marketing Manager',
      department: 'marketing',
      location: 'Los Angeles, CA',
      type: 'Full-time',
      salary: '$80,000 - $120,000',
      experience: '3+ years',
      description: 'Develop and execute marketing campaigns that drive user growth and engagement.',
      requirements: ['Digital marketing', 'Analytics', 'Content strategy', 'Growth hacking'],
      posted: '1 week ago',
      applicants: 25
    },
    {
      id: 6,
      title: 'Sales Representative',
      department: 'sales',
      location: 'Chicago, IL',
      type: 'Full-time',
      salary: '$60,000 - $90,000 + Commission',
      experience: '2+ years',
      description: 'Help businesses discover how ChatApp can transform their team communication.',
      requirements: ['B2B sales', 'CRM systems', 'Presentation skills', 'Relationship building'],
      posted: '2 weeks ago',
      applicants: 42
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health, dental, and vision coverage for you and your family.'
    },
    {
      icon: Clock,
      title: 'Flexible Work',
      description: 'Remote-first culture with flexible hours and unlimited PTO.'
    },
    {
      icon: DollarSign,
      title: 'Competitive Pay',
      description: 'Top-tier compensation with equity and performance bonuses.'
    },
    {
      icon: Users,
      title: 'Growth & Learning',
      description: 'Professional development budget and learning opportunities.'
    }
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || job.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <Navigation />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" 
            alt="Jobs Hero"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Join Our Team
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Help us build the future of human connection. We're looking for passionate individuals who want to make a difference in how people communicate and connect.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search jobs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Department Filter */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap justify-center gap-4">
          {departments.map((dept) => (
            <button
              key={dept.id}
              onClick={() => setSelectedDepartment(dept.id)}
              className={`px-6 py-2 rounded-full transition-colors ${
                selectedDepartment === dept.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {dept.name}
            </button>
          ))}
        </div>
      </div>

      {/* Job Listings */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Open Positions</h2>
          <p className="text-gray-300">Found {filteredJobs.length} positions</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredJobs.map((job) => (
            <div key={job.id} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">{job.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{job.type}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="h-4 w-4" />
                      <span>{job.salary}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-gray-400 hover:text-red-500 cursor-pointer transition-colors" />
                  <span className="text-sm text-gray-400">{job.applicants} applicants</span>
                </div>
              </div>
              
              <p className="text-gray-300 mb-4">{job.description}</p>
              
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-white mb-2">Requirements:</h4>
                <div className="flex flex-wrap gap-2">
                  {job.requirements.map((req, index) => (
                    <span key={index} className="px-3 py-1 bg-gray-700 text-gray-300 text-sm rounded-full">
                      {req}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span>Experience: {job.experience}</span>
                  <span>Posted: {job.posted}</span>
                </div>
                <button className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">
                  <span>Apply Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Why Work at ChatApp?</h2>
            <p className="text-gray-300">We take care of our team with comprehensive benefits and a supportive culture</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Culture Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Our Culture</h2>
            <p className="text-lg text-gray-300 mb-6">
              At ChatApp, we believe that great products are built by great teams. We foster a culture of collaboration, innovation, and continuous learning.
            </p>
            <p className="text-lg text-gray-300 mb-8">
              Our team is diverse, inclusive, and passionate about making the world a more connected place. We value creativity, empathy, and the courage to try new things.
            </p>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-400" />
                <span className="text-white font-semibold">4.9/5 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-purple-400" />
                <span className="text-white font-semibold">500+ Employees</span>
              </div>
            </div>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
              alt="Team Culture"
              className="rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Don't See the Right Role?</h2>
          <p className="text-xl text-gray-300 mb-8">
            We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
              Submit Application
            </button>
            <Link
              to="/about"
              className="bg-transparent border border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Jobs; 