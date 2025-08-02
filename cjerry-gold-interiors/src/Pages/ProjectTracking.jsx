import React, { useState } from 'react';
import { Search, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
const ProjectTracking = () => {
  const [serviceNumber, setServiceNumber] = useState('');
  const [projectData, setProjectData] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    // Mock project data
    setProjectData({
      serviceNumber: serviceNumber,
      customerName: 'Amit Sharma',
      projectType: 'Modular Kitchen',
      startDate: '2024-01-15',
      expectedCompletion: '2024-02-15',
      status: 'In Progress',
      currentStage: 'Manufacturing',
      progress: 60,
      stages: [
        { id: 1, name: 'Consultation', status: 'completed', date: '2024-01-15' },
        { id: 2, name: 'Design Approval', status: 'completed', date: '2024-01-20' },
        { id: 3, name: 'Manufacturing', status: 'current', date: '2024-01-25' },
        { id: 4, name: 'Installation', status: 'upcoming', date: '2024-02-10' },
        { id: 5, name: 'Final Delivery', status: 'upcoming', date: '2024-02-15' }
      ],
      updates: [
        {
          id: 1,
          date: '2024-01-25',
          title: 'Manufacturing Started',
          description: 'Kitchen modules manufacturing has begun at our facility.',
          images: ['https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=300']
        },
        {
          id: 2,
          date: '2024-01-20',
          title: 'Design Approved',
          description: 'Final design approved by customer. Manufacturing will begin soon.',
          images: []
        },
        {
          id: 3,
          date: '2024-01-15',
          title: 'Project Initiated',
          description: 'Initial consultation completed and project officially started.',
          images: []
        }
      ]
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'current':
        return <Clock className="w-5 h-5 text-orange-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'current':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="py-32 bg-[#FDFBD4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Track Your Project
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated on your project's progress. Enter your service number to view real-time updates, images, and timeline.
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12 max-w-2xl mx-auto">
          <form onSubmit={handleSearch} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Service Number
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={serviceNumber}
                  onChange={(e) => setServiceNumber(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Enter your service number (e.g., CG24001234)"
                  required
                />
                <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
              </div>
            </div>
            
            <button
              type="submit"
              className="w-full bg-red-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              Track Project
            </button>
          </form>
        </div>

        {/* Project Details */}
        {projectData && (
          <div className="space-y-8">
            {/* Project Overview */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Customer Name</h3>
                  <p className="text-lg font-semibold text-gray-900">{projectData.customerName}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Project Type</h3>
                  <p className="text-lg font-semibold text-gray-900">{projectData.projectType}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Start Date</h3>
                  <p className="text-lg font-semibold text-gray-900">{projectData.startDate}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Expected Completion</h3>
                  <p className="text-lg font-semibold text-gray-900">{projectData.expectedCompletion}</p>
                </div>
              </div>
              
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-500">Progress</h3>
                  <span className="text-sm font-semibold text-gray-900">{projectData.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-red-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${projectData.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Project Timeline */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Project Timeline</h2>
              
              <div className="space-y-6">
                {projectData.stages.map((stage, index) => (
                  <div key={stage.id} className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      {getStatusIcon(stage.status)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-900">{stage.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(stage.status)}`}>
                          {stage.status.charAt(0).toUpperCase() + stage.status.slice(1)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        <Calendar className="w-4 h-4 inline mr-1" />
                        {stage.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Updates */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Updates</h2>
              
              <div className="space-y-6">
                {projectData.updates.map((update) => (
                  <div key={update.id} className="border-l-4 border-red-500 pl-6 pb-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{update.title}</h3>
                      <span className="text-sm text-gray-500">{update.date}</span>
                    </div>
                    <p className="text-gray-600 mb-4">{update.description}</p>
                    
                    {update.images && update.images.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {update.images.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`Update ${update.id} - ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Help Section */}
        <div className="mt-16  bg-gradient-to-r from-gray-900 to-red-800  rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Need Help?</h3>
          <p className="text-lg mb-6 opacity-90">
            Can't find your service number or have questions about your project?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/services">
            <button className="bg-gradient-to-br from-white to-gray text-white px-8 py-3 rounded-2xl font-medium hover:bg-yellow-600 transition-all duration-200 transform hover:scale-105">
              Contact Support
            </button>
           </Link>
              <a
              href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      // className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                    >
            <button className="bg-gradient-to-br from-white to-gray text-white px-8 py-3 rounded-2xl font-medium hover:bg-yellow-600 transition-all duration-200 transform hover:scale-105">
                               
                      
                     
                  
                    Whatsapp
            </button>
              </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectTracking;