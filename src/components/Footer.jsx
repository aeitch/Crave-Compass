import React from 'react';
import { Compass, Facebook, Twitter, Instagram } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer id="contact" className="bg-brand-card border-t border-gray-200 pt-12 pb-8 dark:bg-gray-900 dark:border-gray-800 transition-colors">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <img src={logo} alt="CraveCompass Logo" className="h-8 w-auto object-contain" />
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">CraveCompass</h3>
                        </div>
                        <p className="text-gray-600 mb-4">
                            Discover the best food in your area based on your unique taste profile.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-400 hover:text-brand-accent transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-brand-accent transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-brand-accent transition-colors"><Instagram size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-600 hover:text-brand-accent transition-colors">About Us</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-brand-accent transition-colors">Features</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-brand-accent transition-colors">Restaurants</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-brand-accent transition-colors">Blog</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Support</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-600 hover:text-brand-accent transition-colors">Help Center</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-brand-accent transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-brand-accent transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-brand-accent transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Newsletter</h4>
                        <p className="text-gray-600 mb-4">Subscribe to get special offers and updates.</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg flex-1 border border-gray-300 focus:outline-none focus:border-brand-accent"
                            />
                            <button className="bg-brand-accent text-white px-4 py-2 rounded-lg font-bold hover:bg-yellow-600 transition-colors">
                                Go
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} CraveCompass. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
