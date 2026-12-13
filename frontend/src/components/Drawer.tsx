import { type ReactNode, useEffect, useRef } from "react";

type Side = "left" | "bottom";

interface DrawerProps {
	isOpen: boolean;
	onClose: () => void;
	side: Side;
	/** Accessible name of the drawer. */
	label: string;
	/** Classes for the visible sheet (layout, colours). */
	sheetClassName?: string;
	children: ReactNode;
}

function scrollToOpen(scroller: HTMLElement, side: Side) {
	// `behavior: "auto"` defers to CSS `scroll-behavior`, which is smooth
	// unless the user prefers reduced motion.
	if (side === "left") scroller.scrollTo({ left: 0, behavior: "auto" });
	else scroller.scrollTo({ top: scroller.scrollHeight, behavior: "auto" });
}

function scrollToClosed(
	scroller: HTMLElement,
	side: Side,
	behavior: ScrollBehavior = "auto",
) {
	if (side === "left")
		scroller.scrollTo({ left: scroller.scrollWidth, behavior });
	else scroller.scrollTo({ top: 0, behavior });
}

function isAtClosedStop(scroller: HTMLElement, side: Side) {
	if (side === "left")
		return (
			scroller.scrollLeft >= scroller.scrollWidth - scroller.clientWidth - 1
		);
	return scroller.scrollTop <= 0;
}

/**
 * Swipeable drawer / bottom sheet on a native modal `<dialog>`.
 *
 * The sheet sits in a scroll-snap container with an "open" and a "closed"
 * stop, so the browser drives the swipe (momentum, interruption). An
 * IntersectionObserver closes the dialog once the sheet has fully left the
 * viewport, whichever way it got there: swipe, close button, Esc, or a tap on
 * the dimmed area. Styles live in `styles.css` (`.drawer*`).
 *
 * Mark the control that should get focus on open with `data-autofocus`.
 */
export default function Drawer({
	isOpen,
	onClose,
	side,
	label,
	sheetClassName = "",
	children,
}: DrawerProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const scrollerRef = useRef<HTMLDivElement>(null);
	const sheetRef = useRef<HTMLDivElement>(null);
	// Set once the sheet has been on screen since the last showModal(). Until
	// then a "not visible" reading means "still sliding in", not "closed".
	const shownRef = useRef(false);

	const requestClose = () => {
		const dialog = dialogRef.current;
		const scroller = scrollerRef.current;
		if (!dialog?.open || !scroller) return;
		// Nothing to animate out if the sheet never made it on screen.
		if (!shownRef.current) dialog.close();
		else scrollToClosed(scroller, side);
	};

	useEffect(() => {
		const dialog = dialogRef.current;
		const sheet = sheetRef.current;
		if (!dialog || !sheet) return;
		const axis = side === "left" ? window.innerWidth : window.innerHeight;
		const visibleThreshold = 1 / axis;
		const observer = new IntersectionObserver(
			(entries) => {
				// Only the latest entry describes the current position.
				const entry = entries.at(-1);
				if (!entry || !dialog.open) return;
				if (entry.intersectionRatio >= visibleThreshold)
					shownRef.current = true;
				else if (shownRef.current) dialog.close();
			},
			{ root: dialog, threshold: [visibleThreshold, 1] },
		);
		observer.observe(sheet);

		// Tap on the dimmed area (inside the full-viewport dialog, outside the
		// sheet) slides the drawer out. Not closedby="any": taps land on the
		// dialog, not its ::backdrop, and it would skip the slide-out. Esc is
		// the keyboard equivalent (see onCancel).
		//
		// The press must also start on the dimmed area. The tap that opened the
		// drawer can be followed by a compatibility click (touch devices, or
		// Firefox's touch simulation) that lands on the freshly opened dialog;
		// it has no pointerdown of its own here, so it is ignored.
		let pressedOutside = false;
		const onPointerDown = (e: PointerEvent) => {
			pressedOutside = !sheet.contains(e.target as Node);
		};
		const onClick = (e: MouseEvent) => {
			const outside = pressedOutside && !sheet.contains(e.target as Node);
			pressedOutside = false;
			const scroller = scrollerRef.current;
			if (!outside || !scroller) return;
			if (!shownRef.current) dialog.close();
			else scrollToClosed(scroller, side);
		};
		dialog.addEventListener("pointerdown", onPointerDown);
		dialog.addEventListener("click", onClick);

		return () => {
			observer.disconnect();
			dialog.removeEventListener("pointerdown", onPointerDown);
			dialog.removeEventListener("click", onClick);
		};
	}, [side]);

	useEffect(() => {
		const dialog = dialogRef.current;
		const scroller = scrollerRef.current;
		if (!dialog || !scroller) return;

		if (isOpen && !dialog.open) {
			shownRef.current = false;
			dialog.showModal();
			dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus({
				preventScroll: true,
			});
			// The sheet must start at the closed stop for the slide-in to play.
			// It may not be there: without `scroll-initial-target` the left
			// drawer starts open, and Firefox scrolls the focused control into
			// view during showModal(), which puts either sheet on screen. Jump
			// to the closed stop first. This runs before the next frame, so the
			// IntersectionObserver never sees the sheet on screen and off again.
			if (!isAtClosedStop(scroller, side)) {
				scrollToClosed(scroller, side, "instant");
				// Two frames: one is not enough for the jump to commit before the
				// smooth scroll below replaces it.
				let frame = requestAnimationFrame(() => {
					frame = requestAnimationFrame(() => scrollToOpen(scroller, side));
				});
				return () => cancelAnimationFrame(frame);
			}
			scrollToOpen(scroller, side);
		} else if (!isOpen && dialog.open) {
			if (!shownRef.current) dialog.close();
			else scrollToClosed(scroller, side);
		}
	}, [isOpen, side]);

	return (
		<dialog
			ref={dialogRef}
			aria-label={label}
			className={`drawer drawer--${side}`}
			onClose={onClose}
			onCancel={(e) => {
				// Esc / back gesture: slide out instead of vanishing. Browsers may
				// make repeated cancels non-cancelable; then it closes instantly.
				if (!e.cancelable) return;
				e.preventDefault();
				requestClose();
			}}
		>
			<div ref={scrollerRef} className="drawer-scroller">
				<div ref={sheetRef} className={`drawer-sheet ${sheetClassName}`}>
					{children}
				</div>
			</div>
		</dialog>
	);
}
