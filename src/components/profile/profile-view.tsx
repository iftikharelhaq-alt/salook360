
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { ProfileForm } from "./profile-form";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Edit, MessageSquare, ThumbsUp, X, Camera } from "lucide-react";
import { mockFeed, mockUsers } from "@/lib/mock-data";
import { PostCard } from "../social/post-card";

const mockUser = mockUsers.find(u => u.id === 'u5')!;
const userPosts = mockFeed.filter(p => p.user.id === 'u1').slice(0, 2); // Using another user for demo posts

export function ProfileView({ header }: { header: React.ReactNode }) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="bg-background">
       {header}
        <div className="p-4 md:p-6 space-y-6">

        <Card className="overflow-hidden">
            <CardHeader className="p-0 relative">
                <div className="bg-accent/20 h-24" />
                {isEditing && (
                    <div className="absolute top-2 right-2">
                        <Button variant="outline" size="sm">
                            <Camera className="mr-2 h-4 w-4" />
                            Change cover
                        </Button>
                    </div>
                )}
            </CardHeader>
            <CardContent className="p-6 pt-0">
                <div className="flex items-end -mt-12">
                    <div className="relative group">
                        <Avatar className="h-24 w-24 border-4 border-background">
                            <AvatarImage src={mockUser.avatarUrl} />
                            <AvatarFallback>{mockUser.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {isEditing && (
                            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-100 transition-opacity cursor-pointer">
                                <Camera className="h-8 w-8 text-white" />
                            </div>
                        )}
                    </div>
                    <Button variant="outline" size="sm" className="ml-auto" onClick={() => setIsEditing(!isEditing)}>
                        {isEditing ? <><X className="mr-2 h-4 w-4" />Cancel</> : <><Edit className="mr-2 h-4 w-4" /> Edit Profile</>}
                    </Button>
                </div>

                {isEditing ? (
                    <div className="mt-6">
                        <ProfileForm user={mockUser} onSave={() => setIsEditing(false)} />
                    </div>
                ) : (
                  <>
                    <div className="mt-4">
                        <h2 className="text-2xl font-bold font-headline">{mockUser.name}</h2>
                        <p className="text-sm text-muted-foreground">@{mockUser.name.toLowerCase()}</p>
                        <p className="mt-2 text-foreground">{mockUser.bio || 'No bio provided.'}</p>
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-4 text-center">
                        <div className="rounded-lg border p-3">
                            <p className="text-2xl font-bold">12</p>
                            <p className="text-sm text-muted-foreground flex items-center justify-center gap-1"><MessageSquare className="h-4 w-4"/> Posts</p>
                        </div>
                        <div className="rounded-lg border p-3">
                            <p className="text-2xl font-bold">87</p>
                            <p className="text-sm text-muted-foreground flex items-center justify-center gap-1"><ThumbsUp className="h-4 w-4"/> Supports</p>
                        </div>
                    </div>
                    <div className="mt-6">
                        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                        <div className="space-y-4">
                            {userPosts.length > 0 ? (
                                userPosts.map(post => <PostCard key={post.id} post={post} />)
                            ) : (
                                <p className="text-muted-foreground text-center">No posts yet.</p>
                            )}
                        </div>
                    </div>
                  </>
                )}
            </CardContent>
        </Card>
        </div>
    </div>
  );
}
