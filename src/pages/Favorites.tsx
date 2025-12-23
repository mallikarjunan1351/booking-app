import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { properties } from '@/data/properties';
import PropertyCard from '@/components/ui/PropertyCard';
import styles from './Favorites.module.css';

export default function Favorites() {
    const navigate = useNavigate();
    const { favorites } = useApp();

    const favoriteProperties = properties.filter((p) => favorites.includes(p.id));

    const handlePropertyClick = (propertyId: string) => {
        navigate(`/property/${propertyId}`);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Favorites</h1>
                <span className={styles.count}>{favorites.length} saved</span>
            </div>

            {favoriteProperties.length > 0 ? (
                <motion.div
                    className={styles.grid}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {favoriteProperties.map((property) => (
                        <PropertyCard
                            key={property.id}
                            property={property}
                            onClick={() => handlePropertyClick(property.id)}
                        />
                    ))}
                </motion.div>
            ) : (
                <motion.div
                    className={styles.emptyState}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className={styles.emptyIcon}>
                        <Heart size={48} />
                    </div>
                    <h2 className={styles.emptyTitle}>No favorites yet</h2>
                    <p className={styles.emptyText}>
                        Start exploring and save your favorite properties here.
                    </p>
                    <motion.button
                        className={styles.exploreBtn}
                        onClick={() => navigate('/')}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        Explore Properties
                    </motion.button>
                </motion.div>
            )}
        </div>
    );
}
