import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "@/app/db/schema";

import postgres from "postgres";

// Create connection with better error handling
let db: ReturnType<typeof drizzle> | undefined;
try {
	const queryClient = postgres(process.env.DATABASE_URL!);
	db = drizzle(queryClient, { schema });
} catch {
	console.warn("Database connection failed, using in-memory storage for development");
}

export const auth = betterAuth({
	database: db ? drizzleAdapter(db, {
		provider: "pg",
		schema,
	}) : undefined,
	emailAndPassword: {
		enabled: true,
		autoSignIn: true,
		sendResetPassword: async (data) => {
			console.log('Reset password requested for:', data.user.email);
		}
	},
	socialProviders: {
		google: {
			clientId: process.env.GOOGLE_CLIENT_ID || "",
			clientSecret: process.env.GOOGLE_CLIENT_SECRET || ""
		},
		github: {
			clientId: process.env.GITHUB_CLIENT_ID || "",
			clientSecret: process.env.GITHUB_CLIENT_SECRET || ""
		},
		apple: {
			clientId: process.env.APPLE_CLIENT_ID || "",
			clientSecret: process.env.APPLE_CLIENT_SECRET || ""
		}
	},
	baseURL: process.env.BETTER_AUTH_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
	secret: process.env.BETTER_AUTH_SECRET!,
});

