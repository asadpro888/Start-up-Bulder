"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { signIn } from "@/lib/auth-client";
import Link from "next/link";

export default function SignIn() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [rememberMe, setRememberMe] = useState(false);
	const [error, setError] = useState("");

	const handleSignIn = async () => {
		try {
			setError("");
			setLoading(true);
			
			await signIn.email({
				email,
				password,
				rememberMe,
				fetchOptions: {
					onError: (context: { error?: Error }) => {
						console.error("❌ Sign in error:", context.error);
						setError(context.error?.message || "Sign in failed. Please try again.");
						setLoading(false);
					},
					onSuccess: () => {
						console.log("✅ Sign in successful, redirecting...");
						setError("");
						setLoading(false);
					},
				},
			});
		} catch (err) {
			console.error("❌ Sign in exception:", err);
			setError((err as Error)?.message || "An unexpected error occurred");
			setLoading(false);
		}
	};

	return (
		<Card className="max-w-md">
			<CardHeader>
				<CardTitle className="text-lg md:text-xl">Sign In</CardTitle>
				<CardDescription className="text-xs md:text-sm">
					Enter your email below to login to your account
				</CardDescription>
			</CardHeader>
			<CardContent>
				<div className="grid gap-4">
					{error && (
						<div className="p-3 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100 rounded-md text-sm">
							{error}
						</div>
					)}
					
					<div className="grid gap-2">
						<Label htmlFor="email">Email</Label>
						<Input
							id="email"
							type="email"
							placeholder="m@example.com"
							required
							onChange={(e) => {
								setEmail(e.target.value);
							}}
							value={email}
						/>
					</div>

					<div className="grid gap-2">
						<div className="flex items-center">
							<Label htmlFor="password">Password</Label>
							<Link
								href="#"
								className="ml-auto inline-block text-sm underline"
							>
								Forgot your password?
							</Link>
						</div>

						<Input
							id="password"
							type="password"
							placeholder="password"
							autoComplete="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
						/>
					</div>
					<div className="flex items-center gap-2">
						<Checkbox
							id="remember"
							checked={rememberMe}
							onCheckedChange={(checked) => {
								setRememberMe(checked as boolean);
							}}
						/>
						<Label htmlFor="remember">Remember me</Label>
					</div>
					<Button
						type="submit"
						className="w-full"
						disabled={loading || !email || !password}
						onClick={handleSignIn}
					>
						{loading ? (
							<Loader2 size={16} className="animate-spin" />
						) : (
							<p>Login</p>
						)}
					</Button>
					{/* Social login removed - use mock auth */}
				</div>
			</CardContent>
			<CardFooter className="flex justify-center">
				<span className="text-sm">
					Don&rsquo;t have an account?{" "}
					<Link href="/better-auth?tab=signup" className="underline hover:text-blue-600">
						Sign up
					</Link>
				</span>
			</CardFooter>
		</Card>
	);
}