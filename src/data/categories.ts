import type { Category } from '@/types';

export const categories: Category[] = [
    {
        id: 'mountain',
        name: 'Mountain',
        icon: '🏔️',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=300&fit=crop',
    },
    {
        id: 'beach',
        name: 'Beach',
        icon: '🏖️',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop',
    },
    {
        id: 'design',
        name: 'Design',
        icon: '🏛️',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop',
    },
    {
        id: 'island',
        name: 'Island',
        icon: '🏝️',
        image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=400&h=300&fit=crop',
    },
    {
        id: 'city',
        name: 'City',
        icon: '🌆',
        image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=300&fit=crop',
    },
    {
        id: 'countryside',
        name: 'Countryside',
        icon: '🌾',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop',
    },
];

export const amenities = [
    { id: 'wifi', name: 'WiFi', icon: 'Wifi' },
    { id: 'parking', name: 'Free Parking', icon: 'Car' },
    { id: 'pool', name: 'Swimming Pool', icon: 'Waves' },
    { id: 'gym', name: 'Gym', icon: 'Dumbbell' },
    { id: 'spa', name: 'Spa', icon: 'Sparkles' },
    { id: 'restaurant', name: 'Restaurant', icon: 'UtensilsCrossed' },
    { id: 'bar', name: 'Bar', icon: 'Wine' },
    { id: 'ac', name: 'Air Conditioning', icon: 'Snowflake' },
    { id: 'kitchen', name: 'Kitchen', icon: 'ChefHat' },
    { id: 'tv', name: 'Smart TV', icon: 'Tv' },
    { id: 'washer', name: 'Washer', icon: 'Shirt' },
    { id: 'pets', name: 'Pet Friendly', icon: 'PawPrint' },
];

export const highlights = [
    { id: 'pool', name: 'Swimming pool', icon: 'Waves' },
    { id: 'kidFriendly', name: 'Kid friendly', icon: 'Baby' },
    { id: 'accessible', name: 'Chair accessible', icon: 'Accessibility' },
    { id: 'parking', name: 'Free parking', icon: 'Car' },
    { id: 'breakfast', name: 'Breakfast included', icon: 'Coffee' },
    { id: 'beachfront', name: 'Beachfront', icon: 'Umbrella' },
    { id: 'mountainView', name: 'Mountain view', icon: 'Mountain' },
    { id: 'cityView', name: 'City view', icon: 'Building' },
];
