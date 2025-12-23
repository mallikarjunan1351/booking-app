import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Building2, Umbrella, Mountain } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Button from '@/components/ui/Button';
import Counter from '@/components/ui/Counter';
import styles from './Filters.module.css';

const destinationTypes = [
    { id: 'all', label: 'Any', icon: null },
    { id: 'city', label: 'City', icon: Building2 },
    { id: 'beach', label: 'Beach Front', icon: Umbrella },
    { id: 'mountain', label: 'Mountain', icon: Mountain },
];

const ratingOptions = [
    { value: null, label: 'Any' },
    { value: 5, label: '5.0' },
    { value: 4, label: '4.0' },
    { value: 3, label: '3.0' },
];

export default function Filters() {
    const navigate = useNavigate();
    const { filters, setFilters, resetFilters } = useApp();

    const handleSearch = () => {
        navigate('/');
    };

    const updateFilter = <K extends keyof typeof filters>(
        key: K,
        value: (typeof filters)[K]
    ) => {
        setFilters({ ...filters, [key]: value });
    };

    const priceMin = filters.priceRange[0];
    const priceMax = filters.priceRange[1];

    return (
        <div className={styles.container}>
            {/* Header */}
            <div className={styles.header}>
                <motion.button
                    className={styles.backBtn}
                    onClick={() => navigate(-1)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <ArrowLeft size={20} />
                </motion.button>
                <h1 className={styles.title}>Filters</h1>
                <div className={styles.spacer} />
            </div>

            {/* Content */}
            <div className={styles.content}>
                {/* Destination Type */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Destination Type</h2>
                    <div className={styles.chips}>
                        {destinationTypes.map((type) => {
                            const Icon = type.icon;
                            const isSelected = filters.destinationType === type.id;
                            return (
                                <motion.button
                                    key={type.id}
                                    className={`${styles.chip} ${isSelected ? styles.selected : ''}`}
                                    onClick={() => updateFilter('destinationType', type.id as any)}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    {Icon && <Icon size={18} />}
                                    <span>{type.label}</span>
                                </motion.button>
                            );
                        })}
                    </div>
                </section>

                {/* Price Range */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Price</h2>
                    <div className={styles.priceInputs}>
                        <div className={styles.priceInput}>
                            <label>Minimum</label>
                            <div className={styles.priceValue}>${priceMin}</div>
                        </div>
                        <div className={styles.priceInput}>
                            <label>Maximum</label>
                            <div className={styles.priceValue}>${priceMax}</div>
                        </div>
                    </div>
                    <div className={styles.priceSlider}>
                        <div className={styles.sliderTrack}>
                            <div
                                className={styles.sliderFill}
                                style={{
                                    left: `${(priceMin / 1500) * 100}%`,
                                    right: `${100 - (priceMax / 1500) * 100}%`,
                                }}
                            />
                        </div>
                        <input
                            type="range"
                            min={0}
                            max={1500}
                            value={priceMin}
                            onChange={(e) =>
                                updateFilter('priceRange', [
                                    Math.min(Number(e.target.value), priceMax - 50),
                                    priceMax,
                                ])
                            }
                            className={styles.rangeInput}
                        />
                        <input
                            type="range"
                            min={0}
                            max={1500}
                            value={priceMax}
                            onChange={(e) =>
                                updateFilter('priceRange', [
                                    priceMin,
                                    Math.max(Number(e.target.value), priceMin + 50),
                                ])
                            }
                            className={styles.rangeInput}
                        />
                    </div>
                </section>

                {/* Rating */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Rating</h2>
                    <div className={styles.ratingOptions}>
                        {ratingOptions.map((option) => {
                            const isSelected = filters.rating === option.value;
                            return (
                                <motion.button
                                    key={option.label}
                                    className={`${styles.ratingChip} ${isSelected ? styles.selected : ''}`}
                                    onClick={() => updateFilter('rating', option.value)}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    {option.value && '⭐'} {option.label}
                                </motion.button>
                            );
                        })}
                    </div>
                </section>

                {/* Rooms and Beds */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Rooms and Beds</h2>
                    <div className={styles.counters}>
                        <Counter
                            label="Bedrooms"
                            value={filters.bedrooms}
                            onChange={(value) => updateFilter('bedrooms', value)}
                            min={1}
                            max={10}
                        />
                        <Counter
                            label="Beds"
                            value={filters.beds}
                            onChange={(value) => updateFilter('beds', value)}
                            min={1}
                            max={10}
                        />
                    </div>
                </section>
            </div>

            {/* Footer */}
            <div className={styles.footer}>
                <Button
                    variant="outline"
                    size="lg"
                    onClick={resetFilters}
                    className={styles.clearBtn}
                >
                    Clear All
                </Button>
                <Button
                    variant="primary"
                    size="lg"
                    onClick={handleSearch}
                    className={styles.searchBtn}
                >
                    Search
                </Button>
            </div>
        </div>
    );
}
