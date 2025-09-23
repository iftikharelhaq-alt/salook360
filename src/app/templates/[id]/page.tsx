
'use client';

import { TemplateDetailView } from '@/components/templates/template-detail-view';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/use-translation';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function TemplateDetailPage({ params: { id } }: { params: { id: string } }) {
  const { t } = useTranslation();
  return (
    <div className="bg-background flex-1 flex flex-col h-full">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center flex-1">
            {t('templateDetails')}
        </h1>
        <Button variant="ghost" size="icon" className="opacity-0 cursor-default">
            <ChevronLeft className="h-6 w-6" />
        </Button>
      </header>
      <ScrollArea className="flex-1">
        <TemplateDetailView templateId={id} />
      </ScrollArea>
    </div>
  );
}
