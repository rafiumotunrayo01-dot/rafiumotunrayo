import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function BackToTop() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const onScroll = () => setVisible(window.scrollY > 600);
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<button data-ev-id="ev_9693ca634f"
			type="button"
			aria-label="Back to top"
			onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
			className={`fixed bottom-6 right-6 z-40 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lift transition-all duration-300 hover:-translate-y-0.5 ${
				visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
			}`}
		>
			<ArrowUp className="size-5" />
		</button>
	);
}
