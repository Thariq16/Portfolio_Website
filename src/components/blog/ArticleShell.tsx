import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { BlogPost } from '@/app/blog/posts';
import EngagementBar from '@/components/engagement/EngagementBar';
import WritingCTA from '@/components/sections/WritingCTA';
import { BlogPostingSchema, BreadcrumbSchema, FaqSchema } from '@/components/seo/JsonLd';
import ArticleFaq from './ArticleFaq';
import styles from './ArticleShell.module.css';

interface ArticleShellProps {
    post: BlogPost;
    place: string;
    tldr: string;
    glanceTitle: string;
    glance: { label: string; value: ReactNode }[];
    faqs: { q: string; a: string }[];
    ogImage: string;
    children: ReactNode;
}

export default function ArticleShell({
    post,
    place,
    tldr,
    glanceTitle,
    glance,
    faqs,
    ogImage,
    children,
}: ArticleShellProps) {
    const url = `https://thariqhamad.com/blog/${post.slug}/`;

    return (
        <main className={styles.main}>
            <BlogPostingSchema
                title={post.title}
                description={post.excerpt}
                url={url}
                image={`https://thariqhamad.com${ogImage}`}
                datePublished={post.date}
                author="Thariq Hamad"
            />
            <FaqSchema items={faqs} />
            <BreadcrumbSchema
                items={[
                    { name: 'Home', url: 'https://thariqhamad.com' },
                    { name: 'Writing', url: 'https://thariqhamad.com/blog/' },
                    { name: post.title, url },
                ]}
            />

            <article className="container">
                <div className={styles.article}>
                    <Link href="/blog" className={styles.backLink}>
                        <ArrowLeft size={15} />
                        Back to Writing
                    </Link>

                    <span className="eyebrow">{post.category} · {post.readTime}</span>
                    <h1 className={styles.title}>{post.title}</h1>
                    <div className={styles.meta}>
                        <span>By Thariq Hamad</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={post.date}>{post.displayDate}</time>
                        <span aria-hidden="true">·</span>
                        <span>{place}</span>
                    </div>

                    <div className={styles.tldr}>
                        <div className={styles.tldrLabel}>In short</div>
                        <p className={styles.tldrText}>{tldr}</p>
                    </div>

                    <EngagementBar pageType="blog" slug={post.slug} title={post.title} />

                    <div className={styles.prose}>{children}</div>

                    <hr className={styles.divider} />

                    <div className={styles.factbox}>
                        <h2 className={styles.factboxTitle}>{glanceTitle}</h2>
                        <dl className={styles.factboxGrid}>
                            {glance.map((row) => (
                                <div key={row.label} style={{ display: 'contents' }}>
                                    <dt>{row.label}</dt>
                                    <dd>{row.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <ArticleFaq items={faqs} />

                    <WritingCTA />

                    <p className={styles.footerNote}>
                        Written by Thariq Hamad ·{' '}
                        <Link href="/blog">More writing</Link> ·{' '}
                        <Link href="/about">About Thariq</Link>
                    </p>
                </div>
            </article>
        </main>
    );
}
