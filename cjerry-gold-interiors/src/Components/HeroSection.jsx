import React, { useState, useEffect } from 'react';
import { Calendar, Phone, Mail, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import heroInterior1 from "../assets/hero-interior.jpg";
import hi from "../assets/hi.jpeg";
import img1 from "../assets/6.png";
import img2 from "../assets/5.png";

const HeroSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  // Carousel state
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = [
    { src: heroInterior1, alt: "Modern living room design" },
    { src: hi, alt: "Elegant kitchen interior" },
    { src: img1, alt: "interior design" },
    { src: img2, alt: "Stylish bedroom design" }
  ];

  // Auto slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  return (
    <section className="relative min-h-screen overflow-hidden  bg-gray-900">
      {/* Carousel Background */}
      <div className="absolute inset-0">
        <div className="relative w-full h-full">
          {images.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-70' : 'opacity-0'}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Carousel Controls - Hidden on mobile */}
      <button 
        onClick={goToPrevSlide}
        className="hidden sm:block absolute left-4 top-1/2 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/75 transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button 
        onClick={goToNextSlide}
        className="hidden sm:block absolute right-4 top-1/2 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/75 transition-all"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Carousel Indicators */}
      <div className="absolute bottom-4 sm:bottom-8 left-0 right-0 flex justify-center space-x-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all ${index === currentSlide ? 'bg-yellow-400 sm:w-6' : 'bg-white/50'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[80vh]">
          {/* Left Side */}
          <div className="space-y-6 md:space-y-8 order-2 lg:order-1 mt-12 lg:mt-0">
            <div className="space-y-3 md:space-y-4">
              {/* Fancy Button */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold text-yellow-300 border border-yellow-400 bg-yellow-200/10 backdrop-blur-sm shadow-inner shadow-yellow-400/30 ring-1 ring-yellow-500/30 transition-all">
                <span className="animate-pulse">✨</span>
                Premium Interior Design Services
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Transform Your{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-400">
                  Dream Space
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-200">
                Bringing a Cherished Life with Golden Moments
              </p>
            </div>
               
                 {/* Features
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow bg-gradient-to-r from-yellow-400">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">5 Years Warranty</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow bg-gradient-to-r from-yellow-400">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium">3D Design Preview</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow bg-gradient-to-r from-yellow-400">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-sm font-medium">Expert Designers</span>
              </div>
            </div> */}

            {/* Contact Info */}
            {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow bg-gradient-to-r from-yellow-400">
                <Phone className="w-5 h-5 text-red-700" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Call Us</p>
                  <p className="text-sm text-gray-600">+91 9433889668</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow bg-gradient-to-r from-yellow-400">
                <Mail className="w-5 h-5 text-red-700" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Email</p>
                  <p className="text-sm text-gray-600">info@cherrygold.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow bg-gradient-to-r from-yellow-400">
                <MapPin className="w-5 h-5 text-red-700" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Location</p>
                  <p className="text-sm text-gray-600">Kolkata, India</p>
                </div>
              </div> */}
            {/* </div> */}

            {/* Contact Info - Mobile only */}
            <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
              <div className="flex items-center space-x-2 bg-white p-3 rounded-lg shadow bg-gradient-to-r from-yellow-400">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-red-700" />
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-900">Call Us</p>
                  <p className="text-xs sm:text-sm text-gray-600">+91 9433889668</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 bg-white p-3 rounded-lg shadow bg-gradient-to-r from-yellow-400">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-red-700" />
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-900">Email</p>
                  <p className="text-xs sm:text-sm text-gray-600">info@cherrygold.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-[#f1f1de] rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl p-6 sm:p-8 lg:mx-8 w-full order-1 lg:order-2">
            <div className="text-center mb-4 sm:mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">Book Free Consultation</h2>
              <p className="text-gray-600 text-xs sm:text-sm">Get personalized design solutions for your space</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="w-full px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className="w-full px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Enter your phone number"
                className="w-full px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              />
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Select a service</option>
                <option value="modular-kitchen">Modular Kitchen</option>
                <option value="wardrobe">Wardrobe</option>
                <option value="false-ceiling">False Ceiling</option>
                <option value="tv-unit">TV Unit</option>
                <option value="bed-design">Bed Design</option>
                <option value="complete-home">Complete Home Interior</option>
                <option value="other">Other</option>
              </select>
                {/* <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                placeholder="Tell us about your project..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 resize-none"
              /> */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-white py-2 sm:py-3 px-4 sm:px-6 rounded-lg font-medium hover:from-yellow-600 hover:to-yellow-700 transform hover:scale-105 transition-all shadow-md text-sm sm:text-base"
              >
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" />
                Book Free Consultation
              </button>
            </form>

            <div className="mt-4 sm:mt-6 text-center">
              <p className="text-xs sm:text-sm text-gray-500">
                Or call us directly at{' '}
                <a href="tel:+919433889668" className="text-orange-600 font-medium hover:underline">
                  +91 9433889668
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;