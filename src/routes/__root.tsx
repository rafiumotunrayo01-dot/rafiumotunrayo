import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router';
import type { ReactNode } from 'react';

import { getAppHead, HTML_DIR, HTML_LANG } from '@/config/app-head';
// CSS is linked as a stylesheet URL so it's in <head> on first SSR paint.
// @tailwindcss/vite processes it at build/dev time; the URL is stable across HMR.
import indexCss from '@/index.css?url';
import { AppProviders } from '@/providers/AppProviders';

// Applies the saved (or system) colour theme before first paint to avoid a flash.
const THEME_INIT_SCRIPT = `try{if(localStorage.getItem('theme')!=='light'){document.documentElement.classList.add('dark')}}catch(e){}`;

export const Route = createRootRoute({
	head: () => {
		const appHead = getAppHead();

		return {
			...appHead,
			links: [...appHead.links, { rel: 'stylesheet', href: indexCss }],
		};
	},
	shellComponent: RootDocument,
	component: RootComponent,
});

function RootDocument({ children }: { children: ReactNode }) {
	return (
		<html data-ev-id="ev_b28f8e0213" lang={HTML_LANG} dir={HTML_DIR} suppressHydrationWarning>
			<head data-ev-id="ev_90166fd755">
				<script data-ev-id="ev_f0def60a8b" dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
				<HeadContent />
			</head>
			<body data-ev-id="ev_94e8dd7939" className="font-sans antialiased">
				{children}
				<Scripts />
			</body>
		</html>
	);
}

function RootComponent() {
	return (
		<AppProviders>
			<Outlet />
		</AppProviders>
	);
}
