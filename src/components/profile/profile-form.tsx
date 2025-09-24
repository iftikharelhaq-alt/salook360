
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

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
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { cn } from "@/lib/utils";
import { Calendar } from "../ui/calendar";

const profileFormSchema = z.object({
  fullName: z.string().min(2, {
    message: "Full name must be at least 2 characters.",
  }),
  userName: z.string().min(2, {
    message: "User name must be at least 2 characters.",
  }).max(30, {
    message: "User name must not be longer than 30 characters.",
  }),
  dob: z.date({
    required_error: "A date of birth is required.",
  }).optional(),
  bio: z.string().max(160, "Bio must not be longer than 160 characters.").optional(),
  focusPreference: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

// Default user if not logged in or new
const defaultUser = {
  fullName: 'Salook Ian',
  userName: 'Salookians',
  bio: '',
  focusPreference: '',
  avatarUrl: ''
};

export function ProfileForm({ user = defaultUser, onSave }: { user?: Partial<ProfileFormValues & { avatarUrl: string, dob: Date | undefined }>, onSave?: () => void }) {
  const { t } = useTranslation();
  const { toast } = useToast();
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      fullName: user.fullName || '',
      userName: user.userName || '',
      dob: user.dob,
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
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="Your full name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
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
          name="dob"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Date of birth</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-[240px] pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) =>
                      date > new Date() || date < new Date("1900-01-01")
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormDescription>
                Your date of birth is used to calculate your age.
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
