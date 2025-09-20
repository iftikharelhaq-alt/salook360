
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { NotificationSettings } from "./notification-settings";
import { useTranslation } from "@/hooks/use-translation";

export function SettingsView({ header }: { header: React.ReactNode }) {
  const { t } = useTranslation();
  return (
    <div className="bg-background">
       {header}
        <div className="p-4 md:p-6 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">{t('appSettings')}</CardTitle>
                    <CardDescription>{t('appSettingsDesc')}</CardDescription>
                </CardHeader>
            </Card>
            <Card>
                <CardHeader>
                <CardTitle className="font-headline">{t('notifications')}</CardTitle>
                </CardHeader>
                <CardContent>
                <NotificationSettings />
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
