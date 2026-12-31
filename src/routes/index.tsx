import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Compass, FileText, LayoutTemplate, MapPin, MonitorSmartphone, PenTool, Search, Smartphone } from 'lucide-react';

import portrait from '@/assets/uploads/rafiu-portrait.png';
import workspace from '@/assets/generated/workspace.webp';
import { ContactCta } from '@/components/ContactCta';
import { Container, PageShell, SectionHeading } from '@/components/PageShell';
import { ProjectCard } from '@/components/ProjectCard';
import { Reveal } from '@/components/Reveal';
import { SITE } from '@/config/site';
import { PROJECTS } from '@/data/projects';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/')({
	head: () => ({
		...seo({
			title: 'Rafiu Motunrayo — UI/UX & Product Designer',
			description: 'UI/UX, product and web designer in Lagos, Nigeria creating intuitive, user-centred digital experiences. Open to jobs and freelance work.',
			path: '/',
		}),
		scripts: [
			{
				type: 'application/ld+json',
				children: JSON.stringify({
					'@context': 'https://schema.org',
					'@type': 'Person',
					name: SITE.name,
					jobTitle: 'UI/UX Designer, Product Designer, Web Designer',
					email: `mailto:${SITE.email}`,
					address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
				}),
			},
		],
	}),
	component: HomePage,
});

const SERVICES = [
	{ icon: PenTool, title: 'UI/UX Design', text: 'Interfaces that look refined and feel effortless, grounded in how people actually use them.' },
	{ icon: Smartphone, title: 'Mobile App Design', text: 'Clear, thumb-friendly app experiences for iOS and Android.' },
	{ icon: MonitorSmartphone, title: 'Website Design', text: 'Responsive websites that communicate clearly and guide visitors to act.' },
	{ icon: LayoutTemplate, title: 'Wireframing & Prototyping', text: 'Fast, testable layouts and clickable prototypes to validate ideas early.' },
	{ icon: Search, title: 'User Research', text: 'Understanding user needs, behaviours and pain points before designing.' },
	{ icon: Compass, title: 'Product Design', text: 'Shaping products end-to-end — from problem definition to polished UI.' },
];

function HomePage() {
	const [first, ...rest] = PROJECTS;

	return (
		<PageShell>
			{/* Hero */}
			<section data-ev-id="ev_7368a8465d" className="relative overflow-hidden">
				<div data-ev-id="ev_7e60d861f6" className="hero-glow absolute inset-0" aria-hidden="true" />
				<div data-ev-id="ev_f1d38d44ca" className="dot-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
				<div data-ev-id="ev_f1d38d44ca" className="absolute -right-32 -top-24 size-96 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
				<div data-ev-id="ev_4f2d9a6928" className="absolute -bottom-32 -left-24 size-80 rounded-full bg-mint/40 blur-3xl" aria-hidden="true" />
				<Container className="relative grid items-center gap-14 pb-20 pt-12 sm:pt-20 lg:grid-cols-[1.25fr_1fr] lg:pb-28">
					<Reveal className="flex flex-col gap-7">
						<div data-ev-id="ev_7aeff4a1c5" className="flex flex-wrap items-center gap-3">
							<span data-ev-id="ev_5a98b72bca" className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-medium shadow-soft">
								<span data-ev-id="ev_3701e48a6f" className="relative flex size-2">
									<span data-ev-id="ev_f47e6404bf" className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-40" />
									<span data-ev-id="ev_b4d40b825e" className="relative inline-flex size-2 rounded-full bg-primary" />
								</span>
								Open to jobs, internships & freelance
							</span>
							<span data-ev-id="ev_1e9d6f36b0" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
								<MapPin className="size-3.5" /> {SITE.location}
							</span>
						</div>
						<div data-ev-id="ev_1849fabbc7" className="flex flex-col gap-4">
							<h1 data-ev-id="ev_6e73b63213" className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
								Rafiu <span data-ev-id="ev_4bf18665f9" className="text-gradient-brand">Motunrayo</span>
							</h1>
							<p data-ev-id="ev_72f6228ebb" className="font-display text-lg font-semibold text-muted-foreground sm:text-xl">
								UI/UX Designer <span data-ev-id="ev_a02b170de0" className="text-coral">|</span> Product Designer <span data-ev-id="ev_43461765f3" className="text-coral">|</span> Web Designer
							</p>
						</div>
						<p data-ev-id="ev_c9552d3ea5" className="max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
							Hi, I’m Rafiu Motunrayo, a UI/UX Designer and a Web Designer passionate about creating meaningful digital experiences. I transform ideas and
							real-world problems into intuitive, functional, and user-centred designs.
						</p>
						<div data-ev-id="ev_3726c1134e" className="flex flex-wrap gap-3">
							<Link data-ev-id="ev_1a2ec4b7fc"
								to="/projects"
								className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
							>
								View My Work
								<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
							</Link>
							<Link data-ev-id="ev_5b97e412fc"
								to="/projects"
								hash="contact"
								className="inline-flex h-12 items-center rounded-xl border border-border bg-card px-6 font-semibold transition-colors hover:border-primary hover:text-primary"
							>
								Hire Me
							</Link>
							<a data-ev-id="ev_2b8671edc5"
								href={SITE.cvUrl}
								target="_blank"
							rel="noreferrer"
								className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card px-6 font-semibold transition-colors hover:border-primary hover:text-primary"
							>
								<FileText className="size-4" /> CV
							</a>
						</div>
					</Reveal>

					<Reveal delay={150} className="relative mx-auto w-full max-w-sm lg:max-w-none">
						<div data-ev-id="ev_cffba88de2" className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-muted shadow-soft">
							<img data-ev-id="ev_cec7dad9d8" src={portrait} alt="Portrait of Rafiu Motunrayo, UI/UX designer" width={492} height={607} fetchPriority="high" className="size-full object-cover object-top" />
						</div>
						<div data-ev-id="ev_e5daee5cf4" className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-lift sm:-left-8">
							<span data-ev-id="ev_76d4629824" className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
								<PenTool className="size-5" />
							</span>
							<div data-ev-id="ev_f49d090d85">
								<p data-ev-id="ev_f9bd187a46" className="text-sm font-semibold">5 featured projects</p>
								<p data-ev-id="ev_3818e06338" className="text-xs text-muted-foreground">Mobile, web & AI products</p>
							</div>
						</div>
						<div data-ev-id="ev_4475f396bd" className="absolute -right-3 top-8 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-lift sm:-right-6">
							Figma · Elementor
						</div>
					</Reveal>
				</Container>
			</section>

			{/* About preview */}
			<section data-ev-id="ev_35073044dc" className="border-y border-border bg-card py-20 sm:py-28">
				<Container className="grid items-center gap-12 lg:grid-cols-2">
					<Reveal>
						<img data-ev-id="ev_a791c7adaf" src={workspace} alt="Design workspace with wireframes and sketches" width={1536} height={1024} loading="lazy" className="aspect-[4/3] w-full rounded-2xl border border-border object-cover shadow-soft" />
					</Reveal>
					<Reveal delay={100} className="flex flex-col gap-6">
						<SectionHeading eyebrow="About me" title="Designing with empathy, clarity and purpose." />
						<p data-ev-id="ev_b8ad95f9ff" className="leading-relaxed text-muted-foreground text-pretty">
							I’m driven by user-centred design and the challenge of solving real problems. Every project starts with understanding people — through research
							and asking the right questions — before moving into wireframes, prototypes and polished interfaces.
						</p>
						<p data-ev-id="ev_d8f7330709" className="leading-relaxed text-muted-foreground text-pretty">
							I love turning complex ideas into simple, accessible experiences, and I care about the small details that make a product feel thoughtful.
						</p>
						<Link data-ev-id="ev_add70412d1" to="/about" className="group inline-flex items-center gap-2 font-semibold text-primary">
							More about me
							<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
						</Link>
					</Reveal>
				</Container>
			</section>

			{/* Featured projects */}
			<section data-ev-id="ev_9e8c80078b" id="work" className="py-20 sm:py-28">
				<Container className="flex flex-col gap-12">
					<Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
						<SectionHeading
							eyebrow="Featured work"
							title="Selected projects"
							intro="A collection of mobile apps, web platforms and websites — each designed around a real problem."
						/>
						<Link data-ev-id="ev_ded5cb973b"
							to="/projects"
							className="group inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-xl border border-border bg-card px-5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary md:self-auto"
						>
							View All Projects
							<ArrowUpRight className="size-4" />
						</Link>
					</Reveal>
					{first && (
						<Reveal>
							<ProjectCard project={first} large />
						</Reveal>
					)}
					<div data-ev-id="ev_4019e88e26" className="grid gap-6 md:grid-cols-2">
						{rest.map((p, i) => (
							<Reveal key={p.slug} delay={(i % 2) * 100}>
								<ProjectCard project={p} />
							</Reveal>
						))}
					</div>
				</Container>
			</section>

			{/* Services */}
			<section data-ev-id="ev_bd5523f032" className="border-t border-border bg-surface py-20 sm:py-28">
				<Container className="flex flex-col gap-12">
					<Reveal>
						<SectionHeading eyebrow="Services" title="How I can help" intro="From early research to final UI, I design digital products that are useful, usable and beautiful." />
					</Reveal>
					<div data-ev-id="ev_e40a9b4869" className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
						{SERVICES.map(({ icon: Icon, title, text }, i) => (
							<Reveal key={title} delay={(i % 3) * 80} className="h-full">
								<div data-ev-id="ev_85bb933199" className="group flex h-full flex-col gap-4 bg-card p-7 transition-colors hover:bg-background">
									<span data-ev-id="ev_a7dc1264eb" className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary transition-transform group-hover:-translate-y-0.5">
										<Icon className="size-5" />
									</span>
									<h3 data-ev-id="ev_7814bcfb04" className="font-display text-lg font-bold">{title}</h3>
									<p data-ev-id="ev_734ab516cb" className="text-sm leading-relaxed text-muted-foreground text-pretty">{text}</p>
								</div>
							</Reveal>
						))}
					</div>
				</Container>
			</section>

			<ContactCta title="Have a project in mind or looking for a passionate UI/UX designer / Web Designer? Let’s work together." buttonLabel="Contact Me" />
		</PageShell>
	);
}
