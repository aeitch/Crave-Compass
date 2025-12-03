import React, { useState } from 'react';
import { X, Star, ThumbsUp, ThumbsDown, Clock, Flame } from 'lucide-react';

const DishDetail = ({ item, onClose }) => {
    const [feedback, setFeedback] = useState(null); // 'up' or 'down'

    // Mock reviews data
    const reviews = [
        { id: 1, user: "Sarah M.", rating: 5, text: "Absolutely delicious! The flavors are perfectly balanced." },
        { id: 2, user: "John D.", rating: 4, text: "Great portion size, but a bit too spicy for me." },
        { id: 3, user: "Emily R.", rating: 5, text: "Best I've had in a long time. Highly recommend!" },
    ];

    const handleFeedback = (type) => {
        setFeedback(prev => prev === type ? null : type);
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] overflow-y-auto p-4 flex items-center justify-center" style={{ zIndex: 100 }}>
            <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col md:flex-row transition-colors">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full z-10 transition-colors"
                >
                    <X size={20} />
                </button>

                {/* Image Section */}
                <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                    <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                        <h2 className="text-3xl font-bold mb-2">{item.name}</h2>
                        <p className="text-lg opacity-90">{item.restaurantName}</p>
                    </div>
                </div>

                {/* Content Section */}
                <div className="w-full md:w-1/2 p-8 dark:text-gray-100">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <span className="text-3xl font-bold text-brand-accent">Rs. {item.price}</span>
                            <div className="flex items-center gap-1 mt-1 text-yellow-500">
                                <Star className="fill-current" size={18} />
                                <span className="font-bold text-gray-900 dark:text-white">{item.rating}</span>
                                <span className="text-gray-400 text-sm">({reviews.length} reviews)</span>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => handleFeedback('up')}
                                className={`p-2 rounded-full border transition-colors ${feedback === 'up' ? 'bg-green-100 border-green-500 text-green-600' : 'border-gray-200 dark:border-gray-700 text-gray-400 hover:border-green-500 hover:text-green-500'}`}
                            >
                                <ThumbsUp size={20} className={feedback === 'up' ? 'fill-current' : ''} />
                            </button>
                            <button
                                onClick={() => handleFeedback('down')}
                                className={`p-2 rounded-full border transition-colors ${feedback === 'down' ? 'bg-red-100 border-red-500 text-red-600' : 'border-gray-200 dark:border-gray-700 text-gray-400 hover:border-red-500 hover:text-red-500'}`}
                            >
                                <ThumbsDown size={20} className={feedback === 'down' ? 'fill-current' : ''} />
                            </button>
                        </div>
                    </div>

                    {/* Why Recommended */}
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800 mb-8">
                        <h3 className="font-bold text-blue-900 dark:text-blue-300 mb-2 flex items-center gap-2">
                            <Flame size={18} className="text-blue-600 dark:text-blue-400" /> Why we recommend this
                        </h3>
                        <p className="text-blue-800 dark:text-blue-200 text-sm leading-relaxed">
                            Based on your love for <strong>{item.tags[0]}</strong> and your preference for <strong>{item.category}</strong> options, this is a <strong>{Math.round(item.score)}% match</strong> for you!
                        </p>
                    </div>

                    {/* Ingredients/Tags */}
                    <div className="mb-8">
                        <h3 className="font-bold text-gray-900 dark:text-white mb-3">Tags & Ingredients</h3>
                        <div className="flex flex-wrap gap-2">
                            {item.tags.map(tag => (
                                <span key={tag} className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-sm font-medium">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Reviews Preview */}
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Recent Reviews</h3>
                        <div className="space-y-4">
                            {reviews.map(review => (
                                <div key={review.id} className="border-b border-gray-100 dark:border-gray-800 pb-4 last:border-0">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="font-bold text-gray-900 dark:text-white text-sm">{review.user}</span>
                                        <div className="flex text-yellow-400">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={12} className={i < review.rating ? 'fill-current' : 'text-gray-200 dark:text-gray-700'} />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm">{review.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800">
                        <button
                            onClick={() => alert(`Added ${item.name} to your order!`)}
                            className="w-full bg-brand-accent text-white font-bold py-3 rounded-xl hover:bg-yellow-600 transition-colors shadow-lg shadow-brand-accent/20"
                        >
                            Add to Order - Rs. {item.price}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DishDetail;
