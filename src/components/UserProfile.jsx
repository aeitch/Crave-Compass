import React from 'react';
import { useUser } from '../context/UserContext';
import RecommendationCard from './RecommendationCard';
import { User, Heart, Settings, LogOut } from 'lucide-react';

const UserProfile = ({ onClose }) => {
    const { preferences, favorites } = useUser();

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 overflow-y-auto p-4">
            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-2xl mt-12 mb-12 transition-colors">
                {/* Profile Header */}
                <div className="bg-brand-accent p-8 text-white relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
                    >
                        <LogOut size={20} />
                    </button>
                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 bg-white rounded-full p-1">
                            <img
                                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                                alt="User"
                                className="w-full h-full rounded-full bg-gray-100"
                            />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold">Foodie Explorer</h2>
                            <p className="text-white/80">Member since Nov 2023</p>
                        </div>
                    </div>
                </div>

                <div className="p-8">
                    {/* Preferences Section */}
                    <section className="mb-12">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <Settings className="text-brand-accent" /> Your Taste Profile
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
                                <span className="text-gray-500 dark:text-gray-400 text-sm uppercase font-bold tracking-wider">Spicy Tolerance</span>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{preferences.spicyTolerance}</p>
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
                                <span className="text-gray-500 dark:text-gray-400 text-sm uppercase font-bold tracking-wider">Budget</span>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{preferences.budget}</p>
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
                                <span className="text-gray-500 dark:text-gray-400 text-sm uppercase font-bold tracking-wider">Dietary</span>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {preferences.dietary.length > 0 ? (
                                        preferences.dietary.map(d => (
                                            <span key={d} className="bg-brand-accent/10 text-brand-accent px-3 py-1 rounded-full text-sm font-bold">
                                                {d}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-gray-400 italic">None</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Favorites Section */}
                    <section>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <Heart className="text-brand-accent fill-brand-accent" /> Your Favorites
                        </h3>
                        {favorites.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {favorites.map(item => (
                                    <RecommendationCard key={item.id} item={item} score={item.score} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                                <Heart className="mx-auto text-gray-300 dark:text-gray-600 mb-4" size={48} />
                                <p className="text-gray-500 dark:text-gray-400 text-lg">You haven't saved any favorites yet.</p>
                                <button onClick={onClose} className="mt-4 text-brand-accent font-bold hover:underline">
                                    Start Exploring
                                </button>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
