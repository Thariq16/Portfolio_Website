import styles from './figures.module.css';

export default function FigCompounding() {
    return (
        <svg
            className={styles.svg}
            viewBox="0 0 520 250"
            role="img"
            aria-label="Concept sketch. On day one, a general-purpose model and a tool trained on your own data look the same. By day thirty, the tool trained on your data has pulled ahead."
        >
            <line x1="50" y1="200" x2="490" y2="200" className={styles.line} />
            <line x1="50" y1="30" x2="50" y2="200" className={styles.line} />
            <text x="50" y="222" fontSize="12" className={`${styles.mono} ${styles.textMuted}`}>
                DAY 1
            </text>
            <text x="490" y="222" textAnchor="end" fontSize="12" className={`${styles.mono} ${styles.textMuted}`}>
                DAY 30
            </text>
            <text x="14" y="22" fontSize="12" className={`${styles.mono} ${styles.textMuted}`}>
                USEFULNESS
            </text>

            <line x1="70" y1="40" x2="70" y2="200" className={styles.lineDash} />
            <line x1="470" y1="40" x2="470" y2="200" className={styles.lineDash} />

            <path d="M70 150 L470 148" className={styles.line} />
            <path d="M70 150 C 200 148, 320 120, 470 54" className={styles.linePrimary} />

            <circle cx="70" cy="150" r="5" className={styles.fillPrimary} />
            <text x="82" y="178" fontSize="13.5" className={styles.textMuted}>
                Day 1: they look the same
            </text>

            <text x="460" y="104" textAnchor="end" fontSize="14" className={`${styles.textPrimary} ${styles.bold}`}>
                Tool trained on your data
            </text>
            <text x="460" y="176" textAnchor="end" fontSize="14" className={styles.textMuted}>
                General-purpose model
            </text>
        </svg>
    );
}
