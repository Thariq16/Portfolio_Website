import styles from './figures.module.css';

export default function FigTrustCard() {
    return (
        <svg
            className={styles.svg}
            viewBox="0 0 520 290"
            role="img"
            aria-label="Illustrative layout of an AI answer that shows its sources, a trust score, and thumbs up and thumbs down feedback."
        >
            <rect x="40" y="10" width="440" height="270" rx="6" className={styles.box} />

            <text x="62" y="40" fontSize="11.5" className={`${styles.mono} ${styles.textMuted}`}>
                ANSWER
            </text>
            <rect x="62" y="52" width="396" height="9" rx="4" className={styles.fillBorder} />
            <rect x="62" y="70" width="360" height="9" rx="4" className={styles.fillBorder} />
            <rect x="62" y="88" width="310" height="9" rx="4" className={styles.fillBorder} />

            <text x="62" y="128" fontSize="11.5" className={`${styles.mono} ${styles.textMuted}`}>
                SOURCES USED
            </text>
            <rect x="62" y="138" width="112" height="26" rx="13" className={styles.boxCard} />
            <text x="118" y="155" textAnchor="middle" fontSize="12.5" className={styles.text}>
                Source 1
            </text>
            <rect x="184" y="138" width="112" height="26" rx="13" className={styles.boxCard} />
            <text x="240" y="155" textAnchor="middle" fontSize="12.5" className={styles.text}>
                Source 2
            </text>
            <rect x="306" y="138" width="112" height="26" rx="13" className={styles.boxCard} />
            <text x="362" y="155" textAnchor="middle" fontSize="12.5" className={styles.text}>
                Source 3
            </text>

            <line x1="62" y1="186" x2="458" y2="186" className={styles.lineSoft} />

            <text x="62" y="216" fontSize="11.5" className={`${styles.mono} ${styles.textPrimary}`}>
                TRUST SCORE
            </text>
            {[0, 1, 2, 3, 4].map((i) => (
                <rect
                    key={i}
                    x={62 + i * 30}
                    y="226"
                    width="24"
                    height="12"
                    rx="2"
                    className={i < 4 ? styles.fillPrimary : styles.fillBorder}
                />
            ))}
            <text x="62" y="262" fontSize="12.5" className={styles.textMuted}>
                Graded against its sources first
            </text>

            <rect x="296" y="214" width="66" height="30" rx="4" className={styles.boxStrong} />
            <text x="329" y="234" textAnchor="middle" fontSize="12.5" className={`${styles.textPrimary} ${styles.bold}`}>
                Helpful
            </text>
            <rect x="372" y="214" width="86" height="30" rx="4" className={styles.boxDashed} />
            <text x="415" y="234" textAnchor="middle" fontSize="12.5" className={styles.text}>
                Not helpful
            </text>
            <text x="377" y="262" textAnchor="middle" fontSize="12" className={styles.textMuted}>
                asks what went wrong
            </text>
        </svg>
    );
}
