import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
	const toggle = () => {
		const root = document.documentElement;
		const isDark = root.classList.toggle('dark');
		try {
			localStorage.setItem('theme', isDark ? 'dark' : 'light');
		} catch {
			// storage unavailable — theme still switches for this visit
		}
	};

	return (
		<button data-ev-id="ev_0d08d43a0f"
			type="button"
			onClick={toggle}
			aria-label="Toggle dark mode"
			className="inline-flex size-10 items-center justify-center rounded-xl border border-border text-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary"
		>
			<Moon className="theme-icon-light size-[18px]" />
			<Sun className="theme-icon-dark size-[18px]" />
		</button>
	);
}
