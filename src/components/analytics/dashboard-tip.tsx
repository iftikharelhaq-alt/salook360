
"use client";

import { useState, useEffect, useTransition } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, RefreshCw } from "lucide-react";
import { getDashboardTip, type GenerateDashboardTipInput } from "@/lib/actions";
import { Skeleton } from '../ui/skeleton';
import { useTranslation } from '@/hooks/use-translation';

type DashboardTipProps = {
    analyticsData: Omit<GenerateDashboardTipInput, "language">
}

export function DashboardTip({ analyticsData }: DashboardTipProps) {
  const { language, t } = useTranslation();
  const [tip, setTip] = useState("");
  const [isPending, startTransition] = useTransition();
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);

  const fetchTip = () => {
    startTransition(async () => {
      const result = await getDashboardTip({...analyticsData, language});
      setTip(result.tip);
    });
  };

  useEffect(() => {
    startTransition(async () => {
      const result = await getDashboardTip({...analyticsData, language});
      setTip(result.tip);
      setIsLoadingInitial(false);
    });
  }, [analyticsData, language]);

  return (
    <Card className="bg-gradient-to-br from-primary to-green-800 text-primary-foreground border-none shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xl font-headline flex items-center gap-2">
          <Lightbulb className="text-accent" />
          {t('aiCoachInsight')}
        </CardTitle>
        <Button 
            variant="ghost" 
            size="icon" 
            onClick={fetchTip} 
            disabled={isPending}
            className="text-primary-foreground hover:bg-white/20 hover:text-white"
        >
          <RefreshCw className={`h-4 w-4 ${isPending ? 'animate-spin' : ''}`} />
        </Button>
      </CardHeader>
      <CardContent>
        {isLoadingInitial ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full bg-white/30" />
            <Skeleton className="h-4 w-3/4 bg-white/30" />
          </div>
        ) : (
          <p className="text-lg font-body">
            {tip || t('loadingInsight')}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
