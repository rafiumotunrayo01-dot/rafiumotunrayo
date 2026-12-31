import { Link } from '@tanstack/react-router';
import { Mail, MapPin } from 'lucide-react';

import { FigmaIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, XIcon } from '@/components/SocialIcons';
import { SITE } from '@/config/site';

export function SiteFooter() {
	const socials = [
		{ label: 'LinkedIn', href: SITE.linkedin, Icon: LinkedInIcon },
		{ label: 'Instagram', href: SITE.instagram, Icon: InstagramIcon },
		{ label: 'X (Twitter)', href: SITE.x, Icon: XIcon },
		{ label: 'Figma', href: SITE.figma, Icon: FigmaIcon },
		{ label: 'WhatsApp', href: SITE.whatsappLink, Icon: WhatsAppIcon },
	];

	return (
		<footer data-ev-id="ev_524dd376f3" className="border-t border-border bg-card">
			<div data-ev-id="ev_058c594d56" className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
				<div data-ev-id="ev_ad7969de74" className="flex flex-col gap-4">
					<Link data-ev-id="ev_e16c498309" to="/" className="font-display text-xl font-bold tracking-tight">
						{SITE.name}
					</Link>
					<p data-ev-id="ev_2f26cedbb3" className="max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">
						UI/UX, product and web designer crafting intuitive, accessible digital experiences. Open to jobs, internships, collaborations and freelance
						projects.
					</p>
					<div data-ev-id="ev_fe30687d38" className="flex gap-2">
						{socials.map(({ label, href, Icon }) => (
							<a data-ev-id="ev_f5fbf1b0d6"
								key={label}
								href={href}
								target="_blank"
								rel="noreferrer"
								aria-label={label}
								className="flex size-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/10 hover:text-primary"
							>
								<Icon className="size-[18px]" />
							</a>
						))}
					</div>
				</div>

				<div data-ev-id="ev_94eee67f11" className="flex flex-col gap-3">
					<p data-ev-id="ev_8e7b9fabaf" className="text-sm font-semibold">Pages</p>
					<Link data-ev-id="ev_1a8b297699" to="/" className="text-sm text-muted-foreground transition-colors hover:text-primary">
						Home
					</Link>
					<Link data-ev-id="ev_4b1ff919a5" to="/about" className="text-sm text-muted-foreground transition-colors hover:text-primary">
						About Me
					</Link>
					<Link data-ev-id="ev_da92fca367" to="/projects" className="text-sm text-muted-foreground transition-colors hover:text-primary">
						Projects
					</Link>
					<Link data-ev-id="ev_45a5e9555e" to="/projects" hash="contact" className="text-sm text-muted-foreground transition-colors hover:text-primary">
						Contact
					</Link>
				</div>

				<div data-ev-id="ev_24d46df2c7" className="flex flex-col gap-3">
					<p data-ev-id="ev_cf204ee556" className="text-sm font-semibold">Get in touch</p>
					<a data-ev-id="ev_70d5ef4728" href={`mailto:${SITE.email}`} className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
						<Mail className="size-4" /> {SITE.email}
					</a>
					<a data-ev-id="ev_f21326028a" href={SITE.whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
						<WhatsAppIcon className="size-4" /> {SITE.whatsappDisplay}
					</a>
					<p data-ev-id="ev_3d643bd2db" className="flex items-center gap-2 text-sm text-muted-foreground">
						<MapPin className="size-4" /> {SITE.location}
					</p>
				</div>
			</div>
			<div data-ev-id="ev_0fd650f74f" className="border-t border-border">
				<div data-ev-id="ev_c1fd222051" className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between sm:px-8">
					<p data-ev-id="ev_ecd903c754">© 2026 {SITE.name}. All rights reserved.</p>
					<p data-ev-id="ev_d0d4ddd116">Designed with care in Lagos, Nigeria.</p>
				</div>
			</div>
		</footer>
	);
}
