import React, { useState } from 'react';
import { Compass, Menu, X, MapPin } from 'lucide-react';
import LiveTicker from './LiveTicker';
import ThemeToggle from './ThemeToggle';
import { useUser } from '../context/UserContext';
import logo from '../assets/logo.png';

const Header = ({ trends }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { location, setLocation } = useUser();

    return (
        <header className="bg-brand-card border-b border-gray-200 sticky top-0 z-50 shadow-sm dark:bg-gray-900 dark:border-gray-800">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <img src={logo} alt="CraveCompass Logo" className="h-10 w-auto object-contain" />
                    <div className="hidden sm:block">
                        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">CraveCompass</h1>
                    </div>
                </div>

                {/* Location Selector */}
                <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    <MapPin size={16} className="text-brand-accent" />
                    <span className="font-medium truncate max-w-[100px] sm:max-w-none">{location}</span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6">
                    <a href="#" className="text-gray-600 hover:text-brand-accent font-medium transition-colors dark:text-gray-300 dark:hover:text-brand-accent">Home</a>
                    <a href="#menu" className="text-gray-600 hover:text-brand-accent font-medium transition-colors dark:text-gray-300 dark:hover:text-brand-accent">Menu</a>
                    <a href="#offers" className="text-gray-600 hover:text-brand-accent font-medium transition-colors dark:text-gray-300 dark:hover:text-brand-accent">Offers</a>
                    <a href="#contact" className="text-gray-600 hover:text-brand-accent font-medium transition-colors dark:text-gray-300 dark:hover:text-brand-accent">Contact</a>
                </nav>

                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-brand-accent overflow-hidden hidden md:block">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-600 dark:text-gray-300"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-4 absolute w-full shadow-lg">
                    <nav className="flex flex-col gap-4">
                        <a href="#" className="text-gray-600 hover:text-brand-accent font-medium transition-colors dark:text-gray-300">Home</a>
                        <a href="#menu" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-brand-accent font-medium transition-colors dark:text-gray-300">Menu</a>
                        <a href="#offers" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-brand-accent font-medium transition-colors dark:text-gray-300">Offers</a>
                        <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-brand-accent font-medium transition-colors dark:text-gray-300">Contact</a>
                    </nav>
                </div>
            )}

            <LiveTicker trends={trends} />
        </header>
    );
};

export default Header;
