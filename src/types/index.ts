// TypeScript Types for StayScape Booking App

export interface Property {
    id: string;
    name: string;
    location: string;
    country: string;
    description: string;
    price: number;
    currency: string;
    rating: number;
    reviewCount: number;
    images: string[];
    category: CategoryType;
    beds: number;
    baths: number;
    guests: number;
    amenities: Amenity[];
    highlights: Highlight[];
    isFavorite?: boolean;
}

export type CategoryType = 'mountain' | 'beach' | 'design' | 'island' | 'city' | 'countryside';

export interface Category {
    id: CategoryType;
    name: string;
    icon: string;
    image: string;
}

export interface Amenity {
    id: string;
    name: string;
    icon: string;
}

export interface Highlight {
    id: string;
    name: string;
    icon: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatar: string;
    memberSince: string;
}

export interface Booking {
    id: string;
    propertyId: string;
    userId: string;
    checkIn: Date;
    checkOut: Date;
    guests: number;
    totalPrice: number;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    createdAt: Date;
}

export interface Filters {
    destinationType: CategoryType | 'all';
    priceRange: [number, number];
    rating: number | null;
    bedrooms: number;
    beds: number;
    guests: number;
}

export interface DateRange {
    checkIn: Date | null;
    checkOut: Date | null;
}

export interface SearchLocation {
    id: string;
    name: string;
    country: string;
    type: 'city' | 'region' | 'country';
}
