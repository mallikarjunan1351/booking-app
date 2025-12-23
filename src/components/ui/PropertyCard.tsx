import { motion } from 'framer-motion';
import { Heart, Star, MapPin, Bed, Bath, Users } from 'lucide-react';
import type { Property } from '@/types';
import { useApp } from '@/context/AppContext';
import styles from './PropertyCard.module.css';

interface PropertyCardProps {
    property: Property;
    onClick?: () => void;
    variant?: 'default' | 'compact' | 'featured';
}

export default function PropertyCard({ property, onClick, variant = 'default' }: PropertyCardProps) {
    const { toggleFavorite, isFavorite } = useApp();
    const favorite = isFavorite(property.id);

    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        toggleFavorite(property.id);
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: property.currency,
            minimumFractionDigits: 0,
        }).format(price);
    };

    const formatRating = (rating: number) => {
        return rating.toFixed(1);
    };

    const formatReviewCount = (count: number) => {
        if (count >= 1000) {
            return `${(count / 1000).toFixed(1)}K`;
        }
        return count.toString();
    };

    return (
        <motion.article
            className={`${styles.card} ${styles[variant]}`}
            onClick={onClick}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className={styles.imageContainer}>
                <img
                    src={property.images[0]}
                    alt={property.name}
                    className={styles.image}
                    loading="lazy"
                />
                <motion.button
                    className={`${styles.favoriteBtn} ${favorite ? styles.active : ''}`}
                    onClick={handleFavoriteClick}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                    <Heart fill={favorite ? 'currentColor' : 'none'} size={20} />
                </motion.button>
                {variant === 'featured' && (
                    <div className={styles.priceBadge}>
                        {formatPrice(property.price)}<span>/night</span>
                    </div>
                )}
            </div>

            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.name}>{property.name}</h3>
                    {variant !== 'compact' && (
                        <div className={styles.price}>
                            {formatPrice(property.price)}
                        </div>
                    )}
                </div>

                <div className={styles.location}>
                    <MapPin size={14} />
                    <span>{property.location}, {property.country}</span>
                </div>

                <div className={styles.rating}>
                    <Star size={14} fill="var(--color-warning)" stroke="var(--color-warning)" />
                    <span className={styles.ratingValue}>{formatRating(property.rating)}</span>
                    <span className={styles.reviewCount}>({formatReviewCount(property.reviewCount)})</span>
                </div>

                {variant === 'default' && (
                    <div className={styles.details}>
                        <div className={styles.detail}>
                            <Bed size={14} />
                            <span>{property.beds} Beds</span>
                        </div>
                        <div className={styles.detail}>
                            <Bath size={14} />
                            <span>{property.baths} Baths</span>
                        </div>
                        <div className={styles.detail}>
                            <Users size={14} />
                            <span>{property.guests} Guests</span>
                        </div>
                    </div>
                )}
            </div>
        </motion.article>
    );
}
