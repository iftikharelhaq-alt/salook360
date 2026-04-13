'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Logo from '@/components/logo';
import Link from 'next/link';
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";

/**
 * Global sign-out function that can be imported and used anywhere in the app.
 */
export const handleSignout = async () => {
  try {
    await signOut(auth);
    window.location.href = "/welcome";
  } catch (error: any) {
    console.error("Signout error:", error.message);
  }
};

export default function SignInPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            // Redirect to the home page where the dashboard view is rendered
            window.location.href = "/";
        } catch (error: any) {
            console.error("Signin error:", error.message);
            toast({
                variant: "destructive",
                title: "Sign in failed",
                description: error.message,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-background flex flex-col h-full justify-center items-center p-4">
             <div className="absolute top-8 left-4">
                <Button asChild variant="ghost">
                    <Link href="/welcome">
                        &larr; Back
                    </Link>
                </Button>
            </div>
            <div className="w-full max-w-md">
                <Card>
                    <CardHeader className="text-center">
                         <div className="mx-auto mb-4">
                            <Logo />
                        </div>
                        <CardTitle className="font-headline text-3xl">Welcome Back</CardTitle>
                        <CardDescription>Sign in to continue your journey.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSignIn} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input 
                                    id="email" 
                                    type="email" 
                                    placeholder="m@example.com" 
                                    required 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input 
                                    id="password" 
                                    type="password" 
                                    required 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                            <Button type="submit" className="w-full" disabled={isLoading}>
                                {isLoading ? "Signing In..." : "Sign In"}
                            </Button>
                             <div className="text-center text-sm">
                                Don't have an account? <Link href="/signup" className="underline">Sign up</Link>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
