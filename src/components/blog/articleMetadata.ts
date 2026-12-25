import type { Metadata } from 'next';
import type { BlogPost } from '@/app/blog/posts';

export function articleMetadata(post: BlogPost, ogImage: string, ogAlt: string): Metadata {
    const url = `/blog/${post.slug}/`;

    return {
        title: post.title,
        description: post.excerpt,
        alternates: { canonical: url },
        openGraph: {
            type: 'article',
            title: post.title,
            description: post.excerpt,
            url,
            publishedTime: post.date,
            authors: ['Thariq Hamad'],
            images: [{ url: ogImage, width: 1200, height: 630, alt: ogAlt }],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.excerpt,
            images: [ogImage],
        },
    };
}
