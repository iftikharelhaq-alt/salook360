
"use client";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useTranslation } from "@/hooks/use-translation";

export function PrivacySettings() {
  const { t } = useTranslation();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between space-x-2">
        <div className="space-y-0.5">
          <Label htmlFor="private-profile" className="text-base">{t('privateProfile')}</Label>
          <p className="text-sm text-muted-foreground">
            {t('privateProfileDesc')}
          </p>
        </div>
        <Switch
          id="private-profile"
        />
      </div>
    </div>
  );
}
