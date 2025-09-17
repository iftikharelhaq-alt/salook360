
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Camera } from "lucide-react";
import { Card, CardContent } from "../ui/card";

const profileFormSchema = z.object({
  userName: z.string().min(2, {
    message: "User name must be at least 2 characters.",
  }).max(30, {
    message: "User name must not be longer than 30 characters.",
  }),
  bio: z.string().max(160, "Bio must not be longer than 160 characters.").optional(),
  focusPreference: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

// Default user if not logged in or new
const defaultUser = {
  userName: 'Salookians',
  bio: '',
  focusPreference: '',
  avatarUrl: ''
};

export function ProfileForm({ user = defaultUser, onSave }: { user?: Partial<ProfileFormValues & { avatarUrl: string }>, onSave?: () => void }) {
  const { toast } = useToast();
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      userName: user.userName || '',
      bio: user.bio || '',
      focusPreference: user.focusPreference || '',
    },
    mode: "onChange",
  });

  function onSubmit(data: ProfileFormValues) {
    toast({
      title: "Profile Updated",
      description: "Your changes have been saved successfully.",
    });
    console.log(data);
    if (onSave) {
      onSave();
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card className="overflow-visible text-center border-none shadow-none">
          <CardContent className="p-0">
             <div className="relative inline-block">
                <Avatar className="h-32 w-32 border-4 border-card-foreground/10 shadow-md">
                    <AvatarImage src={user.avatarUrl} alt={user.userName} />
                    <AvatarFallback>{user.userName?.charAt(0).toUpperCase() || 'S'}</AvatarFallback>
                </Avatar>
                <Button type="button" size="icon" className="absolute bottom-1 right-1 rounded-full h-10 w-10 bg-primary hover:bg-primary/90 border-2 border-background">
                    <Camera className="h-5 w-5" />
                    <span className="sr-only">Change profile picture</span>
                </Button>
            </div>
          </CardContent>
        </Card>

        <FormField
          control={form.control}
          name="userName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>User Name</FormLabel>
              <FormControl>
                <Input placeholder="Your public user name" {...field} />
              </FormControl>
              <FormDescription>
                This name will be displayed on your Social Hub profile.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell the community a little bit about yourself"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="focusPreference"
          render={({ field }) => (
            <FormItem>
              <FormLabel>My Focus</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Spiritual growth, productivity, wellness" {...field} />
              </FormControl>
               <FormDescription>
                This helps us tailor AI-generated tips for you.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">Update Profile</Button>
      </form>
    </Form>
  );
}
