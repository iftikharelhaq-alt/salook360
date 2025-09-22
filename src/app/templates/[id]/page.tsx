
import { TemplateDetailView } from '@/components/templates/template-detail-view';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/use-translation';

export default function TemplateDetailPage({ params: { id } }: { params: { id: string } }) {
  const { t } = useTranslation();
  return (
    <div className="bg-background flex-1 flex flex-col">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center">
            {t('templateDetails')}
        </h1>
      </header>
      <div className="flex-1 overflow-y-auto">
        <TemplateDetailView templateId={id} />
      </div>
    </div>
  );
}
