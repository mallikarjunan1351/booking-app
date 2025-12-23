import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Filters, DateRange, User, CategoryType } from '@/types';

interface AppContextType {
    // Theme
    isDarkMode: boolean;
    toggleDarkMode: () => void;

    // User
    user: User | null;

    // Favorites
    favorites: string[];
    toggleFavorite: (propertyId: string) => void;
    isFavorite: (propertyId: string) => boolean;

    // Filters
    filters: Filters;
    setFilters: (filters: Filters) => void;
    resetFilters: () => void;

    // Date Selection
    dateRange: DateRange;
    setDateRange: (range: DateRange) => void;

    // Search
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    selectedCategory: CategoryType | 'all';
    setSelectedCategory: (category: CategoryType | 'all') => void;

    // Onboarding
    hasSeenOnboarding: boolean;
    setHasSeenOnboarding: (seen: boolean) => void;
}

const defaultFilters: Filters = {
    destinationType: 'all',
    priceRange: [20, 1500],
    rating: null,
    bedrooms: 1,
    beds: 1,
    guests: 2,
};

const defaultDateRange: DateRange = {
    checkIn: null,
    checkOut: null,
};

const mockUser: User = {
    id: '1',
    name: 'Rakib Kowshar',
    email: 'hellorakib.rk@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    memberSince: '2023',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    // Theme
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const saved = localStorage.getItem('stayscape-theme');
        return saved === 'dark';
    });

    // Favorites
    const [favorites, setFavorites] = useState<string[]>(() => {
        const saved = localStorage.getItem('stayscape-favorites');
        return saved ? JSON.parse(saved) : [];
    });

    // Filters
    const [filters, setFiltersState] = useState<Filters>(defaultFilters);

    // Date Range
    const [dateRange, setDateRange] = useState<DateRange>(defaultDateRange);

    // Search
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'all'>('all');

    // Onboarding
    const [hasSeenOnboarding, setHasSeenOnboardingState] = useState(() => {
        return localStorage.getItem('stayscape-onboarding') === 'true';
    });

    // Effects
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
        localStorage.setItem('stayscape-theme', isDarkMode ? 'dark' : 'light');
    }, [isDarkMode]);

    useEffect(() => {
        localStorage.setItem('stayscape-favorites', JSON.stringify(favorites));
    }, [favorites]);

    // Handlers
    const toggleDarkMode = () => setIsDarkMode(prev => !prev);

    const toggleFavorite = (propertyId: string) => {
        setFavorites(prev =>
            prev.includes(propertyId)
                ? prev.filter(id => id !== propertyId)
                : [...prev, propertyId]
        );
    };

    const isFavorite = (propertyId: string) => favorites.includes(propertyId);

    const setFilters = (newFilters: Filters) => setFiltersState(newFilters);

    const resetFilters = () => setFiltersState(defaultFilters);

    const setHasSeenOnboarding = (seen: boolean) => {
        setHasSeenOnboardingState(seen);
        localStorage.setItem('stayscape-onboarding', String(seen));
    };

    const value: AppContextType = {
        isDarkMode,
        toggleDarkMode,
        user: mockUser,
        favorites,
        toggleFavorite,
        isFavorite,
        filters,
        setFilters,
        resetFilters,
        dateRange,
        setDateRange,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        hasSeenOnboarding,
        setHasSeenOnboarding,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
