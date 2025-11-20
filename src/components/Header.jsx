import React from 'react';
import { Compass } from 'lucide-react';
import LiveTicker from './LiveTicker';

const Header = ({ trends }) => {
    return (
        <header className="bg-brand-card border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2 text-brand-accent">
                    <Compass size={32} />
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">CraveCompass</h1>
                </div>
                <nav className="hidden md:flex items-center gap-6">
                    <a href="#" className="text-gray-600 hover:text-brand-accent font-medium transition-colors">Home</a>
                    <a href="#" className="text-gray-600 hover:text-brand-accent font-medium transition-colors">Menu</a>
                    <a href="#" className="text-gray-600 hover:text-brand-accent font-medium transition-colors">Offers</a>
                    <a href="#" className="text-gray-600 hover:text-brand-accent font-medium transition-colors">Contact</a>
                </nav>
                <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-brand-accent overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
                </div>
            </div>
            <LiveTicker trends={trends} />
        </header>
    );
};

export default Header;
