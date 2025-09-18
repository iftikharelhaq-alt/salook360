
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
                    <CardTitle className="font-headline">{t('settings_app_settings')}</CardTitle>
                    <CardDescription>{t('settings_app_settings_desc')}</CardDescription>
                </CardHeader>
            </Card>
            <Card>
                <CardHeader>
                <CardTitle className="font-headline">{t('settings_notifications')}</CardTitle>
                </CardHeader>
                <CardContent>
                <NotificationSettings />
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
