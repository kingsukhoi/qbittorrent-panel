import type { UseQueryResult } from "@tanstack/react-query";

interface InitialLoadStatusProps {
	query: Pick<UseQueryResult, "error" | "isFetching" | "refetch">;
}

/**
 * Content-area placeholder during the initial load: a spinner while the route's
 * first data is in flight, or the error with a Retry button if it failed.
 * Spinner styles live in index.html so the pre-bundle spinner looks identical.
 */
export default function InitialLoadStatus({ query }: InitialLoadStatusProps) {
	const { error, isFetching, refetch } = query;

	return (
		<div className="flex-1 flex items-center justify-center p-4 text-[var(--qbt-text-secondary)]">
			{error && !isFetching ? (
				<div
					role="alert"
					className="flex flex-col items-center gap-3 text-center"
				>
					<p>Failed to load: {error.message}</p>
					<button
						type="button"
						onClick={() => refetch()}
						className="px-3 py-1 rounded bg-[var(--qbt-bg-tertiary)] text-[var(--qbt-text-primary)] hover:bg-[var(--qbt-border)]"
					>
						Retry
					</button>
				</div>
			) : (
				<progress aria-label="Loading" className="loading-spinner" />
			)}
		</div>
	);
}
