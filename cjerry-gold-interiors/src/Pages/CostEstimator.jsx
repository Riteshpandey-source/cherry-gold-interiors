import React, { useState } from 'react';
import { Calculator, Home, DollarSign, Info } from 'lucide-react';

const CostEstimator = () => {
  const [formData, setFormData] = useState({
    projectType: '',
    length: '',
    width: '',
    height: '',
    planType: '',
    additionalFeatures: []
  });

  const [estimate, setEstimate] = useState(null);

  const projectTypes = [
    { id: 'kitchen', name: 'Modular Kitchen', baseRate: 1500 },
    { id: 'wardrobe', name: 'Wardrobe', baseRate: 1200 },
    { id: 'tv-unit', name: 'TV Unit', baseRate: 1300 },
      { id: 'Wall paneling', name: 'Wall paneling', baseRate:550 },
       { id: 'Wall paneling', name: 'Wall paneling', baseRate:450 },
    { id: 'false-ceiling', name: 'False Ceiling', baseRate: 100 },
    { id: 'complete-home-interiors', name: 'Complete Home-interiors', baseRate: 1800 },
    { id: 'complete-home', name: 'Complete Home', baseRate: 1200 }
  ];

  const planTypes = [
    { 
      id: 'standard', 
      name: 'Standard Plan', 
      priceRange: '₹1200–₹1300/sq.ft',
      multiplier: 1.0,
      description: 'Moisture and scratch-resistant laminate, cost-effective for rentals and small homes',
      warranty: '7 Years'
    },
    { 
      id: 'premium', 
      name: 'Premium Plan', 
      priceRange: '₹1400–₹1500/sq.ft',
      multiplier: 1.2,
      description: 'Modern glossy appearance, seamless finish like branded modular units',
      warranty: '10 Years'
    },
    { 
      id: 'royal', 
      name: 'Royal Plan', 
      priceRange: '₹1700–₹1900/sq.ft',
      multiplier: 1.5,
      description: 'Mirror-like surface with rich shine, UV and scratch resistant',
      warranty: '15 Years'
    },
    { 
      id: 'signature', 
      name: 'Cherry Gold Signature Plan', 
      priceRange: '₹2300–₹2500/sq.ft',
      multiplier: 2.0,
      description: 'Smooth, jointless finish for high-end interiors, available in any custom color',
      warranty: '15 Years'
    }
  ];

  const additionalFeatures = [
    { id: 'soft-close', name: 'Soft Close Hinges', cost: 10000 },
    { id: 'led-lighting', name: 'LED Lighting', cost: 8000 },
    { id: 'pull-out-drawers', name: 'Pull-out Drawers', cost: 12000 },
    { id: 'mirror-work', name: 'Mirror Work', cost: 10000 },
    { id: 'glass-shutters', name: 'Glass Shutters', cost: 18000 },
    { id: 'basket', name: 'Basket Charges', cost: 10000 }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFeatureChange = (featureId, checked) => {
    setFormData({
      ...formData,
      additionalFeatures: checked
        ? [...formData.additionalFeatures, featureId]
        : formData.additionalFeatures.filter(f => f !== featureId)
    });
  };

  const calculateEstimate = (e) => {
    e.preventDefault();
    
    const projectType = projectTypes.find(p => p.id === formData.projectType);
    const planType = planTypes.find(p => p.id === formData.planType);
    
    if (!projectType || !planType) return;

    const area = parseFloat(formData.length) * parseFloat(formData.width);
    const basePrice = area * projectType.baseRate * planType.multiplier;
    
    const featuresTotal = formData.additionalFeatures.reduce((total, featureId) => {
      const feature = additionalFeatures.find(f => f.id === featureId);
      return total + (feature ? feature.cost : 0);
    }, 0);

    const totalCost = basePrice + featuresTotal;
    const gst = totalCost * 0.18;
    const finalCost = totalCost + gst;

    setEstimate({
      area,
      basePrice,
      featuresTotal,
      subtotal: totalCost,
      gst,
      finalCost,
      projectType: projectType.name,
      planType: planType.name,
      warranty: planType.warranty,
      description: planType.description
    });
  };

  return (
    <div className="py-32 bg-[#FDFBD4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Cherry Gold Interiors Cost Estimator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get an instant estimate for your interior design project based on our premium packages.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Estimation Form */}
          <div className="bg-[#f1f1de] rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <Calculator className="w-6 h-6 text-orange-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Calculate Your Project Cost</h2>
            </div>

            <form onSubmit={calculateEstimate} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Type *
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="">Select project type</option>
                  {projectTypes.map(type => (
                    <option key={type.id} value={type.id}>
                      {type.name} (₹{type.baseRate}/sq ft)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Length (ft) *
                  </label>
                  <input
                    type="number"
                    name="length"
                    value={formData.length}
                    onChange={handleInputChange}
                    required
                    step="0.1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Width (ft) *
                  </label>
                  <input
                    type="number"
                    name="width"
                    value={formData.width}
                    onChange={handleInputChange}
                    required
                    step="0.1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Height (ft)
                </label>
                <input
                  type="number"
                  name="height"
                  value={formData.height}
                  onChange={handleInputChange}
                  step="0.1"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="8"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Package Plan *
                </label>
                <select
                  name="planType"
                  value={formData.planType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="">Select package plan</option>
                  {planTypes.map(plan => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name} ({plan.priceRange})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Features
                </label>
                <div className="space-y-2">
                  {additionalFeatures.map(feature => (
                    <label key={feature.id} className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={formData.additionalFeatures.includes(feature.id)}
                        onChange={(e) => handleFeatureChange(feature.id, e.target.checked)}
                        className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                      />
                      <span className="text-sm text-gray-700">{feature.name}</span>
                      <span className="text-sm text-gray-500">(+₹{feature.cost.toLocaleString()})</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-red-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-orange-700 transition-colors"
              >
                Calculate Estimate
              </button>
            </form>
          </div>

          {/* Estimate Results */}
          <div className="bg-[#f1f1de] rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <DollarSign className="w-6 h-6 text-green-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Your Estimate</h2>
            </div>

            {estimate ? (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Project Details</h3>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-gray-500">Type:</span> {estimate.projectType}</p>
                    <p><span className="text-gray-500">Area:</span> {estimate.area.toFixed(2)} sq ft</p>
                    <p><span className="text-gray-500">Plan:</span> {estimate.planType}</p>
                    <p><span className="text-gray-500">Warranty:</span> {estimate.warranty}</p>
                    <p className="text-xs text-gray-500 italic">{estimate.description}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Base Cost</span>
                    <span className="font-semibold">₹{estimate.basePrice.toLocaleString()}</span>
                  </div>
                  
                  {estimate.featuresTotal > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Additional Features</span>
                      <span className="font-semibold">₹{estimate.featuresTotal.toLocaleString()}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Subtotal</span>
                    <span className="font-semibold">₹{estimate.subtotal.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">GST (18%)</span>
                    <span className="font-semibold">₹{estimate.gst.toLocaleString()}</span>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-gray-900">Total Cost</span>
                      <span className="text-2xl font-bold text-red-600">₹{estimate.finalCost.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <p className="font-medium mb-1">Important Notes:</p>
                      <ul className="space-y-1 text-xs">
                        <li>• This is an approximate estimate</li>
                        <li>• Final cost may vary based on site conditions</li>
                        <li>• Free consultation available for detailed quote</li>
                        <li>• Includes design, material, and installation</li>
                        <li>• Warranty as per selected plan</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button className="flex-1 bg-red-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-orange-600 transition-colors">
                    Get Detailed Quote
                  </button>
                  <button className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                    Book Consultation
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Home className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  Fill out the form to get your instant estimate
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Package Plans Information */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Cherry Gold Interiors Packages</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Standard Plan */}
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <h4 className="font-bold text-lg text-gray-900 mb-2">Standard Plan</h4>
              <p className="text-red-600 font-medium mb-3">₹1200–₹1300/sq.ft</p>
              <p className="text-sm text-gray-600 mb-4">7 Years Warranty</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>0.8 mm–1 mm Glossy Laminate</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Basic PVC Edge Banding</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Moisture and scratch-resistant</span>
                </li>
              </ul>
            </div>

            {/* Premium Plan */}
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <h4 className="font-bold text-lg text-gray-900 mb-2">Premium Plan</h4>
              <p className="text-red-600 font-medium mb-3">₹1400–₹1500/sq.ft</p>
              <p className="text-sm text-gray-600 mb-4">10 Years Warranty</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>High Gloss Laminate (0.8–1 mm)</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Soft PVC or Matching Laminate</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Modern glossy appearance</span>
                </li>
              </ul>
            </div>

            {/* Royal Plan */}
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <h4 className="font-bold text-lg text-gray-900 mb-2">Royal Plan</h4>
              <p className="text-red-600 font-medium mb-3">₹1700–₹1900/sq.ft</p>
              <p className="text-sm text-gray-600 mb-4">15 Years Warranty</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Acrylic High Gloss Laminate</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Soft Seamless Finish</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>UV and scratch resistant</span>
                </li>
              </ul>
            </div>

            {/* Signature Plan */}
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <h4 className="font-bold text-lg text-gray-900 mb-2">Signature Plan</h4>
              <p className="text-red-600 font-medium mb-3">₹2300–₹2500/sq.ft</p>
              <p className="text-sm text-gray-600 mb-4">15 Years Warranty</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>MDF with PU Paint</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Seamless Painted Finish</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Heat, stain, and UV-resistant</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CostEstimator;