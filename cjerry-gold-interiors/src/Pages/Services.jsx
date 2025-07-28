import React, { useState } from 'react';
import { Wrench, Video, Phone, MessageCircle } from 'lucide-react';

const Services = () => {
  const [activeService, setActiveService] = useState('repair');

  const services = [
    {
      id: 'repair',
      icon: Wrench,
      title: 'Repair Request',
      description: 'Quick and efficient repair services for all your interior fixtures'
    },
    {
      id: 'video',
      icon: Video,
      title: 'Video Consultancy',
      description: 'Get expert advice through video consultation from our designers'
    },
    {
      id: 'onsite',
      icon: Phone,
      title: 'On-site Free Consultancy',
      description: 'Free on-site consultation and assessment for your project'
    }
  ];

  return (
    <div className="py-32 bg-[#FDFBD4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive interior design services to meet all your needs. From repairs to complete consultations, we're here to help.
          </p>
        </div>

        {/* Service Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => setActiveService(service.id)}
              className={`flex items-center space-x-3 px-6 py-4 rounded-xl font-medium transition-all duration-200 ${
                activeService === service.id
                  ? 'bg-[#f4d83e] text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-red-50 hover:text-red-600'
              }`}
            >
              <service.icon className="w-5 h-5" />
              <span>{service.title}</span>
            </button>
          ))}
        </div>

        {/* Service Content */}
        <div className="max-w-4xl mx-auto ">
          {activeService === 'repair' && (
            <div className="bg-[#f1f1de] rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Repair Request Service</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Submit Repair Request</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Service Number
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="Enter service number (if available)"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Issue Description *
                      </label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                        placeholder="Describe the issue you're facing..."
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full bg-red-500 text-white py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors"
                    >
                      Submit Repair Request
                    </button>
                  </form>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Or Contact Us Directly</h3>
                  <div className="space-y-4">
                    <a
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                    >
                      <MessageCircle className="w-6 h-6 text-green-600" />
                      <div>
                        <p className="font-medium text-gray-900">WhatsApp</p>
                        <p className="text-sm text-gray-600">Get instant support</p>
                      </div>
                    </a>
                    
                    <a
                      href="tel:+919876543210"
                      className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <Phone className="w-6 h-6 text-blue-600" />
                      <div>
                        <p className="font-medium text-gray-900">Call Now</p>
                        <p className="text-sm text-gray-600">+91 9433889668</p>
                      </div>
                    </a>
                  </div>
                  
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Common Issues We Fix:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Cabinet door adjustments</li>
                      <li>• Drawer repair and replacement</li>
                      <li>• Hardware replacements</li>
                      <li>• Finish touch-ups</li>
                      <li>• Lighting fixture issues</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeService === 'video' && (
            <div className="bg-[#f1f1de] rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Video Consultancy</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Book Video Consultation</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="Enter your email"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Preferred Time *
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                        <option value="">Select time slot</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="15:00">3:00 PM</option>
                        <option value="16:00">4:00 PM</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Project Details
                      </label>
                      <textarea
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full bg-red-500 text-white py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors"
                    >
                      Book Video Consultation
                    </button>
                  </form>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">What You'll Get</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-red-600 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-900">Expert Design Advice</h4>
                        <p className="text-sm text-gray-600">Professional guidance from our experienced designers</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-red-600 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-900">Space Planning</h4>
                        <p className="text-sm text-gray-600">Optimize your space layout for maximum functionality</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-red-600 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-900">Budget Planning</h4>
                        <p className="text-sm text-gray-600">Get realistic budget estimates for your project</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-red-600 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-900">Material Suggestions</h4>
                        <p className="text-sm text-gray-600">Recommendations for best materials and finishes</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Consultation Details:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Duration: 45-60 minutes</li>
                      <li>• Platform: Google Meet/Zoom</li>
                      <li>• Cost: ₹500 (Adjustable in final project)</li>
                      <li>• Follow-up: Detailed proposal via email</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeService === 'onsite' && (
            <div className="bg-[#f1f1de] rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">On-site Free Consultancy</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Schedule Site Visit</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Complete Address *
                      </label>
                      <textarea
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                        placeholder="Enter your complete address..."
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Preferred Time *
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                        <option value="">Select time slot</option>
                        <option value="morning">Morning (9 AM - 12 PM)</option>
                        <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                        <option value="evening">Evening (4 PM - 7 PM)</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Project Type *
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                        <option value="">Select project type</option>
                        <option value="kitchen">Modular Kitchen</option>
                        <option value="wardrobe">Wardrobe</option>
                        <option value="living-room">Living Room</option>
                        <option value="bedroom">Bedroom</option>
                        <option value="complete-home">Complete Home</option>
                        <option value="office">Office Interior</option>
                      </select>
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full bg-red-500 text-white py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors"
                    >
                      Schedule Free Site Visit
                    </button>
                  </form>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">What We'll Do</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-900">Site Assessment</h4>
                        <p className="text-sm text-gray-600">Thorough evaluation of your space and requirements</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-900">Measurements</h4>
                        <p className="text-sm text-gray-600">Accurate measurements for precise planning</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-900">Design Consultation</h4>
                        <p className="text-sm text-gray-600">Expert advice on design possibilities and solutions</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium text-gray-900">Budget Estimation</h4>
                        <p className="text-sm text-gray-600">Detailed cost breakdown for your project</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <a
                      href="tel:+919876543210"
                      className="flex items-center justify-center space-x-3 w-full bg-green-500 text-white py-4 rounded-lg hover:bg-green-600 transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      <span className="font-medium">Call Now for Instant Booking</span>
                    </a>
                  </div>
                  
                  <div className="mt-6 p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Service Areas:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Mumbai & Navi Mumbai</li>
                      <li>• Delhi NCR</li>
                      <li>• Bangalore</li>
                      <li>• Pune</li>
                      <li>• Hyderabad</li>
                      <li>• Other cities on request</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Services;