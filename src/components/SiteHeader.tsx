import { Link } from '@tanstack/react-router';
import { FileText, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { ThemeToggle } from '@/components/ThemeToggle';
import { SITE } from '@/config/site';

const navLinkClass = 'text-sm font-medium text-muted-foreground transition-colors hover:text-primary';
const activeClass = { className: 'text-primary' };

export function SiteHeader() {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 12);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const close = () => setOpen(false);

	return (
		<header data-ev-id="ev_b051bbfdb9"
			className={`sticky top-0 z-50 border-b transition-all duration-300 ${
				scrolled || open ? 'border-border bg-background/85 backdrop-blur-md' : 'border-transparent bg-background/0'
			}`}
		>
			<div data-ev-id="ev_75407ee097" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
				<Link data-ev-id="ev_4837a79d10" to="/" onClick={close} className="flex items-center gap-2.5" aria-label={`${SITE.name} — home`}>
					<span data-ev-id="ev_1bcd63f581" className="flex size-9 items-center justify-center rounded-xl bg-primary font-display text-sm font-bold text-primary-foreground shadow-soft">
						{SITE.initials}
					</span>
					<span data-ev-id="ev_c36b22f46a" className="hidden font-display text-[15px] font-semibold tracking-tight sm:block">{SITE.name}</span>
				</Link>

				<nav data-ev-id="ev_7e6fd8a3a5" className="hidden items-center gap-8 md:flex" aria-label="Main">
					<Link data-ev-id="ev_f1eac84ce1" to="/" className={navLinkClass} activeProps={activeClass} activeOptions={{ exact: true }}>
						Home
					</Link>
					<Link data-ev-id="ev_d34b3eaff5" to="/about" className={navLinkClass} activeProps={activeClass}>
						About
					</Link>
					<Link data-ev-id="ev_47fd4467a0" to="/projects" className={navLinkClass} activeProps={activeClass} activeOptions={{ includeHash: false }}>
						Projects
					</Link>
					<Link data-ev-id="ev_36cd613acd" to="/projects" hash="contact" className={navLinkClass}>
						Contact
					</Link>
				</nav>

				<div data-ev-id="ev_5725f1969e" className="flex items-center gap-2">
					<ThemeToggle />
					<a data-ev-id="ev_e2f7d4374f"
						href={SITE.cvUrl}
						target="_blank"
							rel="noreferrer"
						className="hidden h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary lg:inline-flex"
					>
						<FileText className="size-4" /> CV
					</a>
					<Link data-ev-id="ev_b50a3c80d5"
						to="/projects"
						hash="contact"
						className="hidden h-10 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift md:inline-flex"
					>
						Hire Me
					</Link>
					<button data-ev-id="ev_d77e99f6a2"
						type="button"
						onClick={() => setOpen((v) => !v)}
						aria-label={open ? 'Close menu' : 'Open menu'}
						aria-expanded={open}
						className="inline-flex size-10 items-center justify-center rounded-xl border border-border text-foreground transition-colors hover:border-primary hover:text-primary md:hidden"
					>
						{open ? <X className="size-5" /> : <Menu className="size-5" />}
					</button>
				</div>
			</div>

			{open && (
				<nav data-ev-id="ev_e4da640c4f" className="border-t border-border bg-background px-5 pb-6 pt-2 md:hidden" aria-label="Mobile">
					<div data-ev-id="ev_eaaa9f06ed" className="flex flex-col">
						{[
							{ to: '/', label: 'Home' },
							{ to: '/about', label: 'About' },
							{ to: '/projects', label: 'Projects' },
						].map((item) => (
							<Link data-ev-id="ev_bc7feb1cac" key={item.label} to={item.to} onClick={close} className="border-b border-border py-4 font-display text-lg font-semibold transition-colors hover:text-primary">
								{item.label}
							</Link>
						))}
						<Link data-ev-id="ev_e559549377" to="/projects" hash="contact" onClick={close} className="border-b border-border py-4 font-display text-lg font-semibold transition-colors hover:text-primary">
							Contact
						</Link>
						<Link data-ev-id="ev_21396d3a9b"
							to="/projects"
							hash="contact"
							onClick={close}
							className="mt-5 inline-flex h-12 items-center justify-center rounded-xl bg-primary font-semibold text-primary-foreground"
						>
							Hire Me
						</Link>
						<a data-ev-id="ev_9fc8192b48"
							href={SITE.cvUrl}
							target="_blank"
							rel="noreferrer"
							onClick={close}
							className="mt-3 inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
						>
							<FileText className="size-4" /> CV
						</a>
					</div>
				</nav>
			)}
		</header>
	);
}
