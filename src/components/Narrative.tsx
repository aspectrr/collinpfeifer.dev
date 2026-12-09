import { createSignal, onSettled, Show, For } from "solid-js";

/**
 * The scroll narrative — ported from basalt/web routes/index.tsx.
 * Fixed stage; one message per 100vh screen; the bottom-left corner swaps
 * between them as you scroll. Edit copy here — nowhere else.
 */
const MESSAGES: { title: string; cta?: { label: string; href: string } }[] = [
	{ title: "Technology should play a role in the story of humanity, not become it." },
	{
		title:
			"I consult with ambitious companies. I inspire technology that grows revenue, completes work faster than before and with less people involved.",
		cta: { label: "Come work with us.", href: "https://basalt.ac" },
	},
	{ title: "Well-made things never go out of style." },
];

const LAST = MESSAGES.length; // index of the contact screen

// One stackable corner block per screen after the hero, plus the contact end screen.
// The last screen is always the end block; spare MESSAGES entries stay unreferenced.
const ITEMS = [
	...MESSAGES.slice(0, LAST - 1).map((m) => ({ kind: "msg" as const, ...m })),
	{ kind: "end" as const },
];

export default function Narrative() {
	const [index, setIndex] = createSignal(0);
	let layer: HTMLDivElement | undefined;

	onSettled(() => {
		if (typeof window === "undefined") return; // onSettled runs on the server too
		const onScroll = () => {
			const i = Math.max(0, Math.min(LAST, Math.round(window.scrollY / window.innerHeight)));
			setIndex(i);
		};
		const onMouse = (e: MouseEvent) => {
			const nx = (e.clientX / window.innerWidth - 0.5).toFixed(3);
			const ny = (e.clientY / window.innerHeight - 0.5).toFixed(3);
			layer?.style.setProperty("--mx", nx);
			layer?.style.setProperty("--my", ny);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("mousemove", onMouse, { passive: true });
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("mousemove", onMouse);
		};
	});

	const step = () =>
		window.scrollTo({
			top: (index() >= LAST ? 0 : index() + 1) * window.innerHeight,
			behavior: "smooth",
		});

	return (
		<div class="narrative">
			<div class={{ stage: true, "stage-quiet": index() > 0 }} aria-hidden={index() > 0 ? "true" : undefined}>
				<h1 class="hero">
					<span class="w w-made">
						<span class="wi">Made</span>
					</span>
					<span class="w w-for">
						<span class="wi">for</span>
					</span>
					<span class="w w-humans">
						<span class="wi">humans,</span>
					</span>
					<span class="w w-not">
						<span class="wi">not</span>
					</span>
					<span class="w w-machines">
						<span class="wi">machines.</span>
					</span>
				</h1>
			</div>

			<div aria-hidden="true">
				<For each={Array.from({ length: LAST + 1 })}>{() => <div class="snap-screen" />}</For>
			</div>

			<div class={{ paintings: true, on: index() === 2 }} ref={layer} aria-hidden="true">
				<img
					class="p1"
					src="/paintings/vesuvius-portici.jpg"
					alt=""
					decoding="async"
					fetchpriority="low"
				/>
				<img
					class="p2"
					src="/paintings/vesuvius-night.jpg"
					alt=""
					decoding="async"
					fetchpriority="low"
				/>
				<img
					class="p3"
					src="/paintings/sardanapalus.jpg"
					alt=""
					decoding="async"
					fetchpriority="low"
				/>
			</div>

			<div class="corner">
				<For each={ITEMS}>
					{(item, i) => (
						<div class={{ "corner-item": true, on: index() === i() + 1 }}>
							{item.kind === "end" ? (
								<div class="corner-end">
									<a class="end-mail" href="mailto:cpfeifer@basalt.ac">
										cpfeifer@basalt.ac
									</a>
									<a class="end-link" href="/blog">Writing</a>
								</div>
							) : (
								<p class="corner-msg">
									{item.title}{' '}
									<Show when={item.cta} keyed>
										{(cta) => (
											<a class="corner-cta" href={cta.href} target="_blank" rel="noopener">
												{cta.label}
											</a>
										)}
									</Show>
								</p>
							)}
						</div>
					)}
				</For>
			</div>

			<button
				class="step-btn"
				onClick={step}
				aria-label={index() >= LAST ? "Back to top" : "Scroll down"}
			>
				<svg
					viewBox="0 0 24 24"
					class={{ flip: index() >= LAST, bob: index() === 0 }}
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
				>
					<polyline points="6 9 12 15 18 9" />
				</svg>
			</button>
		</div>
	);
}
