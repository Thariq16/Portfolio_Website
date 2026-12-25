'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './ArticleShell.module.css';

interface FaqItem {
    q: string;
    a: string;
}

// Every answer stays in the HTML (collapsed with `hidden`) so crawlers read the whole list.
export default function ArticleFaq({ items }: { items: FaqItem[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div>
            <h2 className={styles.faqTitle}>Frequently asked questions</h2>
            {items.map((item, i) => {
                const isOpen = openIndex === i;
                return (
                    <div key={item.q} className={styles.faqItem}>
                        <button
                            type="button"
                            className={styles.faqQ}
                            onClick={() => setOpenIndex(isOpen ? null : i)}
                            aria-expanded={isOpen}
                            aria-controls={`faq-answer-${i}`}
                        >
                            <span>{item.q}</span>
                            <ChevronDown
                                size={16}
                                className={`${styles.faqChevron} ${isOpen ? styles.faqChevronOpen : ''}`}
                            />
                        </button>
                        <p id={`faq-answer-${i}`} className={styles.faqA} hidden={!isOpen}>
                            {item.a}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}
