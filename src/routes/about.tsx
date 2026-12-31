import { createFileRoute } from '@tanstack/react-router';
import { Check, FileText, Heart, Lightbulb, Puzzle, Rocket, ScanEye, Sparkles, Users } from 'lucide-react';

import workspace from '@/assets/generated/workspace.webp';
import { ContactCta } from '@/components/ContactCta';
import { Container, PageShell, SectionHeading } from '@/components/PageShell';
import { Reveal } from '@/components/Reveal';
import { SITE } from '@/config/site';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/about')({
	head: () =>
		seo({
			title: 'About Rafiu Motunrayo — UI/UX Designer',
			description: 'My journey into UI/UX and web design, my design process, skills, tools and what I bring to a product team.',
			path: '/about',
		}),
	component: AboutPage,
});

const PROCESS = [
	{ title: 'Understand the problem', text: 'Clarify the challenge, the context and what success looks like.' },
	{ title: 'Research users', text: 'Learn who the users are, what they need and where they struggle.' },
	{ title: 'Define requirements', text: 'Turn insights into clear goals, features and user flows.' },
	{ title: 'Create wireframes', text: 'Sketch structure and layout quickly, focusing on flow over polish.' },
	{ title: 'Design user interfaces', text: 'Craft high-fidelity, accessible and consistent visual designs.' },
	{ title: 'Build interactive prototypes', text: 'Bring designs to life to communicate and validate ideas.' },
	{ title: 'Test and improve', text: 'Gather feedback, find friction and iterate toward a better experience.' },
];

const DESIGN_SKILLS = [
	'User Interface Design',
	'User Experience Design',
	'Wireframing',
	'Prototyping',
	'User Research',
	'Responsive Design',
	'Design Systems',
	'Information Architecture',
];

const TOOLS = ['Figma', 'Elementor', 'Canva', 'AI design tools', 'Adobe Photoshop'];

const STRENGTHS = [
	{ icon: Lightbulb, title: 'Creativity', text: 'Fresh ideas and visual solutions that make products memorable.' },
	{ icon: Puzzle, title: 'Problem-solving', text: 'I start with the “why” and design to solve real user problems.' },
	{ icon: Rocket, title: 'Willingness to learn', text: 'Curious, coachable and always improving my craft and tools.' },
	{ icon: ScanEye, title: 'Attention to detail', text: 'Spacing, consistency and micro-details that make UI feel polished.' },
	{ icon: Users, title: 'Collaboration', text: 'I communicate clearly and enjoy working with developers and stakeholders.' },
	{ icon: Heart, title: 'User focus', text: 'A genuine interest in building products people find useful and enjoyable.' },
];

function AboutPage() {
	return (
		<PageShell>
			{/* Intro */}
			<section data-ev-id="ev_60c006021e" className="relative overflow-hidden py-16 sm:py-24">
				<div data-ev-id="ev_0fc24d18fc" className="absolute -right-32 top-0 size-96 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
				<Container className="relative grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
					<Reveal className="flex flex-col gap-6 lg:sticky lg:top-28">
						<p data-ev-id="ev_b9a8d41367" className="flex items-center gap-2 text-sm font-semibold text-primary">
							<span data-ev-id="ev_0fab238ef5" className="h-px w-6 bg-coral" /> About me
						</p>
						<h1 data-ev-id="ev_c93d0a947b" className="font-display text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">
							I design digital experiences that make life a little easier.
						</h1>
						<div data-ev-id="ev_3e3ddab02f" className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-soft">
							<img data-ev-id="ev_367cab3ac0" src={workspace} alt="Wireframes and sketches on a designer's desk" width={1536} height={1024} className="size-full object-cover" />
						</div>
					</Reveal>
					<Reveal delay={120} className="flex flex-col gap-6 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg lg:pt-12">
						<p data-ev-id="ev_621e2f4aae">
							I’m <span data-ev-id="ev_68016dae1a" className="font-semibold text-foreground">{SITE.name}</span>, a UI/UX Designer, Product Designer and Web Designer based in{' '}
							{SITE.location}.
						</p>
						<p data-ev-id="ev_4e4c3039ab">
							My journey into design started with curiosity about technology and why some digital products feel effortless while others feel frustrating.
							That curiosity grew into a passion for understanding people and designing experiences around their needs.
						</p>
						<p data-ev-id="ev_fcaaa00c93">
							I enjoy solving problems — taking a messy, real-world challenge and turning it into something clear, intuitive and useful. I’ve applied this
							across mobile apps, web platforms and websites, from AI-powered apps for waste management and smart farming to a school portal, a beauty business website and a fintech redesign.
						</p>
						<p data-ev-id="ev_c9526c579f">
							I’m committed to creating digital experiences that are accessible, functional and visually appealing, and I’m always learning — new tools,
							new methods and new ways to serve users better.
						</p>
						<div data-ev-id="ev_166aaf2375" className="mt-2 grid gap-3 rounded-xl border border-border bg-card p-6 text-sm shadow-soft sm:grid-cols-2">
							{['Open to full-time roles', 'Open to internships', 'Available for freelance', 'Happy to collaborate'].map((item) => (
								<p data-ev-id="ev_b4697ec974" key={item} className="flex items-center gap-2 font-medium text-foreground">
									<Check className="size-4 text-primary" /> {item}
								</p>
							))}
						</div>
						<a data-ev-id="ev_e3d9adcbf2"
							href={SITE.cvUrl}
							target="_blank"
							rel="noreferrer"
							className="inline-flex h-12 items-center gap-2 self-start rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
						>
							<FileText className="size-4" /> CV
						</a>
					</Reveal>
				</Container>
			</section>

			{/* Process */}
			<section data-ev-id="ev_5b4f295a5d" className="border-y border-border bg-card py-20 sm:py-28">
				<Container className="flex flex-col gap-14">
					<Reveal>
						<SectionHeading eyebrow="My design process" title="From problem to polished product" intro="A flexible, user-centred process I adapt to every project." />
					</Reveal>
					<ol data-ev-id="ev_85e62b97fd" className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
						{PROCESS.map((step, i) => (
							<Reveal key={step.title} delay={(i % 4) * 80} className="h-full">
								<li data-ev-id="ev_470d05bd5c" className="group flex h-full flex-col gap-4 rounded-xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft">
									<span data-ev-id="ev_4d3b5072ce" className="flex size-10 items-center justify-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground">
										{i + 1}
									</span>
									<h3 data-ev-id="ev_a330f655f4" className="font-display text-lg font-bold">{step.title}</h3>
									<p data-ev-id="ev_3ee2de0187" className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
								</li>
							</Reveal>
						))}
						<Reveal delay={240} className="h-full">
							<li data-ev-id="ev_579b115327" className="flex h-full flex-col justify-center gap-2 rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
								<Sparkles className="size-5 text-amber" />
								Repeat and refine — good design is iterative.
							</li>
						</Reveal>
					</ol>
				</Container>
			</section>

			{/* Skills */}
			<section data-ev-id="ev_0982395a0a" className="py-20 sm:py-28">
				<Container className="flex flex-col gap-12">
					<Reveal>
						<SectionHeading eyebrow="Skills" title="What I work with" />
					</Reveal>
					<div data-ev-id="ev_064e6d8d21" className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
						<Reveal>
							<div data-ev-id="ev_547e776742" className="flex h-full flex-col gap-6 rounded-2xl border border-border bg-card p-7 shadow-soft sm:p-9">
								<h3 data-ev-id="ev_ac6de34c0f" className="font-display text-xl font-bold">Design Skills</h3>
								<ul data-ev-id="ev_f7cbfb095d" className="grid gap-3 sm:grid-cols-2">
									{DESIGN_SKILLS.map((s) => (
										<li data-ev-id="ev_16db147c95" key={s} className="flex items-center gap-3 rounded-lg bg-muted px-4 py-3 text-sm font-medium">
											<span data-ev-id="ev_6c2563683f" className="size-1.5 rounded-full bg-primary" /> {s}
										</li>
									))}
								</ul>
							</div>
						</Reveal>
						<Reveal delay={100}>
							<div data-ev-id="ev_15b2ce240a" className="flex h-full flex-col gap-6 rounded-2xl bg-ink p-7 text-ink-foreground sm:p-9">
								<h3 data-ev-id="ev_7b7ae989b2" className="font-display text-xl font-bold">Tools</h3>
								<ul data-ev-id="ev_aa1a3e6778" className="flex flex-col gap-3">
									{TOOLS.map((t) => (
										<li data-ev-id="ev_0d5047d74d" key={t} className="flex items-center justify-between border-b border-white/10 pb-3 text-sm font-medium last:border-0">
											{t}
											<span data-ev-id="ev_42ced55abd" className="size-1.5 rounded-full bg-amber" />
										</li>
									))}
								</ul>
							</div>
						</Reveal>
					</div>
				</Container>
			</section>

			{/* Strengths */}
			<section data-ev-id="ev_6fb7c7cb80" className="border-t border-border bg-surface py-20 sm:py-28">
				<Container className="flex flex-col gap-12">
					<Reveal>
						<SectionHeading eyebrow="What I bring to a team" title="More than pixels" intro="The qualities I bring to every team and project I’m part of." />
					</Reveal>
					<div data-ev-id="ev_bb616aaa00" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
						{STRENGTHS.map(({ icon: Icon, title, text }, i) => (
							<Reveal key={title} delay={(i % 3) * 80} className="h-full">
								<div data-ev-id="ev_1d188f7973" className="flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
									<span data-ev-id="ev_86947533ca" className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
										<Icon className="size-5" />
									</span>
									<h3 data-ev-id="ev_7f3e7f2226" className="font-display text-lg font-bold">{title}</h3>
									<p data-ev-id="ev_8c18f0e3f5" className="text-sm leading-relaxed text-muted-foreground">{text}</p>
								</div>
							</Reveal>
						))}
					</div>
				</Container>
			</section>

			<ContactCta title="Let’s connect — I’d love to hear about your team, project or opportunity." buttonLabel="Get in Touch" />
		</PageShell>
	);
}
