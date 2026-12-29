import { useBlocker } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import ConfirmDialog from "./ConfirmDialog";

/**
 * Asks before a navigation away from the Server settings page loses Drafts.
 * Links and back/forward open the panel's confirmation; a reload or closing the
 * tab shows the browser's own prompt. Without Drafts it does nothing.
 */
export default function LeaveWithDraftsGuard({ changes }: { changes: number }) {
	// The navigation waiting for an answer. Not useBlocker's own resolver: that
	// keeps the first navigation when another replaces it, e.g. back and then
	// forward again while the confirmation is open.
	const [waiting, setWaiting] = useState<{
		answer: (stay: boolean) => void;
	} | null>(null);

	useBlocker({
		disabled: changes === 0,
		shouldBlockFn: ({ current, next }) => {
			// Only leaving the page loses Drafts. A link to the page itself does
			// not, nor does a redirect after the user chose to leave.
			if (
				current.routeId !== "/_app/server-settings" ||
				next.routeId === current.routeId
			) {
				setWaiting(null);
				return false;
			}
			return new Promise<boolean>((resolve) => setWaiting({ answer: resolve }));
		},
	});

	const answer = (stay: boolean) => {
		waiting?.answer(stay);
		setWaiting(null);
	};

	// An Apply still running behind the confirmation can clear the last Draft.
	// Nothing would be lost any more, so the navigation goes ahead.
	useEffect(() => {
		if (waiting && changes === 0) {
			waiting.answer(false);
			setWaiting(null);
		}
	}, [waiting, changes]);

	return (
		<ConfirmDialog
			isOpen={waiting !== null}
			title="Leave without applying?"
			message={`${changes} change${changes === 1 ? "" : "s"} will be lost.`}
			cancelLabel="Stay"
			confirmLabel="Leave"
			onConfirm={() => answer(false)}
			onClose={() => answer(true)}
		/>
	);
}
