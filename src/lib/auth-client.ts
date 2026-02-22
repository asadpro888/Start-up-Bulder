"use client";

// Mock auth client that uses localStorage for development
interface User {
	id: string;
	email: string;
	name?: string;
	image?: string;
}

interface Session {
	user: User;
	token: string;
}

interface FetchOptions {
	onRequest?: () => void;
	onError?: (error: { error: Error }) => void;
	onResponse?: () => void;
	onSuccess?: () => void;
}

const STORAGE_KEY = "auth_session";

// In-memory user database for development
const mockUsers: Map<string, { email: string; password: string; name: string; image?: string }> = new Map([
	["demo@example.com", { email: "demo@example.com", password: "demo123", name: "Demo User" }],
]);

export const authClient = {
	signIn: {
		email: async ({ email, password, fetchOptions }: { email: string; password: string; rememberMe?: boolean; fetchOptions?: FetchOptions }) => {
			try {
				console.log("🔐 Attempting sign in for:", email);
				fetchOptions?.onRequest?.();
				
				// Simulate network delay
				await new Promise(resolve => setTimeout(resolve, 800));

				const user = mockUsers.get(email);
				
				if (!user || user.password !== password) {
					const error = new Error("Invalid email or password");
					console.error("❌ Sign in failed:", error.message);
					fetchOptions?.onError?.({ error });
					return;
				}

				console.log("✅ Sign in successful for:", email);
				const session: Session = {
					user: {
						id: Math.random().toString(36).substr(2, 9),
						email: user.email,
						name: user.name,
						image: user.image,
					},
					token: Math.random().toString(36).substr(2, 16),
				};

				localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
				fetchOptions?.onResponse?.();
				fetchOptions?.onSuccess?.();
				
				// Navigate after a brief delay
				setTimeout(() => {
					console.log("🔄 Redirecting to dashboard...");
					window.location.href = "/dashboard";
				}, 300);
			} catch (err) {
				const error = err instanceof Error ? err : new Error(String(err));
				fetchOptions?.onError?.({ error });
			}
		},
		social: async (options: { provider: string; callbackURL?: string; errorCallbackURL?: string; newUserCallbackURL?: string; disableRedirect?: boolean }) => {
			console.log("🔐 Attempting social sign in with provider:", options.provider);
			// Mock social auth - just redirect to dashboard
			const redirectUrl = options.callbackURL || "/dashboard";
			if (!options.disableRedirect) {
				window.location.href = redirectUrl;
			}
		},
	},

	signUp: {
		email: async ({ email, password, name, image, fetchOptions }: { email: string; password: string; name: string; image?: string; fetchOptions?: FetchOptions }) => {
			try {
				console.log("📝 Attempting sign up for:", email);
				fetchOptions?.onRequest?.();
				
				// Simulate network delay
				await new Promise(resolve => setTimeout(resolve, 800));

				if (mockUsers.has(email)) {
					const error = new Error("Email already in use");
					console.error("❌ Sign up failed:", error.message);
					fetchOptions?.onError?.({ error });
					return;
				}

				mockUsers.set(email, {
					email,
					password,
					name: name || "User",
					image,
				});

				console.log("✅ Sign up successful for:", email);
				const session: Session = {
					user: {
						id: Math.random().toString(36).substr(2, 9),
						email,
						name: name || "User",
						image,
					},
					token: Math.random().toString(36).substr(2, 16),
				};

				localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
				fetchOptions?.onResponse?.();
				fetchOptions?.onSuccess?.();
				
				// Navigate after a brief delay
				setTimeout(() => {
					console.log("🔄 Redirecting to dashboard...");
					window.location.href = "/dashboard";
				}, 300);
			} catch (err) {
				const error = err instanceof Error ? err : new Error(String(err));
				fetchOptions?.onError?.({ error });
			}
		},
	},

	signOut: async () => {
		localStorage.removeItem(STORAGE_KEY);
		window.location.href = "/better-auth";
	},

	useSession: () => {
		const [session, setSession] = React.useState<Session | null>(null);
		const [loading, setLoading] = React.useState(true);

		React.useEffect(() => {
			const stored = localStorage.getItem(STORAGE_KEY);
			if (stored) {
				try {
					setSession(JSON.parse(stored));
				} catch {
					setSession(null);
				}
			}
			setLoading(false);
		}, []);

		return { data: session, isPending: loading };
	},
};

// For compatibility with the old API
export const signIn = authClient.signIn;
export const signUp = authClient.signUp;
export const signOut = authClient.signOut;
export const useSession = authClient.useSession;

import React from "react";
