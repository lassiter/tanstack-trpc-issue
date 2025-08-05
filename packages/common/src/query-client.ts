// Requires @tanstack/react-query to be installed in the consuming package or hoisted in the monorepo.
import type { QueryClient } from "@tanstack/react-query";
import { QueryClient as QueryClientImpl } from "@tanstack/react-query";

// Type declaration for browser environment
declare const window: any;

let client: QueryClient | null = null;

/**
 * Returns a QueryClient instance. On the server, always returns a new instance. On the client, returns a singleton.
 */
export function getQueryClient(): QueryClient {
	if (typeof window === "undefined") {
		// SSR: always new instance
		return new QueryClientImpl();
	}
	// CSR: singleton
	if (!client) {
		client = new QueryClientImpl();
	}
	return client;
}

export { QueryClientProvider } from "@tanstack/react-query";
