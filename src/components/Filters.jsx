import React from 'react';
import { Filter } from 'lucide-react';

const Filters = ({ filters, onFilterChange }) => {
    const cuisines = ["All", "Burger", "Pizza", "Indian", "Sushi", "Italian", "FastFood"];
    const prices = [
        { label: "All Prices", value: "all" },
        { label: "Under Rs. 2000", value: "low" },
        { label: "Rs. 2000 - 3000", value: "medium" },
        { label: "Above Rs. 3000", value: "high" },
    ];
    const ratings = [
        { label: "All Ratings", value: "all" },
        { label: "4.5+ Stars", value: "4.5" },
        { label: "4.0+ Stars", value: "4.0" },
    ];

    return (
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
            <div className="flex items-center gap-2 text-gray-600 font-medium mr-2">
                <Filter size={20} />
                <span>Filters:</span>
            </div>

            <select
                className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:border-brand-accent transition-colors"
                value={filters.cuisine}
                onChange={(e) => onFilterChange('cuisine', e.target.value)}
            >
                {cuisines.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <select
                className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:border-brand-accent transition-colors"
                value={filters.price}
                onChange={(e) => onFilterChange('price', e.target.value)}
            >
                {prices.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
            </select>

            <select
                className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:border-brand-accent transition-colors"
                value={filters.rating}
                onChange={(e) => onFilterChange('rating', e.target.value)}
            >
                {ratings.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>
        </div>
    );
};

export default Filters;
