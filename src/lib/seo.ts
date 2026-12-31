interface SeoInput {
	title: string;
	description: string;
	path: string;
}

export function seo({ title, description, path }: SeoInput) {
	return {
		meta: [
			{ title },
			{ name: 'description', content: description },
			{ property: 'og:title', content: title },
			{ property: 'og:description', content: description },
			{ property: 'og:type', content: 'website' },
			{ property: 'og:image', content: '/og-image.jpeg' },
			{ name: 'twitter:card', content: 'summary_large_image' },
			{ name: 'twitter:title', content: title },
			{ name: 'twitter:description', content: description },
			{ name: 'twitter:image', content: '/og-image.jpeg' },
		],
		links: [{ rel: 'canonical', href: path }],
	};
}
