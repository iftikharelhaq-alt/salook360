
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, BookOpenCheck, Library, Package } from 'lucide-react';
import Link from 'next/link';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useTranslation } from '@/hooks/use-translation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function SlookiAcademyPage() {
  const { t } = useTranslation();
  return (
    <div className="bg-background flex flex-col h-full">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center flex-1">
            {t('slook360Academy')}
        </h1>
         <Button variant="ghost" size="icon" className="opacity-0 cursor-default">
            <ChevronLeft className="h-6 w-6" />
        </Button>
      </header>
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6">
            <Tabs defaultValue="courses" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="courses">
                        <BookOpenCheck className="mr-2" /> {t('courses')}
                    </TabsTrigger>
                    <TabsTrigger value="library">
                        <Library className="mr-2" /> {t('library')}
                    </TabsTrigger>
                    <TabsTrigger value="resources">
                        <Package className="mr-2" /> {t('resources')}
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="courses">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('courses')}</CardTitle>
                            <CardDescription>{t('coursesDesc')}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{t('comingSoon')}</p>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="library">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('library')}</CardTitle>
                            <CardDescription>{t('libraryDesc')}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{t('comingSoon')}</p>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="resources">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('resources')}</CardTitle>
                            <CardDescription>{t('resourcesDesc')}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{t('comingSoon')}</p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
      </ScrollArea>
    </div>
  );
}

    