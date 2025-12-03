import React from 'react';
import { Flame, Heart } from 'lucide-react';
import { useUser } from '../context/UserContext';

const RecommendationCard = ({ item, score, onClick }) => {
    const { favorites, toggleFavorite } = useUser();
    const isFavorite = favorites.some(fav => fav.id === item.id);

    return (
        <div
            onClick={onClick}
            className="bg-brand-card dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 hover:border-brand-accent transition-all duration-300 group relative cursor-pointer"
        >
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
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(item);
                    }}
                    className={`absolute top-3 left-3 p-2 rounded-full shadow-md transition-colors ${isFavorite ? 'bg-red-500 text-white' : 'bg-white/80 text-gray-400 hover:text-red-500'
                        }`}
                >
                    <Heart size={18} className={isFavorite ? 'fill-current' : ''} />
                </button>
            </div>
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{item.name}</h3>
                    <span className="text-brand-accent font-semibold">Rs. {item.price}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                    {item.tags.map(tag => (
                        <span key={tag} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-md">
                            {tag}
                        </span>
                    ))}
                </div>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        alert(`Added ${item.name} to your order!`);
                    }}
                    className="w-full bg-brand-accent text-white font-bold py-2 rounded-lg hover:bg-yellow-600 transition-colors shadow-md"
                >
                    Order Now
                </button>
            </div>
        </div>
    );
};

export default RecommendationCard;
