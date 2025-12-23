import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Calendar, Users } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { properties } from '@/data/properties';
import { categories } from '@/data/categories';
import PropertyCard from '@/components/ui/PropertyCard';
import { CategoryList } from '@/components/ui/CategoryChip';
import styles from './Home.module.css';

export default function Home() {
    const navigate = useNavigate();
    const { selectedCategory, setSelectedCategory, searchQuery, setSearchQuery } = useApp();

    const filteredProperties = properties.filter((property) => {
        if (selectedCategory !== 'all' && property.category !== selectedCategory) {
            return false;
        }
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            return (
                property.name.toLowerCase().includes(query) ||
                property.location.toLowerCase().includes(query) ||
                property.country.toLowerCase().includes(query)
            );
        }
        return true;
    });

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
            {/* Search Section */}
            <section className={styles.searchSection}>
                <div className={styles.searchBar} onClick={() => navigate('/search')}>
                    <div className={styles.searchIcon}>
                        <Search size={20} />
                    </div>
                    <div className={styles.searchContent}>
                        <span className={styles.searchTitle}>Where Do You Want To Go?</span>
                        <span className={styles.searchSubtitle}>
                            <span>Date</span>
                            <span className={styles.dot}>•</span>
                            <span>Guests</span>
                            <span className={styles.dot}>•</span>
                            <span>Rooms</span>
                        </span>
                    </div>
                    <button className={styles.filterBtn} onClick={(e) => {
                        e.stopPropagation();
                        navigate('/filters');
                    }}>
                        <SlidersHorizontal size={20} />
                    </button>
                </div>
            </section>

            {/* Categories Section */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Categories</h2>
                    <button className={styles.seeAllBtn}>See All</button>
                </div>
                <CategoryList
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onSelect={setSelectedCategory}
                    variant="image"
                />
            </section>

            {/* Popular Properties Section */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Most popular</h2>
                    <button className={styles.seeAllBtn}>See All</button>
                </div>
                <motion.div
                    className={styles.propertyGrid}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {filteredProperties.map((property) => (
                        <PropertyCard
                            key={property.id}
                            property={property}
                            onClick={() => handlePropertyClick(property.id)}
                        />
                    ))}
                </motion.div>
                {filteredProperties.length === 0 && (
                    <div className={styles.emptyState}>
                        <p>No properties found for this category.</p>
                        <button onClick={() => setSelectedCategory('all')}>
                            Show all properties
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
}
