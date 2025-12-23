import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Button from '@/components/ui/Button';
import styles from './Onboarding.module.css';

const slides = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=800&fit=crop',
        title: 'Stay In Style!',
        subtitle: 'Book With A Smile',
        description: 'Your perfect stay is just a reservation away, book now and make moments that matter.',
    },
];

export default function Onboarding() {
    const navigate = useNavigate();
    const { setHasSeenOnboarding } = useApp();

    const handleContinue = () => {
        setHasSeenOnboarding(true);
        navigate('/');
    };

    const handleSkip = () => {
        setHasSeenOnboarding(true);
        navigate('/');
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.logo}>
                    <span className={styles.logoIcon}>✈️</span>
                    <span className={styles.logoText}>
                        Stay<span className={styles.logoAccent}>Scape</span>
                    </span>
                </div>
            </div>

            <motion.div
                className={styles.imageContainer}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
            >
                <div className={styles.imageWrapper}>
                    <img
                        src={slides[0].image}
                        alt="Luxury property"
                        className={styles.image}
                    />
                    <div className={styles.imageOverlay} />
                </div>
            </motion.div>

            <motion.div
                className={styles.content}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
            >
                <h1 className={styles.title}>
                    {slides[0].title}
                    <br />
                    <span className={styles.subtitle}>{slides[0].subtitle}</span>
                </h1>
                <p className={styles.description}>{slides[0].description}</p>

                <div className={styles.pagination}>
                    <div className={`${styles.dot} ${styles.active}`} />
                    <div className={styles.dot} />
                    <div className={styles.dot} />
                </div>
            </motion.div>

            <motion.div
                className={styles.footer}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
            >
                <button className={styles.skipBtn} onClick={handleSkip}>
                    Skip
                </button>
                <Button
                    variant="primary"
                    size="lg"
                    onClick={handleContinue}
                    icon={<ArrowRight size={20} />}
                    iconPosition="right"
                    className={styles.continueBtn}
                >
                    Get Started
                </Button>
            </motion.div>
        </div>
    );
}
