import type { AnyRouteMatch } from '@tanstack/react-router';

// Rendered by `__root.tsx` as the lang and dir attributes of <html>.
export const HTML_LANG = 'en';
export const HTML_DIR: 'ltr' | 'rtl' = 'ltr';

interface AppHead {
	meta: NonNullable<AnyRouteMatch['meta']>;
	links: NonNullable<AnyRouteMatch['links']>;
}

export function getAppHead(): AppHead {
	return {
		meta: [
			{ charSet: 'utf-8' },
			{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
			{ title: 'Rafiu Motunrayo — UI/UX & Product Designer' },
			{ name: 'description', content: 'Portfolio of Rafiu Motunrayo, a UI/UX, product and web designer in Lagos, Nigeria.' },
			{ name: 'author', content: 'Rafiu Motunrayo' },
			{ property: 'og:image', content: '/og-image.jpeg' },
			{ property: 'og:type', content: 'website' },
			{ name: 'twitter:card', content: 'summary_large_image' },
			{ name: 'twitter:image', content: '/og-image.jpeg' },
		],
		links: [
			{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
			{ rel: 'preconnect', href: 'https://fonts.googleapis.com' },
			{ rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
			{
				rel: 'stylesheet',
				href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap',
			},
		],
	};
}
