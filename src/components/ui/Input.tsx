import { type InputHTMLAttributes, forwardRef } from 'react';
import { Search } from 'lucide-react';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, icon, iconPosition = 'left', className = '', ...props }, ref) => {
        return (
            <div className={`${styles.wrapper} ${className}`}>
                {label && <label className={styles.label}>{label}</label>}
                <div className={`${styles.inputContainer} ${error ? styles.hasError : ''}`}>
                    {icon && iconPosition === 'left' && (
                        <span className={styles.iconLeft}>{icon}</span>
                    )}
                    <input
                        ref={ref}
                        className={`${styles.input} ${icon && iconPosition === 'left' ? styles.hasIconLeft : ''} ${icon && iconPosition === 'right' ? styles.hasIconRight : ''}`}
                        {...props}
                    />
                    {icon && iconPosition === 'right' && (
                        <span className={styles.iconRight}>{icon}</span>
                    )}
                </div>
                {error && <span className={styles.error}>{error}</span>}
            </div>
        );
    }
);

Input.displayName = 'Input';
export default Input;

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
    onSearch?: (value: string) => void;
}

export function SearchInput({ onSearch, ...props }: SearchInputProps) {
    return (
        <Input
            type="search"
            icon={<Search size={20} />}
            iconPosition="left"
            placeholder="Where do you want to go?"
            {...props}
        />
    );
}
