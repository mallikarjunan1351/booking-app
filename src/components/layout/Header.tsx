import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search, Heart, User, SlidersHorizontal } from 'lucide-react';
import styles from './Header.module.css';

const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/favorites', icon: Heart, label: 'Favorites' },
    { path: '/filters', icon: SlidersHorizontal, label: 'Filters' },
    { path: '/profile', icon: User, label: 'Profile' },
];

export default function Header() {
    const location = useLocation();

    // Hide on onboarding
    if (location.pathname === '/onboarding') {
        return null;
    }

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <NavLink to="/" className={styles.logo}>
                    <span className={styles.logoIcon}>✈️</span>
                    <span className={styles.logoText}>
                        Stay<span className={styles.logoAccent}>Scape</span>
                    </span>
                </NavLink>

                <nav className={styles.nav}>
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                            >
                                <motion.div
                                    className={styles.navContent}
                                    whileHover={{ y: -2 }}
                                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                                >
                                    <Icon size={18} />
                                    <span>{item.label}</span>
                                </motion.div>
                                {isActive && (
                                    <motion.div
                                        className={styles.activeIndicator}
                                        layoutId="header-indicator"
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                            </NavLink>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
