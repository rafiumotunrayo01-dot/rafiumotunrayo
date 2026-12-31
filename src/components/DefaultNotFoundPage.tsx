import { Link } from '@tanstack/react-router';

/**
 * Default fallback for URLs that do not match a route or provide their own not-found component.
 */
export function DefaultNotFoundPage() {
	return (
		<div data-ev-id="ev_3a29346ab3" className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center text-foreground">
			<p data-ev-id="ev_cddafd5a1d" className="font-display text-7xl font-extrabold text-primary">404</p>
			<h1 data-ev-id="ev_0bfac4fc1d" className="font-display text-3xl font-bold">Page not found</h1>
			<p data-ev-id="ev_054352d7b6" className="text-muted-foreground">The page you’re looking for doesn’t exist.</p>
			<Link data-ev-id="ev_7510ca1044" to="/" className="mt-2 inline-flex h-11 items-center rounded-lg bg-primary px-5 font-semibold text-primary-foreground">
				Back home
			</Link>
		</div>
	);
}
