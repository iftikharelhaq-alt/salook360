
'use client';

import { ProfileView } from '@/components/profile/profile-view';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/use-translation';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function UserProfilePage({ params }: { params: { id: string } }) {
  const { t } = useTranslation();

  const header = (
    <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex justify-between items-center">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center flex-1">
            {t('userProfile')}
        </h1>
        <div className="w-10"></div>
    </header>
  );

  return (
    <div className="bg-background flex-1 flex flex-col">
      <div className="flex-1 overflow-y-auto">
        <ProfileView userId={params.id} header={header} />
      </div>
    </div>
  );
}
