import type { ReactNode } from 'react';

import { BackToTop } from '@/components/BackToTop';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export function PageShell({ children }: { children: ReactNode }) {
	return (
		<div data-ev-id="ev_230e83647f" className="flex min-h-screen flex-col bg-background text-foreground">
			<SiteHeader />
			<main data-ev-id="ev_aaf51fe244" className="flex-1">{children}</main>
			<SiteFooter />
			<BackToTop />
		</div>
	);
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
	return <div data-ev-id="ev_6e135fc22f" className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
	return (
		<div data-ev-id="ev_e974cddf6d" className="flex max-w-2xl flex-col gap-4">
			<p data-ev-id="ev_eb0344b048" className="flex items-center gap-2 text-sm font-semibold text-primary">
				<span data-ev-id="ev_8844d3672b" className="h-px w-6 bg-coral" />
				{eyebrow}
			</p>
			<h2 data-ev-id="ev_953f0cda13" className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
			{intro && <p data-ev-id="ev_e30adda9c4" className="text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">{intro}</p>}
		</div>
	);
}
