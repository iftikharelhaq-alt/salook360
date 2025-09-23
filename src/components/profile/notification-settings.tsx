
"use client";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useTranslation } from "@/hooks/use-translation";

export function NotificationSettings() {
  const { t } = useTranslation();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between space-x-2">
        <div className="space-y-0.5">
          <Label htmlFor="salah-reminders" className="text-base">{t('salahReminders')}</Label>
          <p className="text-sm text-muted-foreground">
            {t('salahRemindersDesc')}
          </p>
        </div>
        <Switch
          id="salah-reminders"
          defaultChecked
        />
      </div>
      <div className="flex items-center justify-between space-x-2">
        <div className="space-y-0.5">
          <Label htmlFor="routine-reminders" className="text-base">{t('routineReminders')}</Label>
          <p className="text-sm text-muted-foreground">
            {t('routineRemindersDesc')}
          </p>
        </div>
        <Switch
          id="routine-reminders"
          defaultChecked
        />
      </div>
       <div className="flex items-center justify-between space-x-2">
        <div className="space-y-0.5">
          <Label htmlFor="buddy-requests" className="text-base">{t('buddyRequestNotifications')}</Label>
          <p className="text-sm text-muted-foreground">
            {t('buddyRequestNotificationsDesc')}
          </p>
        </div>
        <Switch
          id="buddy-requests"
          defaultChecked
        />
      </div>
       <div className="flex items-center justify-between space-x-2">
        <div className="space-y-0.5">
          <Label htmlFor="shared-routine-updates" className="text-base">{t('sharedRoutineUpdates')}</Label>
          <p className="text-sm text-muted-foreground">
            {t('sharedRoutineUpdatesDesc')}
          </p>
        </div>
        <Switch
          id="shared-routine-updates"
        />
      </div>
    </div>
  );
}
