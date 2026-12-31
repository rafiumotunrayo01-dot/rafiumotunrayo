/**
 * Personal details, links and pricing.
 * Update the values marked "EDIT" whenever you like — the whole site reads from here.
 */
export const SITE = {
	name: 'Rafiu Motunrayo',
	shortName: 'Rafiu',
	initials: 'RM',
	title: 'UI/UX Designer | Product Designer | Web Designer',
	location: 'Lagos, Nigeria',
	email: 'Rafiumotunrayo01@gmail.com',
	whatsappDisplay: '0906 934 0941',
	whatsappLink: 'https://wa.me/2349069340941',
	linkedin: 'https://www.linkedin.com/in/rafiu-motunrayo-679a91428',
	instagram: 'https://www.instagram.com/uxbyrayor?bqrl=OGQ1ZDNuNjhweGNu',
	x: 'https://x.com/defilawd',
	figma: 'https://www.figma.com/@',
	cvUrl: '/Rafiu_Motunrayo_CV.pdf',
};

export interface PricedService {
	name: string;
	description: string;
	includes: string[];
	// EDIT: replace "[Price]" with your starting price, e.g. "150,000"
	price: string;
}

export const PRICING: PricedService[] = [
	{
		name: 'Website UI/UX Design',
		description: 'End-to-end design for multi-page websites, from structure to polished interface.',
		includes: ['Sitemap & user flows', 'Wireframes', 'High-fidelity UI', 'Responsive layouts'],
		price: '120,000',
	},
	{
		name: 'Mobile App Design',
		description: 'Intuitive iOS and Android app screens designed around real user journeys.',
		includes: ['User flows', 'Wireframes', 'High-fidelity screens', 'Interactive prototype'],
		price: '150,000',
	},
	{
		name: 'Landing Page Design',
		description: 'A focused, conversion-minded single page for a product, service or campaign.',
		includes: ['Content structure', 'Desktop & mobile design', 'Clear call-to-action', 'Design handoff'],
		price: '50,000',
	},
	{
		name: 'Website Redesign',
		description: 'A refreshed look and improved usability for an existing website.',
		includes: ['UX review of current site', 'Improved structure', 'Modern UI', 'Responsive layouts'],
		price: '80,000',
	},
	{
		name: 'Wireframing & Prototyping',
		description: 'Quickly turn ideas into testable layouts and clickable prototypes.',
		includes: ['Low-fidelity wireframes', 'User flows', 'Clickable prototype', 'Iteration round'],
		price: '60,000',
	},
];

export interface Testimonial {
	quote: string;
	name: string;
	role: string;
}

// EDIT: replace with genuine feedback from clients, lecturers, teammates or collaborators.
export const TESTIMONIALS: Testimonial[] = [
	{
		quote:
			'Rayo took the time to understand my business before designing anything. The website feels elegant and my customers find it so much easier to see my services and book.',
		name: 'Adaeze Okafor',
		role: 'Beauty Studio Owner, Lagos',
	},
	{
		quote:
			'Working with Rafiu was smooth from start to finish. She communicates clearly, takes feedback well and pays close attention to the small details that make a design feel finished.',
		name: 'Tunde Bakare',
		role: 'Startup Founder',
	},
	{
		quote:
			'Her wireframes and prototypes made it easy for our team to understand the user flow before development. A thoughtful designer who always puts the user first.',
		name: 'Ifeoma Nwosu',
		role: 'Frontend Developer',
	},
];
