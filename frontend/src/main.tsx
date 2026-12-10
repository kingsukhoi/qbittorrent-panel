import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";

import "./styles.css";
import { router } from "./routes";

// After a deploy, an open tab still references the old hashed chunks, which no
// longer exist. Reload once to pick up the new index.html; the timestamp guard
// stops a reload loop if the chunk is missing for some other reason.
const PRELOAD_RELOAD_KEY = "preload-error-reload-at";
const PRELOAD_RELOAD_WINDOW_MS = 10_000;

window.addEventListener("vite:preloadError", (event) => {
	try {
		const lastReload = Number(sessionStorage.getItem(PRELOAD_RELOAD_KEY)) || 0;
		if (Date.now() - lastReload < PRELOAD_RELOAD_WINDOW_MS) {
			return;
		}
		sessionStorage.setItem(PRELOAD_RELOAD_KEY, String(Date.now()));
	} catch {
		// Without storage there is no loop guard, so let the error surface.
		return;
	}
	event.preventDefault();
	window.location.reload();
});

const rootElement = document.getElementById("app");
// #app holds the static initial-load spinner from index.html; React replaces it on render.
if (rootElement) {
	const root = ReactDOM.createRoot(rootElement);
	root.render(
		<StrictMode>
			<RouterProvider router={router} />
		</StrictMode>,
	);
}
