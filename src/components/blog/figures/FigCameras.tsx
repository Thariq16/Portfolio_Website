import styles from './figures.module.css';

export default function FigCameras() {
    return (
        <svg
            className={styles.svg}
            viewBox="0 0 520 230"
            role="img"
            aria-label="Two camera types HudHud Maps alerts for: an overhead camera for seatbelt and mobile phone violations, and a roadside camera for speed."
        >
            {/* Overhead camera card */}
            <rect x="10" y="10" width="245" height="210" rx="4" className={styles.box} />
            <line x1="35" y1="40" x2="35" y2="110" className={styles.line} />
            <line x1="230" y1="40" x2="230" y2="110" className={styles.line} />
            <line x1="35" y1="42" x2="230" y2="42" className={styles.line} />
            <rect x="118" y="46" width="30" height="16" rx="2" className={styles.fillPrimary} />
            <line x1="25" y1="110" x2="240" y2="110" className={styles.lineSoft} />
            <text x="132" y="148" textAnchor="middle" fontSize="16" className={`${styles.text} ${styles.bold}`}>
                Overhead camera
            </text>
            <text x="132" y="172" textAnchor="middle" fontSize="14" className={styles.textMuted}>
                Seatbelt and
            </text>
            <text x="132" y="191" textAnchor="middle" fontSize="14" className={styles.textMuted}>
                mobile phone violations
            </text>

            {/* Roadside camera card */}
            <rect x="265" y="10" width="245" height="210" rx="4" className={styles.box} />
            <line x1="470" y1="40" x2="470" y2="110" className={styles.line} />
            <line x1="440" y1="42" x2="470" y2="42" className={styles.line} />
            <rect x="420" y="36" width="30" height="16" rx="2" className={styles.fillPrimary} />
            <line x1="280" y1="110" x2="495" y2="110" className={styles.lineSoft} />
            <text x="387" y="148" textAnchor="middle" fontSize="16" className={`${styles.text} ${styles.bold}`}>
                Roadside camera
            </text>
            <text x="387" y="172" textAnchor="middle" fontSize="14" className={styles.textMuted}>
                Speed
            </text>
        </svg>
    );
}
