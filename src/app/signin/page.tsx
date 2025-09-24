
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Logo from '@/components/logo';
import Link from 'next/link';

export default function SignInPage() {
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
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="m@example.com" required />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" type="password" required />
                            </div>
                            <Button type="submit" className="w-full">Sign In</Button>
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

    