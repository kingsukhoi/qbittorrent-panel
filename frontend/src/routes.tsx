import { QueryClientProvider } from "@tanstack/react-query";
import {
	createRootRoute,
	createRoute,
	createRouter,
	HeadContent,
	Navigate,
	Outlet,
	redirect,
} from "@tanstack/react-router";
import AppLayout from "./AppLayout";
import { queryClient } from "./lib/queryClient";
import RssPage from "./pages/RssPage";
import ServerSettingsPage from "./pages/ServerSettingsPage";
import TorrentsPage from "./pages/TorrentsPage";

export interface TorrentsSearch {
	q?: string;
	category?: string;
	server?: string;
	tracker?: string;
	trackerStatus?: string;
	torrent?: string;
}

const optionalString = (value: unknown) =>
	typeof value === "string" && value !== "" ? value : undefined;

// Plain URLSearchParams in both directions. The router default JSON-parses
// values, which would turn e.g. ?q=123 into a number or a numeric hash into a
// lossy float.
function parseSearch(search: string): Record<string, unknown> {
	return Object.fromEntries(new URLSearchParams(search));
}

function stringifySearch(search: Record<string, unknown>): string {
	const params = new URLSearchParams();
	for (const [key, value] of Object.entries(search)) {
		if (value !== undefined && value !== null && value !== "") {
			params.set(key, String(value));
		}
	}
	const str = params.toString();
	return str ? `?${str}` : "";
}

// Page name first, so narrow tabs still tell the pages apart.
const pageTitle = (page: string) => () => ({
	meta: [{ title: `${page} | QBittorrent Panel` }],
});

const rootRoute = createRootRoute({
	component: () => (
		<QueryClientProvider client={queryClient}>
			<HeadContent />
			<Outlet />
		</QueryClientProvider>
	),
	notFoundComponent: () => <Navigate to="/torrents" replace />,
});

const layoutRoute = createRoute({
	getParentRoute: () => rootRoute,
	id: "_app",
	component: AppLayout,
});

const indexRoute = createRoute({
	getParentRoute: () => layoutRoute,
	path: "/",
	beforeLoad: () => {
		throw redirect({ to: "/torrents", replace: true });
	},
});

export const torrentsRoute = createRoute({
	getParentRoute: () => layoutRoute,
	path: "/torrents",
	validateSearch: (search: Record<string, unknown>): TorrentsSearch => ({
		q: optionalString(search.q),
		category: optionalString(search.category),
		server: optionalString(search.server),
		tracker: optionalString(search.tracker),
		trackerStatus: optionalString(search.trackerStatus),
		torrent: optionalString(search.torrent),
	}),
	head: pageTitle("Torrents"),
	component: TorrentsPage,
});

const rssRoute = createRoute({
	getParentRoute: () => layoutRoute,
	path: "/rss",
	head: pageTitle("RSS"),
	component: RssPage,
});

const serverSettingsRoute = createRoute({
	getParentRoute: () => layoutRoute,
	path: "/server-settings",
	head: pageTitle("Server settings"),
	component: ServerSettingsPage,
});

const routeTree = rootRoute.addChildren([
	layoutRoute.addChildren([
		indexRoute,
		torrentsRoute,
		rssRoute,
		serverSettingsRoute,
	]),
]);

export const router = createRouter({
	routeTree,
	context: {},
	parseSearch,
	stringifySearch,
	defaultPreload: "intent",
	scrollRestoration: true,
	defaultStructuralSharing: true,
	defaultPreloadStaleTime: 0,
});

declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}
