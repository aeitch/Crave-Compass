import React from 'react';
import { Flame, Clock } from 'lucide-react';

const RecommendationCard = ({ item, score }) => {
    return (
        <div className="bg-brand-card rounded-xl overflow-hidden shadow-lg border border-gray-200 hover:border-brand-accent transition-all duration-300 group">
            <div className="relative h-48 overflow-hidden">
                <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-brand-accent text-white font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                    <Flame size={16} />
                    {score}% Match
                </div>
            </div>
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                    <span className="text-brand-accent font-semibold">Rs. {item.price}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                    {item.tags.map(tag => (
                        <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
                            {tag}
                        </span>
                    ))}
                </div>
                <button className="w-full bg-brand-accent text-white font-bold py-2 rounded-lg hover:bg-yellow-600 transition-colors">
                    Order Now
                </button>
            </div>
        </div>
    );
};

export default RecommendationCard;
