import orProto1 from '@/assets/uploads/or-proto-flow-1.png';
import orProto2 from '@/assets/uploads/or-proto-flow-2.png';
import orUiAttendance from '@/assets/uploads/or-ui-attendance.png';
import orUiLanding from '@/assets/uploads/or-ui-landing.png';
import orWfDashboard from '@/assets/uploads/or-wf-dashboard.png';
import orWfLanding from '@/assets/uploads/or-wf-landing.png';
import orWfProfile from '@/assets/uploads/or-wf-profile.png';
import ecoProto1 from '@/assets/uploads/eco-proto-flow-1.png';
import ecoProto2 from '@/assets/uploads/eco-proto-flow-2.png';
import ecoUiHome from '@/assets/uploads/eco-ui-home.png';
import ecoUiSchedule from '@/assets/uploads/eco-ui-schedule.png';
import ecoWfHome from '@/assets/uploads/eco-wf-home.png';
import ecoWfPickup from '@/assets/uploads/eco-wf-pickup-details.png';
import ecoWfSchedule from '@/assets/uploads/eco-wf-schedule.png';
import ecowiseCover from '@/assets/uploads/ecopickup.png';
import lashCover from '@/assets/uploads/lash-by-rayo.png';
import lashWfHome from '@/assets/uploads/lash-wf-home.png';
import lashWfAbout from '@/assets/uploads/lash-wf-about.png';
import lashWfContact from '@/assets/uploads/lash-wf-contact.png';
import lashUiHome from '@/assets/uploads/lash-ui-home.png';
import lashUiServices from '@/assets/uploads/lash-ui-services.png';
import lashProto1 from '@/assets/uploads/lash-proto-flow-1.png';
import lashProto2 from '@/assets/uploads/lash-proto-flow-2.png';
import oraphealCover from '@/assets/uploads/orapheal-portal.png';
import agrisenseCover from '@/assets/uploads/agrisense-app.png';
import agriWfMarket from '@/assets/uploads/agri-wf-onboarding-market.png';
import agriWfAi from '@/assets/uploads/agri-wf-onboarding-ai.png';
import agriWfSignin from '@/assets/uploads/agri-wf-signin.png';
import agriUiAi from '@/assets/uploads/agri-ui-ai-assistant.png';
import agriUiHome from '@/assets/uploads/agri-ui-home.png';
import agriProto1 from '@/assets/uploads/agri-proto-flow-1.png';
import agriProto2 from '@/assets/uploads/agri-proto-flow-2.png';
import moniepointCover from '@/assets/uploads/moniepoint-redesign.png';
import mpWfAbout from '@/assets/uploads/mp-wf-about.png';
import mpWfBlog from '@/assets/uploads/mp-wf-blog.png';
import mpWfHome from '@/assets/uploads/mp-wf-home.png';
import mpUiBlog from '@/assets/uploads/mp-ui-blog.png';
import mpUiAbout from '@/assets/uploads/mp-ui-about.png';
import mpProto2 from '@/assets/uploads/mp-proto-flow-2.png';
import mpProto3 from '@/assets/uploads/mp-proto-flow-3.png';

/**
 * Project case studies.
 * Cover images are concept mockups — replace `cover` with your real Figma exports,
 * and set `figmaUrl` to each project's Figma prototype link.
 */
export interface ProjectImage {
	src: string;
	alt: string;
}

export interface ProjectGallery {
	/** 'desktop' for wide web screens, 'mobile' (default) for phone screens */
	layout?: 'mobile' | 'desktop';
	wireframes: ProjectImage[];
	ui: ProjectImage[];
	prototypes: ProjectImage[];
}

export interface Project {
	slug: string;
	name: string;
	category: string;
	summary: string;
	cover: string;
	tools: string[];
	figmaUrl: string;
	overview: string;
	problem: string;
	goals: string[];
	targetUsers: string[];
	research: string;
	process: string[];
	challenges: { challenge: string; solution: string }[];
	outcome: string;
	gallery?: ProjectGallery;
}

export const PROJECTS: Project[] = [
	{
		slug: 'ecowise',
		name: 'EcoPickup / EcoWise',
		category: 'Mobile App · AI',
		summary: 'An AI-powered waste management assistant that helps users identify, sort, and dispose of waste responsibly.',
		cover: ecowiseCover,
		gallery: {
			wireframes: [
				{ src: ecoWfPickup, alt: 'EcoPickup wireframe — Pickup Details screen' },
				{ src: ecoWfSchedule, alt: 'EcoPickup wireframe — Schedule Pickup screen' },
				{ src: ecoWfHome, alt: 'EcoPickup wireframe — Home screen' },
			],
			ui: [
				{ src: ecoUiHome, alt: 'EcoPickup high-fidelity UI — Home screen' },
				{ src: ecoUiSchedule, alt: 'EcoPickup high-fidelity UI — Schedule Pickup screen' },
			],
			prototypes: [
				{ src: ecoProto1, alt: 'EcoPickup prototype flow — Home to Schedule Pickup' },
				{ src: ecoProto2, alt: 'EcoPickup prototype flow — Contact Support and Notification Settings' },
			],
		},
		tools: ['Figma', 'AI design tools', 'Canva'],
		figmaUrl: 'https://www.figma.com/proto/UgyPKti1qPam0Z6926EoyV/Untitled?node-id=2990-2750&t=Y25ZVw68KinApsqZ-1&scaling=scale-down&content-scaling=fixed&page-id=2358%3A438&starting-point-node-id=2358%3A443&show-proto-sidebar=1',
		overview:
			'EcoWise is a mobile assistant that uses AI to help people recognise what kind of waste they have, how it should be sorted, and where or how it can be disposed of responsibly — including requesting a pickup.',
		problem:
			'Many people want to dispose of waste responsibly but are unsure which items are recyclable, how to sort them, or where to take them. This uncertainty often leads to mixed waste and missed recycling opportunities.',
		goals: [
			'Make it quick to identify an item and learn how to dispose of it',
			'Simplify sorting with clear categories and visual guidance',
			'Make scheduling a waste pickup straightforward',
			'Encourage consistent, eco-friendly habits',
		],
		targetUsers: ['Households and individuals in urban areas', 'Students and young professionals', 'Environmentally conscious users'],
		research:
			'Discovery focused on understanding how people currently decide what to do with their waste, reviewing existing recycling and waste apps, and mapping the moments where users feel confused or give up.',
		process: ['Problem framing', 'Competitive review', 'User flows', 'Wireframes', 'Visual design', 'Prototype'],
		challenges: [
			{
				challenge: 'Presenting AI scan results in a way that feels trustworthy and easy to act on.',
				solution: 'Designed a result screen that pairs the detected item with a clear category label and one primary next step.',
			},
			{
				challenge: 'Keeping the sorting guidance simple without oversimplifying it.',
				solution: 'Used colour-coded categories with short, scannable tips and an option to learn more.',
			},
		],
		outcome:
			'A complete mobile app concept with user flows, wireframes, high-fidelity screens and an interactive prototype covering scanning, sorting guidance and pickup requests.',
	},
	{
		slug: 'orapheal-college-portal',
		name: 'ORapheal College Portal',
		category: 'Web Platform · EdTech',
		summary: 'A school management and student portal designed to improve communication and simplify school administration.',
		cover: oraphealCover,
		gallery: {
			layout: 'desktop',
			wireframes: [
				{ src: orWfLanding, alt: 'ORapheal College wireframe — Portal landing page' },
				{ src: orWfDashboard, alt: 'ORapheal College wireframe — Student dashboard' },
				{ src: orWfProfile, alt: 'ORapheal College wireframe — Student profile' },
			],
			ui: [
				{ src: orUiLanding, alt: 'ORapheal College high-fidelity UI — Portal landing page' },
				{ src: orUiAttendance, alt: 'ORapheal College high-fidelity UI — Attendance page' },
			],
			prototypes: [
				{ src: orProto1, alt: 'ORapheal College prototype flow — Dashboard to Results' },
				{ src: orProto2, alt: 'ORapheal College prototype flow — Fees to Timetable' },
			],
		},
		tools: ['Figma'],
		figmaUrl: 'https://www.figma.com/proto/UgyPKti1qPam0Z6926EoyV/Untitled?node-id=3856-138&t=S3dfuX5FX1y1aOqY-1&scaling=min-zoom&content-scaling=fixed&page-id=3856%3A137&starting-point-node-id=3856%3A138',
		overview:
			'ORapheal College Portal brings students, staff and administrators into one place for announcements, timetables, results and everyday school administration.',
		problem:
			'School information is often spread across notice boards, paper records and messaging groups, making communication slow and administration time-consuming.',
		goals: [
			'Centralise announcements and school communication',
			'Give students easy access to timetables and results',
			'Simplify routine administrative tasks for staff',
			'Create a clear, role-based dashboard experience',
		],
		targetUsers: ['Students', 'Teachers and staff', 'School administrators', 'Parents and guardians'],
		research:
			'Discovery involved mapping the different roles in a school, listing the tasks each role performs most often, and reviewing existing school management platforms for patterns and gaps.',
		process: ['Role mapping', 'Information architecture', 'User flows', 'Wireframes', 'UI design', 'Prototype'],
		challenges: [
			{
				challenge: 'Serving several user roles without making the interface complex.',
				solution: 'Designed role-specific dashboards that surface only the most relevant information for each user.',
			},
			{
				challenge: 'Organising a large amount of school data clearly.',
				solution: 'Built a consistent card and table system with clear hierarchy and navigation.',
			},
		],
		outcome:
			'A responsive web portal design with dashboards, information architecture and high-fidelity screens for students, staff and administrators.',
	},
	{
		slug: 'lash-by-rayo',
		name: 'Lash by Rayo',
		category: 'Website · Beauty',
		summary: 'A beauty business website designed to showcase beauty services and make appointment booking easier for customers.',
		cover: lashCover,
		gallery: {
			layout: 'desktop',
			wireframes: [
				{ src: lashWfHome, alt: 'Lash by Rayo wireframe — Home page' },
				{ src: lashWfAbout, alt: 'Lash by Rayo wireframe — About page' },
				{ src: lashWfContact, alt: 'Lash by Rayo wireframe — Contact page' },
			],
			ui: [
				{ src: lashUiHome, alt: 'Lash by Rayo UI — Home page' },
				{ src: lashUiServices, alt: 'Lash by Rayo UI — Eyelash extensions services page' },
			],
			prototypes: [
				{ src: lashProto1, alt: 'Lash by Rayo prototype flow — Home to Treatments' },
				{ src: lashProto2, alt: 'Lash by Rayo prototype flow — About, Contact and Booking' },
			],
		},
		tools: ['Figma', 'Elementor', 'Canva'],
		figmaUrl: 'https://www.figma.com/proto/UgyPKti1qPam0Z6926EoyV/Untitled?node-id=3984-1040&t=CXeCqR3UumnPwyVp-1&scaling=min-zoom&content-scaling=fixed&page-id=416%3A502&starting-point-node-id=3984%3A1040',
		overview:
			'Lash by Rayo is a website for a beauty business that presents its lash services elegantly and guides customers smoothly toward booking an appointment.',
		problem:
			'Without a dedicated website, beauty businesses often rely on social media DMs for enquiries and bookings, which can be slow, disorganised and hard to scale.',
		goals: [
			'Showcase services and styles in an elegant, on-brand way',
			'Make prices and service details easy to understand',
			'Simplify appointment booking',
			'Build trust and a premium brand impression',
		],
		targetUsers: ['Existing and new beauty clients', 'Mobile-first social media users'],
		research:
			'Discovery included reviewing beauty and salon websites, identifying the information customers look for before booking, and defining a visual direction that fits the brand.',
		process: ['Brand direction', 'Sitemap', 'Wireframes', 'UI design', 'Responsive layouts', 'Build in Elementor'],
		challenges: [
			{
				challenge: 'Balancing a luxurious visual style with fast, simple booking.',
				solution: 'Kept the booking call-to-action visible throughout while using soft colours and refined typography.',
			},
			{
				challenge: 'Most visitors arrive on mobile from social media.',
				solution: 'Designed mobile-first layouts with thumb-friendly buttons and short, scannable sections.',
			},
		],
		outcome: 'A responsive beauty business website design with service showcases, pricing presentation and a streamlined booking journey.',
	},
	{
		slug: 'agrisense-mobile-app',
		name: 'AgriSense Mobile App',
		category: 'Mobile App · AI',
		summary:
			'An AI-powered smart farming app with crop scanning, local weather, an agricultural marketplace, farm insights and an AI farming assistant.',
		cover: agrisenseCover,
		gallery: {
			wireframes: [
				{ src: agriWfMarket, alt: 'AgriSense wireframe — Onboarding: Buy & Sell Farm Produce' },
				{ src: agriWfAi, alt: 'AgriSense wireframe — Onboarding: AI Farming Assistance' },
				{ src: agriWfSignin, alt: 'AgriSense wireframe — Sign in' },
			],
			ui: [
				{ src: agriUiAi, alt: 'AgriSense UI — AI Farming Assistance onboarding' },
				{ src: agriUiHome, alt: 'AgriSense UI — Home dashboard with weather, marketplace and farm insights' },
			],
			prototypes: [
				{ src: agriProto1, alt: 'AgriSense prototype flow — Onboarding screens' },
				{ src: agriProto2, alt: 'AgriSense prototype flow — Sign in to Create Account' },
			],
		},
		tools: ['Figma', 'AI design tools'],
		figmaUrl: 'https://www.figma.com/proto/UgyPKti1qPam0Z6926EoyV/Untitled?node-id=1924-184&t=IH2uP8lw1gLZpPbD-1&scaling=scale-down&content-scaling=fixed&page-id=1916%3A84&starting-point-node-id=1919%3A156',
		overview:
			'AgriSense is a mobile app that helps farmers make better decisions from one dashboard: scan crops for possible diseases, check local weather, buy and sell produce in a marketplace, track farm performance and ask an AI assistant for advice.',
		problem:
			'Farmers often lack quick access to expert advice, timely weather information and reliable places to buy and sell produce, which makes everyday farm decisions harder.',
		goals: [
			'Help farmers spot crop problems early from a photo',
			'Show simple, relevant local weather at a glance',
			'Connect farmers to buyers through an in-app marketplace',
			'Offer an AI assistant and farm insights for everyday decisions',
		],
		targetUsers: ['Small and medium-scale farmers', 'Agricultural cooperatives', 'Buyers of farm produce'],
		research:
			'Discovery explored the daily decisions farmers make, the information they rely on, and how existing agri-tech apps present complex data — with special attention to clarity and accessibility.',
		process: ['Problem framing', 'Feature mapping', 'User flows', 'Wireframes', 'UI design', 'Prototype'],
		challenges: [
			{
				challenge: 'Combining several major features without overwhelming users.',
				solution: 'Designed a home dashboard with a weather card and clear feature tiles for Scan Crop, AI Assistant, Marketplace and Farm Insights.',
			},
			{
				challenge: 'Designing for users with varying levels of digital experience.',
				solution: 'Used large touch targets, plain language, icons paired with labels and a calm, high-contrast green palette.',
			},
		],
		outcome:
			'A mobile app design including the splash screen, home dashboard, crop scanning, marketplace, farm insights and AI assistant flows.',
	},
	{
		slug: 'moniepoint-ui-redesign',
		name: 'Moniepoint UI Redesign',
		category: 'Website · Fintech Redesign',
		summary:
			'A concept redesign of the Moniepoint business banking website, focused on a clearer hero, stronger hierarchy and a more modern visual feel.',
		cover: moniepointCover,
		gallery: {
			layout: 'desktop',
			wireframes: [
				{ src: mpWfAbout, alt: 'Moniepoint redesign wireframe — About Us page' },
				{ src: mpWfBlog, alt: 'Moniepoint redesign wireframe — Blog page' },
				{ src: mpWfHome, alt: 'Moniepoint redesign wireframe — Business home page' },
			],
			ui: [
				{ src: mpUiBlog, alt: 'Moniepoint redesign UI — Blog page' },
				{ src: mpUiAbout, alt: 'Moniepoint redesign UI — About Us page' },
			],
			prototypes: [
				{ src: mpProto2, alt: 'Moniepoint redesign prototype flow — About Us to Contact' },
				{ src: mpProto3, alt: 'Moniepoint redesign prototype flow — Business to Personal banking' },
			],
		},
		tools: ['Figma'],
		figmaUrl: 'https://www.figma.com/proto/UgyPKti1qPam0Z6926EoyV/Untitled?node-id=1145-117&t=AsFdRxe72VJh2QYl-1&scaling=min-zoom&content-scaling=fixed&page-id=537%3A223&starting-point-node-id=1145%3A117',
		overview:
			'A personal concept project reimagining the Moniepoint business website. The redesign explores how a fintech landing page can communicate its offer quickly, build trust and guide business owners toward opening an account. This is not an official Moniepoint project.',
		problem:
			'Fintech websites need to explain several products — payments, loans and business tools — while building trust. Too much information competing for attention can make the main message and next step harder to find.',
		goals: [
			'Communicate the core value proposition within seconds',
			'Create a clear visual hierarchy and one primary call-to-action',
			'Make trust signals easy to notice',
			'Give the interface a modern, confident look',
		],
		targetUsers: ['Small and medium business owners', 'Retailers and merchants', 'Entrepreneurs looking for business banking'],
		research:
			'Discovery involved reviewing the existing website, comparing it with other fintech landing pages, and noting where layout, copy and hierarchy could be simplified for business owners.',
		process: ['Website audit', 'Competitive review', 'Content hierarchy', 'Wireframes', 'UI design', 'Responsive layouts'],
		challenges: [
			{
				challenge: 'Presenting multiple products without cluttering the hero.',
				solution: 'Led with one clear headline and call-to-action, and moved product details into the navigation and sections below.',
			},
			{
				challenge: 'Building credibility on a financial website.',
				solution: 'Placed regulatory and trust indicators close to the main call-to-action, followed by a section featuring the businesses that use the platform.',
			},
		],
		outcome: 'A high-fidelity concept redesign of the Moniepoint business homepage, including the navigation, hero section and trust sections.',
	},
];

export function getProject(slug: string) {
	return PROJECTS.find((p) => p.slug === slug);
}
