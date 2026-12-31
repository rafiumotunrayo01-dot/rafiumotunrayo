import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
	children: ReactNode;
	className?: string;
	delay?: number;
}

/** Fades and lifts its content in when it scrolls into view. */
export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
	const ref = useRef<HTMLDivElement>(null);
	const [shown, setShown] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry?.isIntersecting) {
					setShown(true);
					io.disconnect();
				}
			},
			{ threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	return (
		<div data-ev-id="ev_2665fdb5b4"
			ref={ref}
			style={{ transitionDelay: `${delay}ms` }}
			className={`transition-all duration-700 ease-out motion-reduce:translate-y-0! motion-reduce:opacity-100! motion-reduce:transition-none ${
				shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
			} ${className}`}
		>
			{children}
		</div>
	);
}
