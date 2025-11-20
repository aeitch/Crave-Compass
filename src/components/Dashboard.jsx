import React, { useMemo } from 'react';
import { restaurants, liveTrends } from '../data/mockData';
import { calculateCraveScore } from '../utils/recommendationEngine';
import RecommendationCard from './RecommendationCard';
import Header from './Header';
import Footer from './Footer';
import { Smartphone, Search, Truck } from 'lucide-react';

const Dashboard = () => {
    // Flatten all menu items from all restaurants
    const allItems = useMemo(() => {
        return restaurants.flatMap(r => r.menu.map(m => ({ ...m, restaurantName: r.name })));
    }, []);

    // Calculate scores and sort
    const recommendedItems = useMemo(() => {
        return allItems
            .map(item => ({ ...item, score: calculateCraveScore(item) }))
            .sort((a, b) => b.score - a.score);
    }, [allItems]);

    return (
        <div className="min-h-screen bg-brand-dark flex flex-col">
            <Header trends={liveTrends} />

            <main className="flex-grow container mx-auto px-4 py-8">
                {/* Hero Section */}
                <div className="mb-16 text-center py-12">
                    <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
                        Don't know what to eat?
                    </h2>
                    <p className="text-gray-600 text-xl max-w-2xl mx-auto leading-relaxed">
                        We've analyzed your taste profile and local trends to find your perfect match.
                    </p>
                </div>

                {/* Top Recommendations */}
                <section className="mb-16">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-bold text-gray-900">Top Matches For You</h2>
                        <span className="text-brand-accent text-sm font-bold cursor-pointer hover:underline uppercase tracking-wide">View All</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {recommendedItems.slice(0, 4).map(item => (
                            <RecommendationCard key={item.id} item={item} score={item.score} />
                        ))}
                    </div>
                </section>

                {/* How to Order Section */}
                <section className="mb-16 bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">How to Order</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-accent">
                                <Search size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">1. Browse</h3>
                            <p className="text-gray-600">Explore our curated recommendations based on your taste.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-accent">
                                <Smartphone size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">2. Select</h3>
                            <p className="text-gray-600">Choose your favorite dish and customize it to your liking.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-accent">
                                <Truck size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">3. Enjoy</h3>
                            <p className="text-gray-600">Sit back and relax while we deliver hot food to your doorstep.</p>
                        </div>
                    </div>
                </section>

                {/* Trending Now Section */}
                <section className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Trending in Your Area</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {recommendedItems.slice(4, 7).map(item => (
                            <RecommendationCard key={item.id} item={item} score={item.score} />
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Dashboard;
