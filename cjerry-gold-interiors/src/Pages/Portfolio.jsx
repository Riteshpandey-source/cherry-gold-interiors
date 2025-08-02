import React, { useState } from 'react';
import { Filter, Eye, ExternalLink, X, Calendar, MapPin, DollarSign, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'kitchen', name: 'Kitchen' },
    { id: 'living-room', name: 'Living Room' },
    { id: 'bedroom', name: 'Bedroom' },
    { id: 'wardrobe', name: 'Wardrobe' },
    { id: 'office', name: 'Office' },
    { id: 'complete-home', name: 'Complete Home' }
  ];

  const projects = [
    {
      id: 1,
      title: 'Modern Modular Kitchen',
      category: 'kitchen',
      location: 'Kolkata',
      image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Contemporary L-shaped kitchen with island and premium appliances',
      completionTime: '3 weeks',
      budget: '₹4,50,000',
      detailedDescription: 'This modern modular kitchen features a sleek L-shaped design with a central island for additional workspace. The kitchen includes premium German hardware, soft-close hinges, and pull-out drawers for maximum storage efficiency. The countertop is made of premium granite with a polished finish.',
      features: ['Soft-close hinges', 'Pull-out drawers', 'Premium granite countertop', 'Under-cabinet LED lighting', 'Modular storage solutions', 'Premium German hardware'],
      materials: ['Marine plywood', 'Granite countertop', 'Stainless steel hardware', 'LED strip lights'],
      gallery: [
        'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    {
      id: 2,
      title: 'Luxury Living Room',
      category: 'living-room',
      location: 'Kolkata',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Elegant living space with custom TV unit and ambient lighting',
      completionTime: '4 weeks',
      budget: '₹3,20,000',
      detailedDescription: 'A luxurious living room transformation featuring a custom-designed TV unit with integrated storage and ambient lighting. The space includes premium furniture, coordinated color schemes, and modern lighting solutions.',
      features: ['Custom TV unit', 'Ambient lighting', 'Premium furniture', 'Coordinated decor', 'Storage solutions'],
      materials: ['Engineered wood', 'LED lighting', 'Premium fabric', 'Glass elements'],
      gallery: [
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    {
      id: 3,
      title: 'Master Bedroom Suite',
      category: 'bedroom',
      location: 'Kolkata',
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Cozy bedroom with built-in wardrobe and study area',
      completionTime: '2 weeks',
      budget: '₹2,80,000',
      detailedDescription: 'A complete master bedroom suite featuring a built-in wardrobe with mirror doors, integrated study area, and premium bedding solutions. The design maximizes space utilization while maintaining aesthetic appeal.',
      features: ['Built-in wardrobe', 'Study area', 'Mirror doors', 'Premium bedding', 'Space optimization'],
      materials: ['Laminated wood', 'Mirror panels', 'Soft-close mechanisms', 'LED lighting'],
      gallery: [
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    {
      id: 4,
      title: 'Walk-in Wardrobe',
      category: 'wardrobe',
      location: 'Kolkata',
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Spacious walk-in wardrobe with mirror and LED lighting',
      completionTime: '1 week',
      budget: '₹1,50,000',
      detailedDescription: 'A luxurious walk-in wardrobe featuring organized storage solutions, full-length mirrors, and premium LED lighting. The design includes dedicated sections for different clothing types and accessories.',
      features: ['Walk-in design', 'LED lighting', 'Mirror panels', 'Organized storage', 'Premium fittings'],
      materials: ['Premium plywood', 'Mirror glass', 'LED strips', 'Aluminum handles'],
      gallery: [
        'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    {
      id: 5,
      title: 'Home Office Setup',
      category: 'office',
      location: 'Kolkata',
      image: 'https://images.pexels.com/photos/1314544/pexels-photo-1314544.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Productive home office with built-in storage and ergonomic design',
      completionTime: '2 weeks',
      budget: '₹1,80,000',
      detailedDescription: 'A modern home office setup designed for productivity with built-in storage solutions, ergonomic furniture, and proper lighting. The space includes a custom desk, bookshelf, and filing systems.',
      features: ['Built-in storage', 'Ergonomic design', 'Custom desk', 'Bookshelf', 'Filing systems'],
      materials: ['Engineered wood', 'Ergonomic furniture', 'Task lighting', 'Cable management'],
      gallery: [
        'https://images.pexels.com/photos/1314544/pexels-photo-1314544.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    },
    {
      id: 6,
      title: 'Complete Home Interior',
      category: 'complete-home',
      location: 'Kolkata',
      image: 'https://images.pexels.com/photos/1571457/pexels-photo-1571457.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Full home transformation with coordinated design theme',
      completionTime: '8 weeks',
      budget: '₹12,00,000',
      detailedDescription: 'A complete home interior transformation covering all rooms with a coordinated design theme. The project includes modular kitchen, living room, bedrooms, bathrooms, and storage solutions throughout the house.',
      features: ['Complete home design', 'Coordinated theme', 'All rooms covered', 'Premium materials', 'End-to-end solution'],
      materials: ['Premium wood', 'Granite countertops', 'Designer tiles', 'Premium hardware', 'LED lighting'],
      gallery: [
        'https://images.pexels.com/photos/1571457/pexels-photo-1571457.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'
      ]
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="py-32 bg-[#FDFBD4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Portfolio
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our collection of stunning interior design projects. From modern kitchens to complete home transformations, see how we bring dreams to life.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                activeFilter === category.id
                  ? 'bg-[#f4d83e] text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-red-50 hover:text-red-500'
              }`}
            >
              <Filter className="w-4 h-4 inline mr-2" />
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-200 group">
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-200 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex space-x-4">
                    
   
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                    {project.location}
                  </span>
                  <span>{project.completionTime}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-red-600">{project.budget}</span>
                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-[#f4d83e] transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-[#FDFBD4] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-[#f1f1de] border-b border-gray-200 p-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">{selectedProject.title}</h2>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
              
              <div className="p-6">
                {/* Project Gallery */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {selectedProject.gallery.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`${selectedProject.title} - ${index + 1}`}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  ))}
                </div>
                
                {/* Project Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Details</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-5 h-5 text-red-500" />
                        <span className="text-gray-700">{selectedProject.location}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Clock className="w-5 h-5 text-red-500" />
                        <span className="text-gray-700">Completed in {selectedProject.completionTime}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <DollarSign className="w-5 h-5 text-red-500" />
                        <span className="text-gray-700">{selectedProject.budget}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
                    <p className="text-gray-600 leading-relaxed">{selectedProject.detailedDescription}</p>
                  </div>
                </div>
                
                {/* Features and Materials */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Features</h3>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Materials Used</h3>
                    <ul className="space-y-2">
                      {selectedProject.materials.map((material, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-gray-700">{material}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap gap-4">
                  <button 
                    onClick={() => {
                      alert(`Get Similar Design for ${selectedProject.title}`);
                      // You can replace this with actual functionality like opening a form
                    }}
                    className="bg-red-500 text-white px-6 py-3 rounded-lg  hover:bg-orange-700 transition-colors"
                  >
                    Get Similar Design
                  </button>
                  <button 
                    onClick={() => {
                      alert(`Request Quote for ${selectedProject.title}`);
                      // You can replace this with actual functionality like opening a quote form
                    }}
                    className="bg-[#f9d921] text-gray-700 px-6 py-3 rounded-lg hover:bg-yellow-600 transition-colors"
                  >
                    Request Quote
                  </button>
                  <Link to="/services">
                  <button 
                    onClick={() => {
                      alert(`Book Consultation for ${selectedProject.title}`);
                      // You can replace this with actual functionality like opening a booking form
                    }}
                    className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Book Consultation
                  </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-gray-900 to-red-800  rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
            <p className="text-lg mb-6 opacity-90">
              Let's create something beautiful together. Get a free consultation and see how we can transform your space.
            </p>
            <Link to="/services">
            <button 
              onClick={() => alert('Get Free Consultation clicked!')}
              className="bg-gradient-to-br from-white to-gray text-white px-8 py-3 rounded-2xl font-medium hover:bg-yellow-600 transition-all duration-200 transform hover:scale-105"
            >
              Get Free Consultation
            </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;