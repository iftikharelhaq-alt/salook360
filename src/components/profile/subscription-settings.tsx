
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "@/hooks/use-translation";

export function SubscriptionSettings() {
  const { t } = useTranslation();
  const { toast } = useToast();

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get('email');
    
    // In a real app, you would call a server action to subscribe the user.
    console.log("Subscribing email:", email);
    
    toast({
      title: t('subscribed'),
      description: t('subscribedDesc'),
    });
    (event.target as HTMLFormElement).reset();
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold text-lg">{t('salook360Magazine')}</h3>
        <p className="text-sm text-muted-foreground">
          {t('salook360MagazineDesc')}
        </p>
      </div>
      <form onSubmit={handleSubscribe} className="flex w-full max-w-sm items-center space-x-2">
        <Input type="email" name="email" placeholder={t('email')} required />
        <Button type="submit">{t('subscribe')}</Button>
      </form>
    </div>
  );
}
