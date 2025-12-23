import { motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import styles from './Counter.module.css';

interface CounterProps {
    label: string;
    value: number;
    min?: number;
    max?: number;
    onChange: (value: number) => void;
}

export default function Counter({
    label,
    value,
    min = 1,
    max = 10,
    onChange,
}: CounterProps) {
    const handleDecrement = () => {
        if (value > min) {
            onChange(value - 1);
        }
    };

    const handleIncrement = () => {
        if (value < max) {
            onChange(value + 1);
        }
    };

    return (
        <div className={styles.counter}>
            <span className={styles.label}>{label}</span>
            <div className={styles.controls}>
                <motion.button
                    className={styles.btn}
                    onClick={handleDecrement}
                    disabled={value <= min}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Decrease ${label}`}
                >
                    <Minus size={16} />
                </motion.button>
                <span className={styles.value}>{value}</span>
                <motion.button
                    className={styles.btn}
                    onClick={handleIncrement}
                    disabled={value >= max}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Increase ${label}`}
                >
                    <Plus size={16} />
                </motion.button>
            </div>
        </div>
    );
}
