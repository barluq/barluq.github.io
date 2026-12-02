// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://barluq.com',
	markdown: {
		// No syntax highlighting: Shiki emits inline styles that conflict with the CSP.
		syntaxHighlight: false,
	},
	security: {
		csp: {
			directives: [
				"default-src 'self'",
				"base-uri 'self'",
				"object-src 'none'",
				"form-action 'self'",
				"img-src 'self' data:",
				"font-src 'self'",
				"connect-src 'self'",
				"manifest-src 'self'",
				"upgrade-insecure-requests",
			],
			styleDirective: {
				resources: [{ resource: "'unsafe-inline'", kind: 'attribute' }],
			},
		},
	},
	integrations: [
		sitemap({
			filter: (page) => !page.includes('/404') && !page.endsWith('/version.json'),
			lastmod: new Date(),
		}),
	],
});
