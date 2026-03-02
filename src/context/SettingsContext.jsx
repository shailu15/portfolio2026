import React, { createContext, useState, useEffect, useContext } from 'react';

const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
    const [settings, setSettings] = useState({
        github: '',
        twitter: '',
        linkedin: ''
    });
    const [isLoading, setIsLoading] = useState(true);

    // Fetch settings from MongoDB API on mount
    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            setIsLoading(true);
            const res = await fetch('http://localhost:5000/api/settings');
            if (res.ok) {
                const data = await res.json();
                setSettings({
                    github: data.github || '',
                    twitter: data.twitter || '',
                    linkedin: data.linkedin || ''
                });
            } else {
                console.error('Failed to fetch settings');
            }
        } catch (err) {
            console.error('API connection error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const updateSettings = async (newSettings) => {
        try {
            const res = await fetch('http://localhost:5000/api/settings', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newSettings)
            });

            if (res.ok) {
                const updatedData = await res.json();
                setSettings({
                    github: updatedData.github || '',
                    twitter: updatedData.twitter || '',
                    linkedin: updatedData.linkedin || ''
                });
                return true;
            } else {
                console.error('Failed to update settings');
                return false;
            }
        } catch (err) {
            console.error('Error updating settings:', err);
            return false;
        }
    };

    return (
        <SettingsContext.Provider value={{ settings, updateSettings, isLoading }}>
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = () => useContext(SettingsContext);
