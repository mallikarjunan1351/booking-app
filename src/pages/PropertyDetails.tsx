import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    Heart,
    Star,
    MapPin,
    Bed,
    Bath,
    Users,
    Waves,
    Baby,
    Accessibility,
    Car,
    Share2,
    ChevronRight,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { properties } from '@/data/properties';
import Button from '@/components/ui/Button';
import styles from './PropertyDetails.module.css';

const iconMap: Record<string, React.ReactNode> = {
    Waves: <Waves size={18} />,
    Baby: <Baby size={18} />,
    Accessibility: <Accessibility size={18} />,
    Car: <Car size={18} />,
};

export default function PropertyDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { toggleFavorite, isFavorite, dateRange } = useApp();

    const property = properties.find((p) => p.id === id);

    if (!property) {
        return (
            <div className={styles.notFound}>
                <h2>Property not found</h2>
                <Button onClick={() => navigate('/')}>Go back home</Button>
            </div>
        );
    }

    const favorite = isFavorite(property.id);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: property.currency,
            minimumFractionDigits: 0,
        }).format(price);
    };

    const formatReviewCount = (count: number) => {
        if (count >= 1000) {
            return `${(count / 1000).toFixed(1)}k reviews`;
        }
        return `${count} reviews`;
    };

    const calculateNights = () => {
        if (dateRange.checkIn && dateRange.checkOut) {
            const diff = dateRange.checkOut.getTime() - dateRange.checkIn.getTime();
            return Math.ceil(diff / (1000 * 60 * 60 * 24));
        }
        return 4; // Default nights
    };

    const nights = calculateNights();
    const totalPrice = property.price * nights;

    return (
        <div className={styles.container}>
            {/* Hero Image */}
            <div className={styles.hero}>
                <motion.img
                    src={property.images[0]}
                    alt={property.name}
                    className={styles.heroImage}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6 }}
                />
                <div className={styles.heroOverlay} />

                {/* Navigation */}
                <div className={styles.heroNav}>
                    <motion.button
                        className={styles.navBtn}
                        onClick={() => navigate(-1)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <ArrowLeft size={20} />
                    </motion.button>
                    <div className={styles.navActions}>
                        <motion.button
                            className={styles.navBtn}
                            onClick={() => { }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Share2 size={20} />
                        </motion.button>
                        <motion.button
                            className={`${styles.navBtn} ${favorite ? styles.favoriteActive : ''}`}
                            onClick={() => toggleFavorite(property.id)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Heart size={20} fill={favorite ? 'currentColor' : 'none'} />
                        </motion.button>
                    </div>
                </div>

                {/* Image Indicators */}
                <div className={styles.imageIndicators}>
                    {property.images.map((_, index) => (
                        <div
                            key={index}
                            className={`${styles.indicator} ${index === 0 ? styles.active : ''}`}
                        />
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className={styles.content}>
                {/* Header */}
                <div className={styles.header}>
                    <h1 className={styles.name}>{property.name}</h1>
                    <div className={styles.locationRow}>
                        <MapPin size={16} />
                        <span>{property.location}, {property.country}</span>
                    </div>
                    <div className={styles.ratingRow}>
                        <div className={styles.rating}>
                            <Star size={16} fill="var(--color-warning)" stroke="var(--color-warning)" />
                            <span className={styles.ratingValue}>{property.rating.toFixed(1)}</span>
                            <span className={styles.reviewCount}>({formatReviewCount(property.reviewCount)})</span>
                        </div>
                        <ChevronRight size={16} className={styles.chevron} />
                    </div>
                </div>

                {/* Quick Info */}
                <div className={styles.quickInfo}>
                    <div className={styles.infoItem}>
                        <Users size={18} />
                        <span>{property.guests} Guests</span>
                    </div>
                    <div className={styles.infoItem}>
                        <Bed size={18} />
                        <span>{property.beds} Beds</span>
                    </div>
                    <div className={styles.infoItem}>
                        <Bath size={18} />
                        <span>{property.baths} Baths</span>
                    </div>
                </div>

                {/* Highlights */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Highlights</h2>
                    <div className={styles.highlights}>
                        {property.highlights.map((highlight) => (
                            <div key={highlight.id} className={styles.highlight}>
                                {iconMap[highlight.icon] || <Waves size={18} />}
                                <span>{highlight.name}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Description */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Description</h2>
                    <p className={styles.description}>
                        {property.description.slice(0, 120)}...
                        <button className={styles.moreBtn}>More</button>
                    </p>
                </section>
            </div>

            {/* Bottom Bar */}
            <div className={styles.bottomBar}>
                <div className={styles.priceInfo}>
                    <div className={styles.totalPrice}>{formatPrice(totalPrice)} Total</div>
                    <div className={styles.priceDetails}>
                        {nights} days · {formatPrice(property.price)}/night
                    </div>
                </div>
                <Button
                    variant="primary"
                    size="lg"
                    className={styles.bookBtn}
                    onClick={() => { }}
                >
                    Book Now
                </Button>
            </div>
        </div>
    );
}
