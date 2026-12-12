import { type ReactNode, useEffect, useRef } from "react";

interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	/** id of the dialog's heading (an `h1`), used as its accessible name. */
	labelledBy: string;
	/**
	 * `closerequest` (Esc / back gesture only) suits forms, so a stray click
	 * outside does not drop the user mid-task. `any` adds click-outside close.
	 */
	closedBy?: "any" | "closerequest" | "none";
	className?: string;
	children: ReactNode;
}

/**
 * Native `<dialog>` opened with `showModal()`. The browser provides the
 * top layer, inert page, focus containment, Esc handling and focus return,
 * so none of that is reimplemented here.
 *
 * Content stays mounted while closed, so React's `autoFocus` (which focuses on
 * mount) cannot pick the initial focus. Mark that control with
 * `data-autofocus` instead.
 */
export default function Modal({
	isOpen,
	onClose,
	labelledBy,
	closedBy = "closerequest",
	className = "",
	children,
}: ModalProps) {
	const ref = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;
		if (isOpen && !dialog.open) {
			dialog.showModal();
			dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus();
		} else if (!isOpen && dialog.open) {
			dialog.close();
		}
	}, [isOpen]);

	return (
		<dialog
			ref={ref}
			aria-labelledby={labelledBy}
			closedby={closedBy}
			onClose={onClose}
			className={`m-auto w-[calc(100%-2rem)] bg-[var(--qbt-bg-secondary)] text-[var(--qbt-text-primary)] border border-[var(--qbt-border)] rounded-lg shadow-xl ${className}`}
		>
			{children}
		</dialog>
	);
}
