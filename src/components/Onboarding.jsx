import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { Flame, Wallet, Check } from 'lucide-react';

const Onboarding = () => {
    const { updatePreferences, completeOnboarding } = useUser();
    const [step, setStep] = useState(1);
    const [localPrefs, setLocalPrefs] = useState({
        spicyTolerance: 'Medium',
        budget: 'Medium',
        dietary: []
    });

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1);
        } else {
            updatePreferences(localPrefs);
            completeOnboarding();
        }
    };

    const toggleDietary = (option) => {
        setLocalPrefs(prev => {
            if (prev.dietary.includes(option)) {
                return { ...prev, dietary: prev.dietary.filter(d => d !== option) };
            }
            return { ...prev, dietary: [...prev.dietary, option] };
        });
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 max-w-md w-full shadow-2xl transition-colors">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 text-center">Welcome to CraveCompass</h2>
                <p className="text-gray-500 dark:text-gray-400 text-center mb-8">Let's personalize your experience.</p>

                {step === 1 && (
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <Flame className="text-brand-accent" /> How spicy do you like it?
                        </h3>
                        <div className="space-y-3">
                            {['Low', 'Medium', 'High'].map(level => (
                                <button
                                    key={level}
                                    onClick={() => setLocalPrefs({ ...localPrefs, spicyTolerance: level })}
                                    className={`w-full p-4 rounded-xl border-2 text-left font-bold transition-all ${localPrefs.spicyTolerance === level
                                        ? 'border-brand-accent bg-brand-accent/10 text-brand-accent'
                                        : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                                        }`}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <Wallet className="text-brand-accent" /> What's your budget?
                        </h3>
                        <div className="space-y-3">
                            {['Low', 'Medium', 'High'].map(level => (
                                <button
                                    key={level}
                                    onClick={() => setLocalPrefs({ ...localPrefs, budget: level })}
                                    className={`w-full p-4 rounded-xl border-2 text-left font-bold transition-all ${localPrefs.budget === level
                                        ? 'border-brand-accent bg-brand-accent/10 text-brand-accent'
                                        : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                                        }`}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <Check className="text-brand-accent" /> Dietary Restrictions?
                        </h3>
                        <div className="space-y-3 mb-8">
                            {['Vegetarian', 'Vegan', 'Gluten-Free', 'Halal'].map(option => (
                                <button
                                    key={option}
                                    onClick={() => toggleDietary(option)}
                                    className={`w-full p-4 rounded-xl border-2 text-left font-bold transition-all flex justify-between items-center ${localPrefs.dietary.includes(option)
                                        ? 'border-brand-accent bg-brand-accent/10 text-brand-accent'
                                        : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                                        }`}
                                >
                                    {option}
                                    {localPrefs.dietary.includes(option) && <Check size={20} />}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <div className="mt-8 flex justify-end">
                    <button
                        onClick={handleNext}
                        className="bg-brand-accent text-white px-8 py-3 rounded-xl font-bold hover:bg-yellow-600 transition-colors"
                    >
                        {step === 3 ? 'Get Started' : 'Next'}
                    </button>
                </div>

                <div className="mt-4 flex justify-center gap-2">
                    {[1, 2, 3].map(i => (
                        <div key={i} className={`h-2 w-2 rounded-full ${step === i ? 'bg-brand-accent' : 'bg-gray-200 dark:bg-gray-700'}`} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Onboarding;
