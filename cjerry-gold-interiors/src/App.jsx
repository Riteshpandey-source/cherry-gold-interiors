// App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom'; // ✅ no BrowserRouter here
import Navbar from './Components/Navbar';
import HomePage from './Pages/HomePage';
import Services from './Pages/Services';
import Portfolio from './Pages/Portfolio';
import Catalogue from './Pages/Catalogue';
import ReferEarn from './Pages/ReferEarn';
import ProjectTracking from './Pages/ProjectTracking';
import CostEstimator from './Pages/CostEstimator';
import FAQ from './Pages/FAQ';
import KitchenDesigner from './Pages/KitchenDesigner';
import Footer from './Components/Footer';
import Chatbot from './Components/Chatbot.jsx';
import About from './Components/AboutSection.jsx';
function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/services" element={<Services />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/refer-earn" element={<ReferEarn />} />
        <Route path="/track-project" element={<ProjectTracking />} />
        <Route path="/cost-estimator" element={<CostEstimator />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/kitchen-designer" element={<KitchenDesigner />} />
      </Routes>
      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;
