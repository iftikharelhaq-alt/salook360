
"use client";

import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "@/hooks/use-translation";

const locations = [
    { value: 'Asia/Karachi', label: 'Karachi (GMT+5)' },
    { value: 'Asia/Dubai', label: 'Dubai (GMT+4)' },
    { value: 'Asia/Riyadh', label: 'Riyadh (GMT+3)' },
    { value: 'Europe/London', label: 'London (GMT+1)' },
    { value: 'America/New_York', label: 'New York (GMT-4)' },
]

export function LocationSettings() {
  const { t } = useTranslation();
  return (
    <div className="space-y-2">
        <Label htmlFor="location-select">{t('location')}</Label>
        <Select defaultValue="Asia/Karachi">
            <SelectTrigger id="location-select">
                <SelectValue placeholder={t('selectLocation')} />
            </SelectTrigger>
            <SelectContent>
                {locations.map(location => (
                    <SelectItem key={location.value} value={location.value}>{location.label}</SelectItem>
                ))}
            </SelectContent>
        </Select>
        <p className="text-sm text-muted-foreground">
            {t('locationDesc')}
        </p>
    </div>
  );
}
