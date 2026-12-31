import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';

import { Container } from '@/components/PageShell';
import { Reveal } from '@/components/Reveal';

interface ContactCtaProps {
	title: string;
	buttonLabel: string;
}

export function ContactCta({ title, buttonLabel }: ContactCtaProps) {
	return (
		<section data-ev-id="ev_931ce7cdae" className="py-20 sm:py-28">
			<Container>
				<Reveal>
					<div data-ev-id="ev_70536a743b" className="relative overflow-hidden rounded-2xl bg-ink px-6 py-16 text-ink-foreground sm:px-14 sm:py-20">
						<div data-ev-id="ev_267a493f44" className="absolute -right-24 -top-24 size-72 rounded-full bg-primary opacity-35 blur-3xl" aria-hidden="true" />
						<div data-ev-id="ev_9d360aa11b" className="absolute -bottom-32 left-10 size-72 rounded-full bg-primary opacity-25 blur-3xl" aria-hidden="true" />
						<div data-ev-id="ev_0ecba8b861" className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
							<h2 data-ev-id="ev_1aedf1e628" className="max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl lg:text-5xl">{title}</h2>
							<Link data-ev-id="ev_39f0f6e92b"
								to="/projects"
								hash="contact"
								className="group inline-flex h-13 shrink-0 items-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
							>
								{buttonLabel}
								<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
							</Link>
						</div>
					</div>
				</Reveal>
			</Container>
		</section>
	);
}
