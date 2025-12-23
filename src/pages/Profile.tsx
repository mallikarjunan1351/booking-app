import { motion } from 'framer-motion';
import {
    Moon,
    Sun,
    Bell,
    CreditCard,
    HelpCircle,
    Settings,
    LogOut,
    ChevronRight,
    Shield,
    Gift,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import styles from './Profile.module.css';

const menuItems = [
    { icon: Bell, label: 'Notifications', badge: 3 },
    { icon: CreditCard, label: 'Payment Methods' },
    { icon: Gift, label: 'Rewards & Credits' },
    { icon: Shield, label: 'Privacy & Security' },
    { icon: Settings, label: 'Settings' },
    { icon: HelpCircle, label: 'Help & Support' },
];

export default function Profile() {
    const { user, isDarkMode, toggleDarkMode } = useApp();

    return (
        <div className={styles.container}>
            {/* Header */}
            <div className={styles.header}>
                <h1 className={styles.title}>Profile</h1>
                <motion.button
                    className={styles.themeToggle}
                    onClick={toggleDarkMode}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    <span>Dark Mode</span>
                    <div className={`${styles.toggle} ${isDarkMode ? styles.active : ''}`}>
                        <div className={styles.toggleDot} />
                    </div>
                </motion.button>
            </div>

            {/* User Card */}
            <motion.div
                className={styles.userCard}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <div className={styles.avatarWrapper}>
                    <img src={user?.avatar} alt={user?.name} className={styles.avatar} />
                    <div className={styles.avatarBadge}>✓</div>
                </div>
                <div className={styles.userInfo}>
                    <h2 className={styles.userName}>{user?.name}</h2>
                    <p className={styles.userEmail}>{user?.email}</p>
                </div>
                <button className={styles.editBtn}>Edit Profile</button>
            </motion.div>

            {/* Stats */}
            <div className={styles.stats}>
                <div className={styles.stat}>
                    <span className={styles.statValue}>12</span>
                    <span className={styles.statLabel}>Bookings</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.stat}>
                    <span className={styles.statValue}>4.9</span>
                    <span className={styles.statLabel}>Rating</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.stat}>
                    <span className={styles.statValue}>8</span>
                    <span className={styles.statLabel}>Reviews</span>
                </div>
            </div>

            {/* Menu */}
            <div className={styles.menu}>
                {menuItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <motion.button
                            key={item.label}
                            className={styles.menuItem}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + index * 0.05 }}
                            whileHover={{ backgroundColor: 'var(--bg-tertiary)' }}
                        >
                            <div className={styles.menuIcon}>
                                <Icon size={20} />
                            </div>
                            <span className={styles.menuLabel}>{item.label}</span>
                            {item.badge && (
                                <span className={styles.menuBadge}>{item.badge}</span>
                            )}
                            <ChevronRight size={18} className={styles.menuChevron} />
                        </motion.button>
                    );
                })}
            </div>

            {/* Logout */}
            <motion.button
                className={styles.logoutBtn}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                <LogOut size={20} />
                <span>Log Out</span>
            </motion.button>

            {/* Version */}
            <p className={styles.version}>StayScape v1.0.0</p>
        </div>
    );
}
