import React from 'react';
import { TrendingUp } from 'lucide-react';

const LiveTicker = ({ trends }) => {
    return (
        <div className="bg-brand-accent/10 border-y border-brand-accent/20 py-2 overflow-hidden flex items-center relative">
            <div className="px-4 text-brand-accent font-bold flex items-center gap-2 whitespace-nowrap z-10 bg-[#fffbf2] dark:bg-gray-900 h-full absolute left-0 transition-colors">
                <TrendingUp size={18} />
                LIVE IN YOUR AREA:
            </div>
            <div className="flex animate-scroll whitespace-nowrap gap-8 pl-48">
                {trends.map((trend, idx) => (
                    <span key={idx} className="text-gray-600 font-medium">
                        <span className="text-gray-900 font-bold">{trend.tag}</span> is trending ({trend.velocity}% surge)
                    </span>
                ))}
                {/* Duplicate for seamless loop */}
                {trends.map((trend, idx) => (
                    <span key={`dup-${idx}`} className="text-gray-600 font-medium">
                        <span className="text-gray-900 font-bold">{trend.tag}</span> is trending ({trend.velocity}% surge)
                    </span>
                ))}
            </div>
        </div>
    );
};

export default LiveTicker;
