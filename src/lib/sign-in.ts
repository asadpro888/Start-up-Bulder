import { authClient } from "@/lib/auth-client"; //import the auth client

// Example usage of social sign in
/*
const handleSocialSignIn = async () => {
    try {
        await authClient.signIn.social({
            provider: "github",
            callbackURL: "/dashboard", 
            errorCallbackURL: "/error",
            newUserCallbackURL: "/welcome",
            disableRedirect: true,
        });
    } catch (error) {
        console.error("Social sign in error:", error);
    }
};
*/