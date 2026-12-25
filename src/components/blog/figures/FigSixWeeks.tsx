import styles from './figures.module.css';

export default function FigSixWeeks() {
    return (
        <svg
            className={styles.svg}
            viewBox="0 0 520 170"
            role="img"
            aria-label="Two bars drawn to scale: about six years of building the product, and about six weeks for usage to fall to zero."
        >
            <text x="20" y="26" fontSize="12" className={`${styles.mono} ${styles.textMuted}`}>
                BUILDING AND RUNNING THE PRODUCT
            </text>
            <rect x="20" y="36" width="480" height="30" rx="2" className={styles.fillPrimary} />
            <text x="34" y="57" fontSize="16" className={`${styles.textOnPrimary} ${styles.bold}`}>
                about 6 years
            </text>

            <text x="20" y="102" fontSize="12" className={`${styles.mono} ${styles.textMuted}`}>
                FROM NORMAL USAGE TO ZERO
            </text>
            <rect x="20" y="112" width="9.2" height="30" rx="1" className={styles.fillPrimary} />
            <text x="44" y="133" fontSize="16" className={`${styles.text} ${styles.bold}`}>
                about 6 weeks
            </text>
        </svg>
    );
}
