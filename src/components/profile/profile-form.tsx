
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
import { useTranslation } from "@/hooks/use-translation";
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
  const { t } = useTranslation();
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
      title: t('profileUpdated'),
      description: t('profileUpdatedDesc'),
    });
    console.log(data);
    if (onSave) {
      onSave();
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="userName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('userName')}</FormLabel>
              <FormControl>
                <Input placeholder={t('userNamePlaceholder')} {...field} />
              </FormControl>
              <FormDescription>
                {t('userNameDesc')}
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
              <FormLabel>{t('bio')}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={t('bioPlaceholder')}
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
              <FormLabel>{t('myFocus')}</FormLabel>
              <FormControl>
                <Input placeholder={t('myFocusPlaceholder')} {...field} />
              </FormControl>
               <FormDescription>
                {t('myFocusDesc')}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">{t('updateProfile')}</Button>
      </form>
    </Form>
  );
}
