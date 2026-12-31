import { CheckCircle2, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';

import { SITE } from '@/config/site';

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: '', email: '', subject: '', message: '' };

function validate(values: Fields): Errors {
	const errors: Errors = {};
	if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
	if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.';
	if (values.message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.';
	return errors;
}

export function ContactForm() {
	const [values, setValues] = useState<Fields>(EMPTY);
	const [errors, setErrors] = useState<Errors>({});
	const [sent, setSent] = useState(false);

	const update = (key: keyof Fields, value: string) => {
		setValues((v) => ({ ...v, [key]: value }));
		if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
	};

	const onSubmit = (e: FormEvent) => {
		e.preventDefault();
		const found = validate(values);
		setErrors(found);
		if (Object.keys(found).length > 0) return;

		// Opens the visitor's email app with the message pre-filled and addressed to Rafiu.
		const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
		window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
		setSent(true);
		setValues(EMPTY);
	};

	const field =
		'w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-secondary/40';

	return (
		<form data-ev-id="ev_79894a3e0c" noValidate onSubmit={onSubmit} className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
			<div data-ev-id="ev_04df0e706d" className="grid gap-5 sm:grid-cols-2">
				<Field label="Name" error={errors.name} id="name">
					<input data-ev-id="ev_97afb7cca7"
						id="name"
						value={values.name}
						onChange={(e) => update('name', e.target.value)}
						className={`${field} ${errors.name ? 'border-destructive' : 'border-border'}`}
						placeholder="Your full name"
						autoComplete="name"
						aria-invalid={!!errors.name}
					/>
				</Field>
				<Field label="Email" error={errors.email} id="email">
					<input data-ev-id="ev_2d012b0b38"
						id="email"
						type="email"
						value={values.email}
						onChange={(e) => update('email', e.target.value)}
						className={`${field} ${errors.email ? 'border-destructive' : 'border-border'}`}
						placeholder="you@example.com"
						autoComplete="email"
						aria-invalid={!!errors.email}
					/>
				</Field>
			</div>
			<Field label="Subject" error={errors.subject} id="subject">
				<input data-ev-id="ev_8900e6d6cd"
					id="subject"
					value={values.subject}
					onChange={(e) => update('subject', e.target.value)}
					className={`${field} ${errors.subject ? 'border-destructive' : 'border-border'}`}
					placeholder="Job opportunity, project, collaboration…"
					aria-invalid={!!errors.subject}
				/>
			</Field>
			<Field label="Message" error={errors.message} id="message">
				<textarea data-ev-id="ev_fcbe0c9a6a"
					id="message"
					rows={6}
					value={values.message}
					onChange={(e) => update('message', e.target.value)}
					className={`${field} resize-y ${errors.message ? 'border-destructive' : 'border-border'}`}
					placeholder="Tell me a little about your project or opportunity…"
					aria-invalid={!!errors.message}
				/>
			</Field>
			<button data-ev-id="ev_edde555309"
				type="submit"
				className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
			>
				Send Message
				<Send className="size-4 transition-transform group-hover:translate-x-0.5" />
			</button>
			{sent && (
				<p data-ev-id="ev_273a931598" role="status" className="flex items-start gap-2 rounded-xl border border-mint bg-mint/25 p-3 text-sm text-foreground">
					<CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
					Thanks! Your email app should open with your message ready to send. If it doesn’t, email me directly at {SITE.email}.
				</p>
			)}
		</form>
	);
}

function Field({ label, error, id, children }: { label: string; error?: string; id: string; children: React.ReactNode }) {
	return (
		<div data-ev-id="ev_405d2d9957" className="flex flex-col gap-2">
			<label data-ev-id="ev_f01ad83fcb" htmlFor={id} className="text-sm font-medium">
				{label}
			</label>
			{children}
			{error && <p data-ev-id="ev_eefd2ae507" className="text-xs font-medium text-destructive">{error}</p>}
		</div>
	);
}
