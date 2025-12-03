import React, { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
    const [preferences, setPreferences] = useState({
        spicyTolerance: 'Medium', // Low, Medium, High
        dietary: [], // Vegetarian, Vegan, Gluten-Free
        budget: 'Medium', // Low, Medium, High
        onboardingCompleted: false
    });

    const [favorites, setFavorites] = useState([]);

    const toggleFavorite = (item) => {
        setFavorites(prev => {
            if (prev.find(fav => fav.id === item.id)) {
                return prev.filter(fav => fav.id !== item.id);
            }
            return [...prev, item];
        });
    };

    const updatePreferences = (newPrefs) => {
        setPreferences(prev => ({ ...prev, ...newPrefs }));
    };

    const completeOnboarding = () => {
        setPreferences(prev => ({ ...prev, onboardingCompleted: true }));
    };

    const [theme, setTheme] = useState('light');

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const [location, setLocation] = useState('New York, NY');

    return (
        <UserContext.Provider value={{
            preferences,
            favorites,
            toggleFavorite,
            updatePreferences,
            completeOnboarding,
            theme,
            toggleTheme,
            location,
            setLocation
        }}>
            {children}
        </UserContext.Provider>
    );
};
