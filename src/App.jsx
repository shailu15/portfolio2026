import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { useSettings } from './context/SettingsContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ServiceDetails from './pages/ServiceDetails';
import Login from './pages/Login';
import Admin from './pages/Admin';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const { settings } = useSettings();

  return (
    <div className="bg-[#fbfbfd] min-h-screen text-[#1d1d1f] selection:bg-[#0066cc]/20 font-sans flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services/:serviceId" element={<ServiceDetails />} />
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<Admin />} />
          </Route>
        </Routes>
      </div>

      {/* Footer */}
      <footer className="bg-[#f5f5f7] py-12 border-t border-[#d2d2d7] text-center w-full mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="text-[21px] font-semibold text-[#1d1d1f] mb-6 tracking-tight">Code With Shai</div>

          <div className="flex items-center gap-6 mb-8 text-[#86868b]">
            {settings?.github && (
              <a href={settings.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#1d1d1f] hover:-translate-y-1 transition-all">
                <Github size={24} />
              </a>
            )}
            {settings?.twitter && (
              <a href={settings.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-[#1da1f2] hover:-translate-y-1 transition-all">
                <Twitter size={24} />
              </a>
            )}
            {settings?.linkedin && (
              <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#0077b5] hover:-translate-y-1 transition-all">
                <Linkedin size={24} />
              </a>
            )}
          </div>

          <div className="h-px bg-[#d2d2d7] w-full max-w-sm my-6"></div>

          <p className="text-[#86868b] text-[12px] font-medium">
            Copyright © {new Date().getFullYear()} Shai Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
