import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
            },
            // AI search and AI assistant bots
            {
                userAgent: [
                    'GPTBot',
                    'OAI-SearchBot',
                    'ChatGPT-User',
                    'ClaudeBot',
                    'Claude-SearchBot',
                    'Claude-User',
                    'PerplexityBot',
                    'Perplexity-User',
                    'Google-Extended',
                    'Applebot-Extended',
                    'CCBot',
                    'meta-externalagent',
                    'Amazonbot',
                ],
                allow: '/',
            },
        ],
        sitemap: 'https://evercarecommunity.com.au/sitemap.xml',
    };
}