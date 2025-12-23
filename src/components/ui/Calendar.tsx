import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Calendar.module.css';

interface CalendarProps {
    checkIn: Date | null;
    checkOut: Date | null;
    onDateSelect: (checkIn: Date | null, checkOut: Date | null) => void;
    minDate?: Date;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

export default function Calendar({
    checkIn,
    checkOut,
    onDateSelect,
    minDate = new Date(),
}: CalendarProps) {
    const [currentMonth, setCurrentMonth] = useState(() => {
        const today = new Date();
        return new Date(today.getFullYear(), today.getMonth(), 1);
    });

    const getDaysInMonth = useCallback((date: Date) => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    }, []);

    const getFirstDayOfMonth = useCallback((date: Date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    }, []);

    const days = useMemo(() => {
        const daysInMonth = getDaysInMonth(currentMonth);
        const firstDay = getFirstDayOfMonth(currentMonth);
        const result: (Date | null)[] = [];

        // Empty cells for days before the first day
        for (let i = 0; i < firstDay; i++) {
            result.push(null);
        }

        // Days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            result.push(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day));
        }

        return result;
    }, [currentMonth, getDaysInMonth, getFirstDayOfMonth]);

    const handlePrevMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
    };

    const isDateDisabled = (date: Date) => {
        const today = new Date(minDate);
        today.setHours(0, 0, 0, 0);
        return date < today;
    };

    const isDateSelected = (date: Date) => {
        if (checkIn && date.toDateString() === checkIn.toDateString()) return true;
        if (checkOut && date.toDateString() === checkOut.toDateString()) return true;
        return false;
    };

    const isDateInRange = (date: Date) => {
        if (!checkIn || !checkOut) return false;
        return date > checkIn && date < checkOut;
    };

    const isCheckIn = (date: Date) => {
        return checkIn && date.toDateString() === checkIn.toDateString();
    };

    const isCheckOut = (date: Date) => {
        return checkOut && date.toDateString() === checkOut.toDateString();
    };

    const handleDateClick = (date: Date) => {
        if (isDateDisabled(date)) return;

        if (!checkIn || (checkIn && checkOut)) {
            // Start new selection
            onDateSelect(date, null);
        } else if (date < checkIn) {
            // Clicked before check-in, reset
            onDateSelect(date, null);
        } else {
            // Set check-out
            onDateSelect(checkIn, date);
        }
    };

    const canGoPrev = () => {
        const prevMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
        const today = new Date(minDate);
        today.setDate(1);
        return prevMonth >= today;
    };

    return (
        <div className={styles.calendar}>
            <div className={styles.header}>
                <motion.button
                    className={styles.navBtn}
                    onClick={handlePrevMonth}
                    disabled={!canGoPrev()}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Previous month"
                >
                    <ChevronLeft size={20} />
                </motion.button>
                <AnimatePresence mode="wait">
                    <motion.span
                        key={currentMonth.toString()}
                        className={styles.monthYear}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                    >
                        {MONTHS[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                    </motion.span>
                </AnimatePresence>
                <motion.button
                    className={styles.navBtn}
                    onClick={handleNextMonth}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Next month"
                >
                    <ChevronRight size={20} />
                </motion.button>
            </div>

            <div className={styles.weekDays}>
                {DAYS.map((day) => (
                    <span key={day} className={styles.weekDay}>
                        {day}
                    </span>
                ))}
            </div>

            <div className={styles.grid}>
                {days.map((date, index) => (
                    <div key={index} className={styles.dayCell}>
                        {date && (
                            <motion.button
                                className={`
                  ${styles.day}
                  ${isDateDisabled(date) ? styles.disabled : ''}
                  ${isDateSelected(date) ? styles.selected : ''}
                  ${isDateInRange(date) ? styles.inRange : ''}
                  ${isCheckIn(date) ? styles.checkIn : ''}
                  ${isCheckOut(date) ? styles.checkOut : ''}
                `}
                                onClick={() => handleDateClick(date)}
                                disabled={isDateDisabled(date)}
                                whileHover={!isDateDisabled(date) ? { scale: 1.1 } : {}}
                                whileTap={!isDateDisabled(date) ? { scale: 0.95 } : {}}
                            >
                                {date.getDate()}
                            </motion.button>
                        )}
                    </div>
                ))}
            </div>

            {(checkIn || checkOut) && (
                <div className={styles.selection}>
                    <div className={styles.selectionItem}>
                        <span className={styles.selectionLabel}>Check-in</span>
                        <span className={styles.selectionValue}>
                            {checkIn ? checkIn.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '-'}
                        </span>
                    </div>
                    <div className={styles.selectionDivider}>→</div>
                    <div className={styles.selectionItem}>
                        <span className={styles.selectionLabel}>Check-out</span>
                        <span className={styles.selectionValue}>
                            {checkOut ? checkOut.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '-'}
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
}
