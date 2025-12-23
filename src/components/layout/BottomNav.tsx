import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search, Heart, User, SlidersHorizontal } from 'lucide-react';
import styles from './BottomNav.module.css';

const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/favorites', icon: Heart, label: 'Favorites' },
    { path: '/filters', icon: SlidersHorizontal, label: 'Filters' },
    { path: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNav() {
    const location = useLocation();

    // Hide on onboarding and property details
    if (location.pathname === '/onboarding' || location.pathname.startsWith('/property/')) {
        return null;
    }

    return (
        <nav className={styles.nav}>
            <div className={styles.container}>
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={`${styles.item} ${isActive ? styles.active : ''}`}
                        >
                            <motion.div
                                className={styles.iconWrapper}
                                animate={{
                                    scale: isActive ? 1.1 : 1,
                                    y: isActive ? -2 : 0,
                                }}
                                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                            >
                                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                                {isActive && (
                                    <motion.div
                                        className={styles.indicator}
                                        layoutId="nav-indicator"
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                            </motion.div>
                            <span className={styles.label}>{item.label}</span>
                        </NavLink>
                    );
                })}
            </div>
        </nav>
    );
}
