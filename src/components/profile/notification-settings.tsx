"use client";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function NotificationSettings() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
        <div className="space-y-0.5">
          <Label htmlFor="salah-reminders" className="text-base">Salah Reminders</Label>
          <p className="text-sm text-muted-foreground">
            Receive notifications for daily prayer times.
          </p>
        </div>
        <Switch
          id="salah-reminders"
          defaultChecked
        />
      </div>
      <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
        <div className="space-y-0.5">
          <Label htmlFor="routine-reminders" className="text-base">Routine Reminders</Label>
          <p className="text-sm text-muted-foreground">
            Get nudges to complete your daily routines.
          </p>
        </div>
        <Switch
          id="routine-reminders"
          defaultChecked
        />
      </div>
    </div>
  );
}
