
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { NotificationSettings } from "./notification-settings";
import { useTranslation } from "@/hooks/use-translation";
import { PrivacySettings } from "./privacy-settings";
import { LocationSettings } from "./location-settings";
import { SubscriptionSettings } from "./subscription-settings";
import { User, Bell, Shield, Mail, UserX } from "lucide-react";
import { DeactivationDialog } from "./deactivation-dialog";

export function SettingsView({ header }: { header: React.ReactNode }) {
  const { t } = useTranslation();
  return (
    <div className="bg-background">
       {header}
        <div className="p-4 md:p-6 space-y-6">
            <Card>
                <CardHeader className="flex-row items-center gap-4">
                    <User className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline">{t('account')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <LocationSettings />
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex-row items-center gap-4">
                    <Shield className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline">{t('privacy')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <PrivacySettings />
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex-row items-center gap-4">
                    <Bell className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline">{t('notifications')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <NotificationSettings />
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex-row items-center gap-4">
                     <Mail className="h-6 w-6 text-primary" />
                    <CardTitle className="font-headline">{t('subscriptions')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <SubscriptionSettings />
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex-row items-center gap-4">
                    <UserX className="h-6 w-6 text-destructive" />
                    <CardTitle className="font-headline text-destructive">{t('accountDeactivation')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{t('accountDeactivationDesc')}</p>
                    <DeactivationDialog />
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
