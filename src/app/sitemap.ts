import { MetadataRoute } from 'next';
import { dictionary } from '@/lib/dictionaries';

export const dynamic = 'force-static';

// Fixed dates: update when page content meaningfully changes
const DATES: Record<string, string> = {
    '':          '2025-06-01',
    '/about':    '2026-08-30',
    '/projects': '2026-09-29',
    '/projects-preview': '2026-07-09',
    '/career':   '2026-08-30',
    '/design':   '2025-05-01',
    '/cv':       '2026-08-30',
    '/football': '2026-08-30',
    '/privacy':  '2025-01-01',
    '/blog':     '2026-08-25',
    '/blog/sabbaq-2026-madinah-sports-hackathon': '2026-08-25',
    '/blog/arsenal-2026-27-ucl-ambitions': '2026-08-15',
    '/blog/hudhud-maps-review-alula-to-madinah': '2026-07-15',
    '/blog/glacis-united-first-season-performance-analyst': '2026-06-15',
    '/blog/jeeny-live-tracking-confidence-gap': '2026-05-15',
    '/blog/trust-as-a-product-metric-enterprise-ai': '2026-04-15',
    '/blog/ksa-ev-charging-where-demand-sits': '2026-03-15',
    '/blog/battery-swap-to-energy-as-a-service': '2026-02-15',
    '/blog/battery-swap-assumption-not-foolproof': '2026-01-15',
    '/blog/fieldr-founder-story-sri-lanka-australia': '2025-12-15',
    '/blog/product-lead-failed-product-six-weeks': '2025-11-15',
};

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://thariqhamad.com';

    // Base routes: /intro is intentionally excluded (noindex)
    const routes = [
        '',
        '/about',
        '/projects',
        '/projects-preview',
        '/career',
        '/design',
        '/cv',
        '/football',
        '/privacy',
        '/blog',
        '/blog/sabbaq-2026-madinah-sports-hackathon',
        '/blog/arsenal-2026-27-ucl-ambitions',
        '/blog/trust-as-a-product-metric-enterprise-ai',
        '/blog/hudhud-maps-review-alula-to-madinah',
        '/blog/glacis-united-first-season-performance-analyst',
        '/blog/ksa-ev-charging-where-demand-sits',
        '/blog/jeeny-live-tracking-confidence-gap',
        '/blog/battery-swap-to-energy-as-a-service',
        '/blog/fieldr-founder-story-sri-lanka-australia',
        '/blog/battery-swap-assumption-not-foolproof',
        '/blog/product-lead-failed-product-six-weeks',
    ].map((route) => ({
        url: route === '' ? baseUrl : `${baseUrl}${route}/`,
        lastModified: DATES[route] ?? '2025-06-01',
        changeFrequency: route === '' || route === '/projects' ? 'weekly' as const : 'monthly' as const,
        priority: route === '' ? 1.0 : route === '/projects' ? 0.9 : route === '/projects-preview' ? 0.7 : 0.8,
    }));

    // Dynamic case studies
    const projectRoutes = dictionary.en.projects.items.map((item) => ({
        url: `${baseUrl}/projects/${item.slug}/`,
        lastModified: '2025-06-01',
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }));

    // Dynamic career jobs
    const careerRoutes = dictionary.en.career.jobs.map((job) => ({
        url: `${baseUrl}/career/${job.slug}/`,
        lastModified: '2026-08-30',
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }));

    return [...routes, ...projectRoutes, ...careerRoutes];
}
