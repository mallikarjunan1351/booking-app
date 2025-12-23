import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search as SearchIcon, MapPin, X, Clock } from 'lucide-react';
import { searchLocations } from '@/data/properties';
import { useApp } from '@/context/AppContext';
import Calendar from '@/components/ui/Calendar';
import Button from '@/components/ui/Button';
import styles from './Search.module.css';

export default function Search() {
    const navigate = useNavigate();
    const { searchQuery, setSearchQuery, dateRange, setDateRange } = useApp();
    const [showCalendar, setShowCalendar] = useState(false);

    const filteredLocations = searchLocations.filter((location) =>
        location.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleLocationSelect = (locationName: string) => {
        setSearchQuery(locationName);
        setShowCalendar(true);
    };

    const handleSearch = () => {
        navigate('/');
    };

    const clearSearch = () => {
        setSearchQuery('');
    };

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

                <div className={styles.searchBox}>
                    <SearchIcon size={20} className={styles.searchIcon} />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Where to?"
                        className={styles.searchInput}
                        autoFocus
                    />
                    {searchQuery && (
                        <motion.button
                            className={styles.clearBtn}
                            onClick={clearSearch}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <X size={18} />
                        </motion.button>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className={styles.content}>
                <AnimatePresence mode="wait">
                    {!showCalendar ? (
                        <motion.div
                            key="locations"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                        >
                            {/* Recent Searches */}
                            {!searchQuery && (
                                <section className={styles.section}>
                                    <h2 className={styles.sectionTitle}>
                                        <Clock size={18} />
                                        Recent Searches
                                    </h2>
                                    <div className={styles.locationList}>
                                        {searchLocations.slice(0, 3).map((location) => (
                                            <motion.button
                                                key={location.id}
                                                className={styles.locationItem}
                                                onClick={() => handleLocationSelect(location.name)}
                                                whileHover={{ backgroundColor: 'var(--bg-tertiary)' }}
                                            >
                                                <div className={styles.locationIcon}>
                                                    <Clock size={18} />
                                                </div>
                                                <div className={styles.locationInfo}>
                                                    <span className={styles.locationName}>{location.name}</span>
                                                    <span className={styles.locationCountry}>{location.country}</span>
                                                </div>
                                            </motion.button>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {/* Search Results */}
                            <section className={styles.section}>
                                <h2 className={styles.sectionTitle}>
                                    <MapPin size={18} />
                                    {searchQuery ? 'Search Results' : 'Popular Destinations'}
                                </h2>
                                <div className={styles.locationList}>
                                    {filteredLocations.map((location, index) => (
                                        <motion.button
                                            key={location.id}
                                            className={styles.locationItem}
                                            onClick={() => handleLocationSelect(location.name)}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            whileHover={{ backgroundColor: 'var(--bg-tertiary)' }}
                                        >
                                            <div className={styles.locationIcon}>
                                                <MapPin size={18} />
                                            </div>
                                            <div className={styles.locationInfo}>
                                                <span className={styles.locationName}>{location.name}</span>
                                                <span className={styles.locationCountry}>{location.country}</span>
                                            </div>
                                        </motion.button>
                                    ))}
                                    {filteredLocations.length === 0 && (
                                        <p className={styles.noResults}>No locations found</p>
                                    )}
                                </div>
                            </section>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="calendar"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className={styles.calendarSection}
                        >
                            <div className={styles.selectedLocation}>
                                <MapPin size={16} />
                                <span>{searchQuery}</span>
                                <button onClick={() => setShowCalendar(false)}>Change</button>
                            </div>

                            <h2 className={styles.sectionTitle}>Select Dates</h2>
                            <Calendar
                                checkIn={dateRange.checkIn}
                                checkOut={dateRange.checkOut}
                                onDateSelect={(checkIn, checkOut) => setDateRange({ checkIn, checkOut })}
                            />

                            <Button
                                variant="primary"
                                size="lg"
                                fullWidth
                                onClick={handleSearch}
                                className={styles.searchBtn}
                                disabled={!dateRange.checkIn || !dateRange.checkOut}
                            >
                                Search Properties
                            </Button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
