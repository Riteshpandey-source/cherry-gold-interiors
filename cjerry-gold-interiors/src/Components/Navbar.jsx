import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';

import lo from '../assets/logo.svg';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  const navItems = [
    {path: '/about', label: 'About' },
    { 
      path: '/portfolio', 
      label: 'Portfolio',
      dropdown: [
        { path: '/portfolio?filter=kitchen', label: 'Portfolio' },
        // { path: '/portfolio?filter=living-room', label: 'Living Room' },
        // { path: '/portfolio?filter=bedroom', label: 'Bedroom' },
        // { path: '/portfolio?filter=wardrobe', label: 'Wardrobe' },
        // { path: '/portfolio?filter=office', label: 'Office Interior' },
        // { path: '/portfolio?filter=complete-home', label: 'Complete Home' },
        // { type: 'divider' },
        { path: '/catalogue', label: ' Catalogue', highlight: true },
        // { path: '/catalogue?category=kitchen', label: '→ Modular Kitchen' },
        // { path: '/catalogue?category=wardrobe', label: '→ Wardrobe Designs' },
        // { path: '/catalogue?category=ceiling', label: '→ False Ceiling' },
        // { path: '/catalogue?category=tv-unit', label: '→ TV Unit' },
        // { path: '/catalogue?category=bed', label: '→ Bed Designs' },
        // { path: '/catalogue?category=wallpaper', label: '→ Wallpapers' },
        // { path: '/catalogue?category=flooring', label: '→ Flooring' },
        // { path: '/catalogue?category=paneling', label: '→ Wall Paneling' }
      ]
    },
    { 
      path: '/services', 
      label: 'Services',
      dropdown: [
        { path: '/services?tab=repair', label: 'Repair Request' },
        { path: '/services?tab=video', label: 'Video Consultancy' },
        { path: '/services?tab=onsite', label: 'On-site Free Consultation' },
        // { type: 'divider' },
        // { path: '/kitchen-designer', label: 'Kitchen Designer Tool' }
      ]
    },
    { path: '/refer-earn', label: 'Refer&Earn' },
    { 
      path: '/tools', 
      label: 'Tools',
      dropdown: [
        { path: '/track-project', label: 'Track Project Status' },
        { path: '/cost-estimator', label: 'Cost Estimator' },
        // { path: '/kitchen-designer', label: 'Interactive Kitchen Designer' }
      ]
    },
    // { path: '/faq', label: 'FAQ' }
  ];

  const isActive = (path) => location.pathname === path;

  const handleDropdownToggle = (index, event) => {
    event.preventDefault();
    event.stopPropagation();
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const handleDropdownClick = (index, event) => {
    event.preventDefault();
    event.stopPropagation();
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const closeDropdowns = () => {
    setActiveDropdown(null);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };

  // Close dropdowns when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      setActiveDropdown(null);
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
     <nav className="fixed top-0 left-0 w-full z-50 bg-[#f8f8ed] shadow-sm border-b border-gray-200 py-">
      <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center bg-[#f8f8ed]">
        {/* <div className="flex justify-between items-center h-16"> */}
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" onClick={handleLinkClick}>
           <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: "#f8f8ed" }}>
      <img
        src={lo}
        alt="Cherry Gold Interiors Logo"
        className="w-16 h-16 object-contain transition-transform duration-300 group-hover:scale-110"
        loading="lazy"
      />
    </div>
            {/* <span className="font-bold text-xl text-gray-800">Cherry Gold Interiors</span> */}
          </Link>

          {/* Desktop Navigation */}
           <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item, index) => (
              <div key={item.path} className="relative">
                {item.dropdown ? (
                  <div className="relative">
                    <button
                      onClick={(e) => handleDropdownClick(index, e)}
                      className={`flex items-center space-x-1 px-3 py-2 text-lg font-serif transition-colors duration-200 rounded-lg ${
                        isActive(item.path) || activeDropdown === index
                           ? 'text-[#FFD700] font-semibold border-b-2 border-[#FFD700]'
            : 'text-[#3A2C0D] hover:text-[#FFD700] hover:border-b-2 hover:border-[#FFD700]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === index ? 'rotate-180' : ''
                      }`} />
                    </button>

                    {/* Dropdown Menu */}
                    {activeDropdown === index && (
                      <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 max-h-96 overflow-y-auto">
                        {item.dropdown.map((dropdownItem, dropIndex) => (
                          dropdownItem.type === 'divider' ? (
                            <div key={dropIndex} className="border-t border-gray-200 my-2"></div>
                          ) : (
                            <Link
                              key={dropdownItem.path}
                              to={dropdownItem.path}
                              className={`block px-4 py-2 text-sm transition-colors duration-200 ${
                                dropdownItem.highlight 
                                  ? 'text-[#FFD700] font-semibold hover:bg-orange-50' 
                                  : dropdownItem.label.startsWith('→')
                                    ? 'text-gray-600 hover:bg-gray-50 pl-6'
                                    : 'text-gray-700 hover:bg-orange-50 hover:text-[#FFD700]'
                              }`}
                              onClick={handleLinkClick}
                            >
                              {dropdownItem.label}
                            </Link>
                          )
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    onClick={handleLinkClick}
                    className={`px-3 py-2 text-lg font-serif transition-colors duration-200 rounded-lg ${
                      isActive(item.path)
                        ? 'text-o[#FFD700] bg-orange-50'
                        : 'text-gray-700 hover:text-[#FFD700] hover:bg-orange-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Contact Info */}
          {/* <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Phone className="w-4 h-4" />
              <span>+91 9876543210</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Mail className="w-4 h-4" />
              <span>info@cherrygoldinteriors.com</span>
            </div>
          </div> */}

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-[#FFD700]"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        {/* </div> */}

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-2">
              {navItems.map((item, index) => (
                <div key={item.path}>
                  {item.dropdown ? (
                    <div>
                      <button
                        onClick={(e) => handleDropdownToggle(index, e)}
                        className={`flex items-center justify-between w-full text-left px-3 py-2 text-base font-medium transition-colors duration-200 rounded-lg ${
                          isActive(item.path) || activeDropdown === index
                            ? 'text-[#FFD700] bg-orange-50'
                            : 'text-gray-700 hover:text-[#FFD700] hover:bg-orange-50'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${
                          activeDropdown === index ? 'rotate-180' : ''
                        }`} />
                      </button>
                      
                      {activeDropdown === index && (
                        <div className="ml-4 mt-2 space-y-1">
                          {item.dropdown.map((dropdownItem, dropIndex) => (
                            dropdownItem.type === 'divider' ? (
                              <div key={dropIndex} className="border-t border-gray-200 my-2"></div>
                            ) : (
                              <Link
                                key={dropdownItem.path}
                                to={dropdownItem.path}
                                onClick={handleLinkClick}
                                className={`block px-3 py-2 text-sm transition-colors duration-200 rounded-lg ${
                                  dropdownItem.highlight 
                                    ? 'text-[#FFD700] font-semibold hover:bg-orange-50' 
                                    : dropdownItem.label.startsWith('→')
                                      ? 'text-gray-600 hover:bg-gray-50 pl-6'
                                      : 'text-gray-600 hover:text-[#FFD700] hover:bg-orange-50'
                                }`}
                              >
                                {dropdownItem.label}
                              </Link>
                            )
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      onClick={handleLinkClick}
                      className={`block px-3 py-2 text-base font-medium transition-colors duration-200 rounded-lg ${
                        isActive(item.path)
                          ? 'text-[#FFD700] bg-orange-50'
                          : 'text-gray-700 hover:text-[#FFD700] hover:bg-orange-50'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              
              {/* <div className="pt-4 border-t border-gray-200 mt-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2 px-3">
                  <Phone className="w-4 h-4" />
                  <span>+91 9876543210</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 px-3">
                  <Mail className="w-4 h-4" />
                  <span>info@cherrygoldinteriors.com</span>
                </div>
              </div> */}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;