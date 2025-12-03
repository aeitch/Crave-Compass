import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useUser } from '../context/UserContext';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useUser();

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle Theme"
        >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
    );
};

export default ThemeToggle;
