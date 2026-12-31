import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

import type { Project } from '@/data/projects';

export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
	return (
		<article data-ev-id="ev_29fc24baea" className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift">
			<Link data-ev-id="ev_eef492f24f" to="/projects/$slug" params={{ slug: project.slug }} className="block overflow-hidden bg-muted focus-visible:outline-none">
				<img data-ev-id="ev_ec78ca4336"
					src={project.cover}
					alt={`${project.name} design mockup`}
					loading="lazy"
					width={1536}
					height={1024}
					className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${large ? 'aspect-[16/9]' : 'aspect-[3/2]'}`}
				/>
			</Link>
			<div data-ev-id="ev_3885006bc4" className="flex flex-1 flex-col gap-3 p-6">
				<Link data-ev-id="ev_46589dd076" to="/projects/$slug" params={{ slug: project.slug }} className="flex flex-col gap-3 focus-visible:outline-none">
					<p data-ev-id="ev_0158026655" className="self-start rounded-md bg-primary/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">{project.category}</p>
					<h3 data-ev-id="ev_b12e56b1be" className={`font-display font-bold tracking-tight ${large ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{project.name}</h3>
					<p data-ev-id="ev_f32ec74bd7" className="text-sm leading-relaxed text-muted-foreground text-pretty">{project.summary}</p>
				</Link>
				<ul data-ev-id="ev_9537adf847" className="flex flex-wrap gap-1.5 pt-1" aria-label="Tools used">
					{project.tools.map((tool) => (
						<li data-ev-id="ev_1879a943bc" key={tool} className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">
							{tool}
						</li>
					))}
				</ul>
				<div data-ev-id="ev_9ba89eb579" className="mt-auto flex flex-wrap items-center gap-3 pt-3">
					<Link data-ev-id="ev_9f4992b350"
						to="/projects/$slug"
						params={{ slug: project.slug }}
						className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
					>
						View Project
						<ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
					</Link>
					<a data-ev-id="ev_4b8bed2ea3"
						href={project.figmaUrl}
						target="_blank"
						rel="noreferrer"
						className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
					>
						View in Figma
						<ExternalLink className="size-3.5" />
					</a>
				</div>
			</div>
		</article>
	);
}
