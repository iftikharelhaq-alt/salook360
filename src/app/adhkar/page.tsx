
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from '@/hooks/use-translation';
import { ChevronLeft, RotateCcw, Landmark } from 'lucide-react';
import Link from 'next/link';

const TOTAL_COUNT_STORAGE_KEY = 'salook360_ayatKarimaTotal';

export default function AdhkarPage() {
  const { t } = useTranslation();
  const [count, setCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const targetCount = 100;

  useEffect(() => {
    const storedTotal = localStorage.getItem(TOTAL_COUNT_STORAGE_KEY);
    if (storedTotal) {
      setTotalCount(parseInt(storedTotal, 10));
    }
  }, []);

  const handleIncrement = () => {
    const newCount = count < targetCount ? count + 1 : targetCount;
    const newTotalCount = totalCount + 1;
    
    setCount(newCount);
    setTotalCount(newTotalCount);
    
    localStorage.setItem(TOTAL_COUNT_STORAGE_KEY, newTotalCount.toString());
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="bg-background flex-1 flex flex-col h-full">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex items-center gap-4">
        <Button asChild variant="ghost" size="icon">
            <Link href="/">
                <ChevronLeft className="h-6 w-6" />
            </Link>
        </Button>
        <h1 className="text-xl font-headline font-bold text-primary text-center flex-1">
            {t('adhkarAndSupplications')}
        </h1>
        <Button variant="ghost" size="icon" className="opacity-0 cursor-default">
             <ChevronLeft className="h-6 w-6" />
        </Button>
      </header>
      <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col items-center space-y-6">
        <Card className="w-full max-w-md shadow-lg">
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl text-primary">{t('ayatKarima')}</CardTitle>
                <CardDescription className="text-xl font-arabic py-2" lang="ar" dir="rtl">
                    لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center gap-6 p-6">
                <div className='text-center'>
                    <p className="text-md font-semibold text-muted-foreground">{t('recitations')}</p>
                    <p className="text-5xl font-bold text-primary">{count} <span className="text-3xl text-muted-foreground">/ {targetCount}</span></p>
                </div>

                <button
                    onClick={handleIncrement}
                    disabled={count >= targetCount}
                    className="w-40 h-40 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-5xl font-bold
                               transition-all duration-300 ease-in-out
                               shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95
                               disabled:bg-muted disabled:text-muted-foreground disabled:scale-100"
                >
                    {count}
                </button>

                <Button variant="ghost" onClick={handleReset} className="text-muted-foreground">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    {t('reset')}
                </Button>
            </CardContent>
        </Card>

        <Card className="w-full max-w-md shadow-lg bg-gradient-to-br from-accent/80 to-amber-600 border-none text-accent-foreground">
          <CardHeader className="text-center pb-2">
            <CardTitle className="font-headline text-xl flex items-center justify-center gap-2">
              <Landmark />
              {t('yourAkhiraStock')}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-amber-100">{t('totalRecitations')}</p>
            <p className="text-4xl font-bold">{totalCount.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
