import { createFileRoute } from '@tanstack/react-router';
import { Check, Mail, MapPin } from 'lucide-react';

import { ContactForm } from '@/components/ContactForm';
import { Container, PageShell, SectionHeading } from '@/components/PageShell';
import { ProjectCard } from '@/components/ProjectCard';
import { Reveal } from '@/components/Reveal';
import { WhatsAppIcon } from '@/components/SocialIcons';
import { PRICING, SITE } from '@/config/site';
import { PROJECTS } from '@/data/projects';
import { seo } from '@/lib/seo';

export const Route = createFileRoute('/projects/')({
	head: () =>
		seo({
			title: 'Projects & Contact — Rafiu Motunrayo',
			description: 'Selected UI/UX, product and web design case studies, pricing and contact details for Rafiu Motunrayo.',
			path: '/projects',
		}),
	component: ProjectsPage,
});

function ProjectsPage() {
	return (
		<PageShell>
			{/* Projects */}
			<section className="relative overflow-hidden py-16 sm:py-24">
				<div className="absolute -right-32 top-0 size-96 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
				<Container className="relative flex flex-col gap-12">
					<Reveal>
						<SectionHeading
							eyebrow="Selected Work"
							title="Projects & Case Studies"
							intro="A closer look at mobile apps, web experiences and product redesigns — from early wireframes to polished prototypes."
						/>
					</Reveal>

					<div className="grid gap-8 md:grid-cols-2">
						{PROJECTS.map((project, index) => (
							<Reveal key={project.slug} delay={index * 60}>
								<ProjectCard project={project} />
							</Reveal>
						))}
					</div>
				</Container>
			</section>

			{/* Pricing */}
			<section id="pricing" className="border-t border-border py-20 sm:py-28">
				<Container className="flex flex-col gap-12">
					<Reveal>
						<SectionHeading
							eyebrow="Services & Pricing"
							title="Clear starting rates"
							intro="Indicative starting prices in Nigerian Naira (₦). Every project is scoped to your goals and timeline."
						/>
					</Reveal>

					<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{PRICING.map((service, index) => (
							<Reveal key={service.name} delay={index * 50}>
								<article className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift">
									<div className="flex flex-col gap-2">
										<h3 className="font-display text-xl font-bold tracking-tight">{service.name}</h3>
										<p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
									</div>
									<p className="font-display text-3xl font-bold tracking-tight">
										<span className="text-base font-medium text-muted-foreground">From </span>₦{service.price}
									</p>
									<ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
										{service.includes.map((item) => (
											<li key={item} className="flex items-start gap-2.5">
												<Check className="mt-0.5 size-4 shrink-0 text-primary" />
												<span>{item}</span>
											</li>
										))}
									</ul>
									<a
										href="#contact"
										className="mt-auto inline-flex h-11 items-center justify-center rounded-xl border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
									>
										Enquire
									</a>
								</article>
							</Reveal>
						))}
					</div>
				</Container>
			</section>

			{/* Contact */}
			<section id="contact" className="border-t border-border py-20 sm:py-28 scroll-mt-16">
				<Container className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
					<Reveal className="flex flex-col gap-6">
						<SectionHeading
							eyebrow="Contact"
							title="Let’s build something thoughtful"
							intro="Open to full-time roles, internships, freelance projects and collaborations. Reach out directly or send a message using the form."
						/>
						<div className="flex flex-col gap-4 pt-2 text-sm">
							<a
								href={`mailto:${SITE.email}`}
								className="inline-flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
							>
								<span className="flex size-10 items-center justify-center rounded-xl border border-border bg-card">
									<Mail className="size-4" />
								</span>
								<span>{SITE.email}</span>
							</a>
							<a
								href={SITE.whatsappLink}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
							>
								<span className="flex size-10 items-center justify-center rounded-xl border border-border bg-card">
									<WhatsAppIcon className="size-4" />
								</span>
								<span>{SITE.whatsappDisplay}</span>
							</a>
							<div className="inline-flex items-center gap-3 text-muted-foreground">
								<span className="flex size-10 items-center justify-center rounded-xl border border-border bg-card">
									<MapPin className="size-4" />
								</span>
								<span>{SITE.location}</span>
							</div>
						</div>
					</Reveal>

					<Reveal delay={80}>
						<ContactForm />
					</Reveal>
				</Container>
			</section>
		</PageShell>
	);
}
