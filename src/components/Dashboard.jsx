import React, { useMemo, useState, useEffect } from 'react';
import { restaurants, liveTrends } from '../data/mockData';
import { calculateCraveScore } from '../utils/recommendationEngine';
import RecommendationCard from './RecommendationCard';
import Header from './Header';
import Footer from './Footer';
import SearchBar from './SearchBar';
import Filters from './Filters';
import Onboarding from './Onboarding';
import UserProfile from './UserProfile';
import DishDetail from './DishDetail';
import { useUser } from '../context/UserContext';
import { Smartphone, Search, Truck, Clock, User } from 'lucide-react';

import SkeletonCard from './SkeletonCard';

const Dashboard = () => {
    const { preferences, location } = useUser();
    const [showProfile, setShowProfile] = useState(false);
    const [selectedDish, setSelectedDish] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        cuisine: 'All',
        price: 'all',
        rating: 'all'
    });
    const [timeOfDay, setTimeOfDay] = useState('');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setTimeOfDay('Breakfast');
        else if (hour < 17) setTimeOfDay('Lunch');
        else setTimeOfDay('Dinner');

        // Simulate loading
        const timer = setTimeout(() => setLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    // Flatten all menu items from all restaurants
    const allItems = useMemo(() => {
        return restaurants.flatMap(r => r.menu.map(m => ({ ...m, restaurantName: r.name })));
    }, []);

    // Calculate scores and sort
    const recommendedItems = useMemo(() => {
        let items = allItems.map(item => ({ ...item, score: calculateCraveScore(item) }));

        // Filter by Search
        if (searchQuery) {
            const lowerQuery = searchQuery.toLowerCase();
            items = items.filter(item =>
                item.name.toLowerCase().includes(lowerQuery) ||
                item.restaurantName.toLowerCase().includes(lowerQuery) ||
                item.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
            );
        }

        // Filter by Cuisine
        if (filters.cuisine !== 'All') {
            items = items.filter(item => item.tags.includes(filters.cuisine));
        }

        // Filter by Price
        if (filters.price !== 'all') {
            if (filters.price === 'low') items = items.filter(item => item.price < 2000);
            else if (filters.price === 'medium') items = items.filter(item => item.price >= 2000 && item.price <= 3000);
            else if (filters.price === 'high') items = items.filter(item => item.price > 3000);
        }

        // Filter by Rating
        if (filters.rating !== 'all') {
            items = items.filter(item => item.rating >= parseFloat(filters.rating));
        }

        return items.sort((a, b) => b.score - a.score);
    }, [allItems, searchQuery, filters]);

    const timeBasedSuggestions = useMemo(() => {
        return allItems.filter(item => item.category === timeOfDay || item.category === 'All');
    }, [allItems, timeOfDay]);

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="min-h-screen bg-brand-dark dark:bg-gray-900 flex flex-col relative transition-colors">
            {!preferences.onboardingCompleted && <Onboarding />}
            {showProfile && <UserProfile onClose={() => setShowProfile(false)} />}
            {selectedDish && <DishDetail item={selectedDish} onClose={() => setSelectedDish(null)} />}

            <Header trends={liveTrends} />

            {/* Floating Profile Button */}
            <button
                onClick={() => setShowProfile(true)}
                className="fixed bottom-8 right-8 bg-brand-accent text-white p-4 rounded-full shadow-2xl z-40 hover:bg-yellow-600 transition-transform hover:scale-110"
            >
                <User size={24} />
            </button>

            <main className="flex-grow container mx-auto px-4 py-8">
                {/* Hero Section */}
                <div className="mb-12 text-center py-8">
                    <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
                        Don't know what to eat?
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 text-xl max-w-2xl mx-auto leading-relaxed mb-8">
                        We've analyzed your taste profile and local trends to find your perfect match.
                    </p>

                    <SearchBar value={searchQuery} onSearch={setSearchQuery} />
                    <Filters filters={filters} onFilterChange={handleFilterChange} />
                </div>

                {/* Time Based Suggestions */}
                {timeBasedSuggestions.length > 0 && !searchQuery && (
                    <section className="mb-16">
                        <div className="flex items-center gap-2 mb-6">
                            <Clock className="text-brand-accent" />
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                Good {timeOfDay === 'Lunch' ? 'Afternoon' : timeOfDay === 'Dinner' ? 'Evening' : 'Morning'}, Here's what's good for {timeOfDay}
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {timeBasedSuggestions.slice(0, 4).map(item => (
                                <RecommendationCard
                                    key={item.id}
                                    item={item}
                                    score={calculateCraveScore(item)}
                                    onClick={() => setSelectedDish(item)}
                                />
                            ))}
                        </div>
                    </section>
                )}

                {/* Top Recommendations */}
                <section id="menu" className="mb-16 scroll-mt-24">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                            {searchQuery ? 'Search Results' : 'Top Matches For You'}
                        </h2>
                        {!searchQuery && <span className="text-brand-accent text-sm font-bold cursor-pointer hover:underline uppercase tracking-wide">View All</span>}
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
                        </div>
                    ) : recommendedItems.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {recommendedItems.slice(0, 8).map(item => (
                                <RecommendationCard
                                    key={item.id}
                                    item={item}
                                    score={item.score}
                                    onClick={() => setSelectedDish(item)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                            No items found matching your criteria.
                        </div>
                    )}
                </section>

                {/* How to Order Section */}
                <section className="mb-16 bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">How to Order</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-accent">
                                <Search size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">1. Browse</h3>
                            <p className="text-gray-600 dark:text-gray-300">Explore our curated recommendations based on your taste.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-accent">
                                <Smartphone size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">2. Select</h3>
                            <p className="text-gray-600 dark:text-gray-300">Choose your favorite dish and customize it to your liking.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-accent">
                                <Truck size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">3. Enjoy</h3>
                            <p className="text-gray-600 dark:text-gray-300">Sit back and relax while we deliver hot food to your doorstep.</p>
                        </div>
                    </div>
                </section>

                {/* Trending Now Section */}
                <section id="offers" className="mb-12 scroll-mt-24">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Trending in {location}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {recommendedItems.slice(4, 7).map(item => (
                            <RecommendationCard
                                key={item.id}
                                item={item}
                                score={item.score}
                                onClick={() => setSelectedDish(item)}
                            />
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Dashboard;
