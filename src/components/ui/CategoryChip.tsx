import { motion } from 'framer-motion';
import type { Category, CategoryType } from '@/types';
import styles from './CategoryChip.module.css';

interface CategoryChipProps {
    category: Category;
    isSelected?: boolean;
    onClick?: () => void;
    variant?: 'default' | 'image';
}

export default function CategoryChip({
    category,
    isSelected = false,
    onClick,
    variant = 'default',
}: CategoryChipProps) {
    return (
        <motion.button
            className={`${styles.chip} ${styles[variant]} ${isSelected ? styles.selected : ''}`}
            onClick={onClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            {variant === 'image' ? (
                <>
                    <div className={styles.imageWrapper}>
                        <img src={category.image} alt={category.name} className={styles.image} />
                    </div>
                    <span className={styles.label}>{category.name}</span>
                </>
            ) : (
                <>
                    <span className={styles.icon}>{category.icon}</span>
                    <span className={styles.label}>{category.name}</span>
                </>
            )}
        </motion.button>
    );
}

interface CategoryListProps {
    categories: Category[];
    selectedCategory: CategoryType | 'all';
    onSelect: (category: CategoryType | 'all') => void;
    variant?: 'default' | 'image';
}

export function CategoryList({
    categories,
    selectedCategory,
    onSelect,
    variant = 'default',
}: CategoryListProps) {
    return (
        <div className={`${styles.list} ${variant === 'image' ? styles.imageList : ''}`}>
            {variant !== 'image' && (
                <motion.button
                    className={`${styles.chip} ${styles.default} ${selectedCategory === 'all' ? styles.selected : ''}`}
                    onClick={() => onSelect('all')}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <span className={styles.icon}>✨</span>
                    <span className={styles.label}>All</span>
                </motion.button>
            )}
            {categories.map((category) => (
                <CategoryChip
                    key={category.id}
                    category={category}
                    isSelected={selectedCategory === category.id}
                    onClick={() => onSelect(category.id)}
                    variant={variant}
                />
            ))}
        </div>
    );
}
