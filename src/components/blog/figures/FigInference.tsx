import styles from './figures.module.css';

function Arrow({ x, y }: { x: number; y: number }) {
    return (
        <g>
            <line x1={x} y1={y} x2={x + 20} y2={y} className={styles.line} />
            <polygon points={`${x + 20},${y - 5} ${x + 29},${y} ${x + 20},${y + 5}`} className={styles.arrowHead} />
        </g>
    );
}

interface BoxProps {
    x: number;
    y: number;
    lines: string[];
    variant?: 'box' | 'boxDashed' | 'boxStrong';
}

function Box({ x, y, lines, variant = 'box' }: BoxProps) {
    return (
        <g>
            <rect x={x} y={y} width="140" height="74" rx="4" className={styles[variant]} />
            {lines.map((line, i) => (
                <text
                    key={line}
                    x={x + 70}
                    y={y + 31 + i * 20}
                    textAnchor="middle"
                    fontSize="14.5"
                    className={variant === 'box' ? styles.text : `${styles.text} ${styles.bold}`}
                >
                    {line}
                </text>
            ))}
        </g>
    );
}

export default function FigInference() {
    return (
        <svg
            className={styles.svg}
            viewBox="0 0 520 262"
            role="img"
            aria-label="Early version: current still flowing means not done, current drops so assume full, then the pigeonhole opens. Later version: the battery reports its own state, the backend confirms it, then the pigeonhole opens."
        >
            <text x="10" y="20" fontSize="12" className={`${styles.mono} ${styles.textMuted}`}>
                EARLY VERSION · INFERRED
            </text>
            <Box x={10} y={32} lines={['Current still', 'flowing: not done']} />
            <Arrow x={154} y={69} />
            <Box x={190} y={32} lines={['Current drops:', 'assume full']} variant="boxDashed" />
            <Arrow x={334} y={69} />
            <Box x={370} y={32} lines={['Pigeonhole', 'opens']} />
            <text x="260" y="124" textAnchor="middle" fontSize="11.5" className={`${styles.mono} ${styles.textMuted}`}>
                THE ASSUMPTION
            </text>

            <line x1="10" y1="140" x2="510" y2="140" className={styles.lineDash} />

            <text x="10" y="166" fontSize="12" className={`${styles.mono} ${styles.textPrimary}`}>
                NEXT VERSION · MEASURED
            </text>
            <Box x={10} y={178} lines={['Battery reports', 'its own state']} variant="boxStrong" />
            <Arrow x={154} y={215} />
            <Box x={190} y={178} lines={['Backend', 'confirms charge']} variant="boxStrong" />
            <Arrow x={334} y={215} />
            <Box x={370} y={178} lines={['Pigeonhole', 'opens']} variant="boxStrong" />
        </svg>
    );
}
