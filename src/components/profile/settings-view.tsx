
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { NotificationSettings } from "./notification-settings";

export function SettingsView({ header }: { header: React.ReactNode }) {
  return (
    <div className="bg-background">
       {header}
        <div className="p-4 md:p-6 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">App Settings</CardTitle>
                    <CardDescription>Manage your application preferences.</CardDescription>
                </CardHeader>
            </Card>
            <Card>
                <CardHeader>
                <CardTitle className="font-headline">Notifications</CardTitle>
                </CardHeader>
                <CardContent>
                <NotificationSettings />
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
