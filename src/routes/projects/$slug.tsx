import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, ExternalLink, ImageIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { ContactCta } from '@/components/ContactCta';
import { Container, PageShell } from '@/components/PageShell';
import { Reveal } from '@/components/Reveal';
import { FigmaIcon } from '@/components/SocialIcons';
import { getProject, PROJECTS, type ProjectImage } from '@/data/projects';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/projects/$slug')({
	loader: ({ params }) => {
		const project = getProject(params.slug);
		if (!project) throw notFound();
		return { project };
	},
	head: ({ loaderData, params }) =>
		seo({
			title: loaderData ? `${loaderData.project.name} — Case Study` : 'Case Study',
			description: loaderData?.project.summary ?? 'UI/UX design case study by Rafiu Motunrayo.',
			path: `/projects/${params.slug}`,
		}),
	component: ProjectDetail,
});

const SECTIONS = [
	['overview', 'Overview'],
	['problem', 'Problem'],
	['goals', 'Goals'],
	['users', 'Target users'],
	['research', 'Research'],
	['process', 'Design process'],
	['wireframes', 'Wireframes'],
	['ui', 'High-fidelity UI'],
	['prototype', 'Prototype'],
	['challenges', 'Challenges'],
	['outcome', 'Outcome'],
] as const;

const figmaButton =
	'inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift';

function ProjectDetail() {
	const { project } = Route.useLoaderData();
	const index = PROJECTS.findIndex((p) => p.slug === project.slug);
	const next = PROJECTS[(index + 1) % PROJECTS.length]!;

	return (
		<PageShell>
			<section data-ev-id="ev_b332870981" className="relative overflow-hidden pb-12 pt-10 sm:pt-16">
				<div data-ev-id="ev_76e6ce09e0" className="absolute -right-32 -top-24 size-96 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
				<Container className="relative flex flex-col gap-8">
					<Link data-ev-id="ev_18a28f0381" to="/projects" className="inline-flex items-center gap-2 self-start text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
						<ArrowLeft className="size-4" /> All projects
					</Link>
					<Reveal className="flex flex-col gap-6">
						<p data-ev-id="ev_ea041346ec" className="self-start rounded-md bg-primary/15 px-3 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary">{project.category}</p>
						<h1 data-ev-id="ev_dd1f7c38fb" className="max-w-4xl font-display text-4xl font-bold leading-tight tracking-tight text-balance sm:text-6xl">{project.name}</h1>
						<p data-ev-id="ev_ccfd40b335" className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">{project.summary}</p>
						<div data-ev-id="ev_8daee45aea" className="flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-border pt-6 text-sm">
							<div data-ev-id="ev_2958ec1ef0">
								<p data-ev-id="ev_7811556710" className="text-muted-foreground">Role</p>
								<p data-ev-id="ev_3cc3fcbdc6" className="font-semibold">UI/UX & Product Designer</p>
							</div>
							<div data-ev-id="ev_3aee24cbc1">
								<p data-ev-id="ev_13929323ff" className="text-muted-foreground">Tools</p>
								<p data-ev-id="ev_034b9de774" className="font-semibold">{project.tools.join(', ')}</p>
							</div>
							<a data-ev-id="ev_4922d21dbd" href={project.figmaUrl} target="_blank" rel="noreferrer" className={`${figmaButton} sm:ml-auto`}>
								<FigmaIcon className="size-4" /> View in Figma
								<ExternalLink className="size-3.5" />
							</a>
						</div>
					</Reveal>
					<Reveal delay={120}>
						<img data-ev-id="ev_d0fe74bafd"
							src={project.cover}
							alt={`${project.name} design mockup`}
							width={1536}
							height={1024}
							className="aspect-[16/9] w-full rounded-2xl border border-border object-cover shadow-soft"
						/>
					</Reveal>
				</Container>
			</section>

			<section data-ev-id="ev_44e9ef8f17" className="pb-16">
				<Container className="grid gap-12 lg:grid-cols-[200px_1fr]">
					<nav data-ev-id="ev_9c58d4187f" className="hidden lg:block" aria-label="Case study sections">
						<ul data-ev-id="ev_cdfe9f7353" className="sticky top-28 flex flex-col gap-1 border-l border-border">
							{SECTIONS.map(([id, label]) => (
								<li data-ev-id="ev_90f93a00b8" key={id}>
									<a data-ev-id="ev_8c1ca2808d" href={`#${id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary">
										{label}
									</a>
								</li>
							))}
						</ul>
					</nav>

					<div data-ev-id="ev_707ed250e1" className="flex min-w-0 flex-col gap-16">
						<Block id="overview" title="Project overview">
							<p data-ev-id="ev_b353cd88a0">{project.overview}</p>
						</Block>
						<Block id="problem" title="Problem statement">
							<p data-ev-id="ev_c966bd977f" className="border-l-4 border-coral pl-5 font-display text-xl font-semibold leading-snug text-foreground">{project.problem}</p>
						</Block>
						<Block id="goals" title="Project goals">
							<ul data-ev-id="ev_6c46497354" className="grid gap-3 sm:grid-cols-2">
								{project.goals.map((g) => (
									<li data-ev-id="ev_dca0347055" key={g} className="rounded-xl border border-border bg-card p-4 text-sm text-foreground shadow-soft">
										{g}
									</li>
								))}
							</ul>
						</Block>
						<Block id="users" title="Target users">
							<ul data-ev-id="ev_1938cbfa11" className="flex flex-wrap gap-2">
								{project.targetUsers.map((u) => (
									<li data-ev-id="ev_42cb0aee65" key={u} className="rounded-lg bg-primary/15 px-3 py-2 text-sm font-medium text-primary">
										{u}
									</li>
								))}
							</ul>
						</Block>
						<Block id="research" title="Research & discovery">
							<p data-ev-id="ev_47e4fa310d">{project.research}</p>
						</Block>
						<Block id="process" title="Design process">
							<ol data-ev-id="ev_b0c95280d8" className="flex flex-wrap items-center gap-2">
								{project.process.map((step, i) => (
									<li data-ev-id="ev_363f136d20" key={step} className="flex items-center gap-2">
										<span data-ev-id="ev_4984c1b3d1" className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground">{step}</span>
										{i < project.process.length - 1 && <ArrowRight className="size-4 text-muted-foreground" />}
									</li>
								))}
							</ol>
						</Block>
						<Block id="wireframes" title="Wireframes">
							<div data-ev-id="ev_519e545cfc" className={`grid items-start gap-4 ${project.gallery?.layout === 'desktop' ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
								{project.gallery
									? project.gallery.wireframes.map((img, i) => (
											<Shot key={img.alt} image={img} className={project.gallery?.layout === 'desktop' && i === 0 ? 'sm:col-span-2' : ''} />
										))
									: [1, 2, 3].map((n) => <Placeholder key={n} label={`Wireframe ${n}`} tall />)}
							</div>
						</Block>
						<Block id="ui" title="High-fidelity UI designs">
							<div data-ev-id="ev_466b2cc353" className="grid items-start gap-4 sm:grid-cols-2">
								<img data-ev-id="ev_e5bf6251cc"
									src={project.cover}
									alt={`${project.name} high-fidelity UI mockup`}
									width={1536}
									height={1024}
									loading="lazy"
									className="aspect-[3/2] w-full rounded-xl border border-border object-cover sm:col-span-2"
								/>
								{project.gallery ? (
									project.gallery.ui.map((img) => <Shot key={img.alt} image={img} />)
								) : (
									<>
										<Placeholder label="UI screen" />
										<Placeholder label="UI screen" />
									</>
								)}
							</div>
						</Block>
						<Block id="prototype" title="Prototype screenshots">
							<div data-ev-id="ev_979eb0144f" className="grid items-start gap-4 sm:grid-cols-2">
								{project.gallery ? (
									project.gallery.prototypes.map((img) => <Shot key={img.alt} image={img} />)
								) : (
									<>
										<Placeholder label="Prototype flow" />
										<Placeholder label="Prototype flow" />
									</>
								)}
							</div>
							<a data-ev-id="ev_cbc1f5ed3b" href={project.figmaUrl} target="_blank" rel="noreferrer" className={`${figmaButton} self-start`}>
								<FigmaIcon className="size-4" /> View in Figma
								<ExternalLink className="size-3.5" />
							</a>
						</Block>
						<Block id="challenges" title="Challenges & solutions">
							<div data-ev-id="ev_3ebdaaee3f" className="flex flex-col gap-4">
								{project.challenges.map((c) => (
									<div data-ev-id="ev_95eab6f2b8" key={c.challenge} className="grid gap-4 rounded-xl border border-border bg-card p-6 shadow-soft sm:grid-cols-2">
										<div data-ev-id="ev_c71a9b63d8" className="flex flex-col gap-1">
											<p data-ev-id="ev_fe615ceba1" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Challenge</p>
											<p data-ev-id="ev_46c8648fb1" className="text-sm text-foreground">{c.challenge}</p>
										</div>
										<div data-ev-id="ev_0010bb5ab5" className="flex flex-col gap-1">
											<p data-ev-id="ev_ad9ba07972" className="text-xs font-semibold uppercase tracking-wider text-primary">Solution</p>
											<p data-ev-id="ev_7de1c36440" className="text-sm text-foreground">{c.solution}</p>
										</div>
									</div>
								))}
							</div>
						</Block>
						<Block id="outcome" title="Final outcome">
							<p data-ev-id="ev_16d4e67906">{project.outcome}</p>
							<div data-ev-id="ev_dbfbdaf046" className="flex flex-wrap gap-2 pt-2">
								<span data-ev-id="ev_52a25a9599" className="text-sm font-semibold text-foreground">Tools used:</span>
								{project.tools.map((t) => (
									<span data-ev-id="ev_6d8bf0fa49" key={t} className="rounded-md border border-border px-2 py-1 text-xs">
										{t}
									</span>
								))}
							</div>
						</Block>

						<Link data-ev-id="ev_e77f6fa8b4"
							to="/projects/$slug"
							params={{ slug: next.slug }}
							className="group flex items-center justify-between gap-6 rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 sm:p-8"
						>
							<div data-ev-id="ev_79b653c418" className="flex flex-col gap-1">
								<span data-ev-id="ev_191bd76695" className="text-sm text-muted-foreground">Next project</span>
								<span data-ev-id="ev_c22fe7cc12" className="font-display text-2xl font-bold">{next.name}</span>
							</div>
							<ArrowRight className="size-6 transition-transform group-hover:translate-x-1" />
						</Link>
					</div>
				</Container>
			</section>

			<ContactCta title="Like what you see? Let’s build something great together." buttonLabel="Contact Me" />
		</PageShell>
	);
}

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
	return (
		<Reveal>
			<section data-ev-id="ev_e2badb145f" id={id} className="flex scroll-mt-24 flex-col gap-5 text-base leading-relaxed text-muted-foreground text-pretty">
				<h2 data-ev-id="ev_914e4b414e" className="font-display text-2xl font-bold tracking-tight text-foreground">{title}</h2>
				{children}
			</section>
		</Reveal>
	);
}

/** Frame for a Figma export that hasn't been added yet. */
function Placeholder({ label, tall = false }: { label: string; tall?: boolean }) {
	return (
		<div data-ev-id="ev_fd607a35f0"
			className={`flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/60 p-6 text-center text-muted-foreground ${
				tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
			}`}
		>
			<ImageIcon className="size-6" />
			<span data-ev-id="ev_8f3753e8b0" className="text-sm font-medium">{label}</span>
			<span data-ev-id="ev_d227b0971b" className="text-xs">Add Figma export</span>
		</div>
	);
}

/** A real design screenshot, shown whole on a soft backdrop. */
function Shot({ image, className = '' }: { image: ProjectImage; className?: string }) {
	return (
		<a data-ev-id="ev_9f490654d5"
			href={image.src}
			target="_blank"
			rel="noreferrer"
			className={`group flex items-start justify-center overflow-hidden rounded-xl border border-border bg-muted/60 p-3 transition-colors hover:border-primary/40 sm:p-4 ${className}`}
		>
			<img data-ev-id="ev_4ff4b8419d" src={image.src} alt={image.alt} loading="lazy" className="h-auto w-full rounded-lg shadow-sm transition-transform duration-500 group-hover:scale-[1.02]" />
		</a>
	);
}
