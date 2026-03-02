import React, { useState, useEffect } from 'react';
import { Menu, X, Github, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);
    const location = useLocation();
    const { settings } = useSettings();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menus when route changes
    useEffect(() => {
        setIsOpen(false);
        setIsServicesOpen(false);
    }, [location.pathname]);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Projects', href: '/#projects' },
        { name: 'Contact', href: '/#contact' }
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-[#d2d2d7] shadow-sm' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-14 md:h-16">
                    <Link to="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
                        {/* Simple code-bracket style logo representation */}
                        <div className="text-[20px] font-bold text-[#1d1d1f] tracking-tighter">
                            <span className="text-[#0066cc]">&lt;</span>Code <span className="font-medium text-[#86868b] italic">With</span> Shai<span className="text-[#0066cc]">/&gt;</span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center justify-end flex-1">
                        <div className="flex items-center justify-center space-x-8">
                            <Link to="/" className="text-[13px] text-[#1d1d1f] hover:text-[#000000] opacity-80 hover:opacity-100 transition-opacity font-medium tracking-wide">
                                Home
                            </Link>

                            {/* Dropdown Menu */}
                            <div
                                className="relative group"
                                onMouseEnter={() => setIsServicesOpen(true)}
                                onMouseLeave={() => setIsServicesOpen(false)}
                            >
                                <button className="flex items-center text-[13px] text-[#1d1d1f] hover:text-[#000000] opacity-80 hover:opacity-100 transition-opacity font-medium tracking-wide py-5">
                                    Services <ChevronDown size={14} className={`ml-1 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {/* Dropdown Content */}
                                <div className={`absolute top-[100%] left-1/2 -translate-x-1/2 w-48 bg-white/90 backdrop-blur-xl border border-[#d2d2d7] rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-200 transform origin-top ${isServicesOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
                                    <div className="py-2">
                                        <Link to="/services/web" className="block px-4 py-2.5 text-[14px] font-medium text-[#1d1d1f] hover:bg-[#f5f5f7] hover:text-[#0066cc] transition-colors">
                                            Web Development
                                        </Link>
                                        <Link to="/services/app" className="block px-4 py-2.5 text-[14px] font-medium text-[#1d1d1f] hover:bg-[#f5f5f7] hover:text-[#0066cc] transition-colors">
                                            App Development
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <a href="/#projects" className="text-[13px] text-[#1d1d1f] hover:text-[#000000] opacity-80 hover:opacity-100 transition-opacity font-medium tracking-wide">
                                Projects
                            </a>
                            <a href="/#contact" className="text-[13px] text-[#1d1d1f] hover:text-[#000000] opacity-80 hover:opacity-100 transition-opacity font-medium tracking-wide">
                                Contact
                            </a>
                        </div>

                        <div className="ml-8 border-l border-[#d2d2d7] pl-8">
                            {settings?.github && (
                                <a href={settings.github} target="_blank" rel="noopener noreferrer" className="text-[#1d1d1f] hover:text-[#0066cc] opacity-80 hover:opacity-100 transition-all flex items-center gap-2 text-[13px] font-medium group">
                                    <Github size={18} className="group-hover:scale-110 transition-transform" />
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        {settings?.github && (
                            <a href={settings.github} target="_blank" rel="noopener noreferrer" className="text-[#1d1d1f] opacity-80 hover:opacity-100 transition-opacity">
                                <Github size={18} />
                            </a>
                        )}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-[#1d1d1f] hover:bg-[#f5f5f7] focus:outline-none transition-colors"
                        >
                            {isOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden absolute w-full bg-white border-b border-[#d2d2d7] transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 max-h-screen py-4 overflow-y-auto' : 'opacity-0 max-h-0 overflow-hidden py-0'}`}>
                <div className="px-4 space-y-1">
                    <Link to="/" className="block py-3 border-b border-[#d2d2d7]/50 text-[15px] font-medium text-[#1d1d1f]">Home</Link>

                    <div className="py-3 border-b border-[#d2d2d7]/50">
                        <span className="block text-[15px] font-medium text-[#1d1d1f] mb-3">Services</span>
                        <div className="pl-4 space-y-2">
                            <Link to="/services/web" className="block py-2 text-[14px] text-[#86868b] font-medium">Web Development</Link>
                            <Link to="/services/app" className="block py-2 text-[14px] text-[#86868b] font-medium">App Development</Link>
                        </div>
                    </div>

                    <a href="/#projects" className="block py-3 border-b border-[#d2d2d7]/50 text-[15px] font-medium text-[#1d1d1f]">Projects</a>
                    <a href="/#contact" className="block py-3 text-[15px] font-medium text-[#1d1d1f]">Contact</a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
