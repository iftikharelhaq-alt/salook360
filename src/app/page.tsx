"use client";

import React, { useState, useRef } from 'react';
import { Home as HomeIcon, Users, User, ShoppingBag, Menu, ClipboardList, LayoutGrid, LogOut, Settings, Languages, Gift, GraduationCap } from 'lucide-react';
import Link from 'next/link';
import { DashboardView } from '@/components/dashboard/dashboard-view';
import { SocialHubView } from '@/components/social/social-hub-view';
import { ProfileView } from '@/components/profile/profile-view';
import { StoreView } from '@/components/store/store-view';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

import Logo from '@/components/logo';
import { RoutinesView } from '@/components/routines/routines-view';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { SettingsView } from '@/components/profile/settings-view';
import { useTranslation } from '@/hooks/use-translation';
import { useRequireAuth } from "@/hooks/useRequireAuth";


type ActiveView = 'dashboard' | 'routines' | 'social' | 'profile' | 'store' | 'settings';


const mockUser = {
  id: 'u5',
  displayName: 'Salookians',
  email: 'seeker@example.com',
  avatarUrl: 'https://picsum.photos/seed/user-avatar/100/100'
};

export default function Home() {
  const { user, loading } = useRequireAuth();
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [isMenuOpen, setMenuOpen] = useState(false);
  const mainContainerRef = useRef<HTMLDivElement>(null);
  const { t, setLanguage, language } = useTranslation();

  if (loading) return (
    <div style={{ 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center", 
      height: "100vh" 
    }}>
      <p>Loading...</p>
    </div>
  );

  const renderHeader = () => {
    const defaultHeader = (
        <header className="p-4 md:p-6 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-10 border-b">
            <div>
                <h1 className="text-2xl font-bold text-foreground">{t('hello')},</h1>
                <p className="text-3xl font-headline text-primary">{mockUser.displayName}</p>
            </div>
            <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu className="h-6 w-6" />
                    </Button>
                </SheetTrigger>
                   <SheetContent side="left" className="p-0 flex flex-col">
                      <SheetHeader className="p-4 border-b">
                          <SheetTitle className="font-headline text-primary flex items-center justify-center gap-3">
                              <Logo />
                          </SheetTitle>
                      </SheetHeader>
                      <div className="p-4">
                          <div className="flex items-center gap-4 mb-4">
                              <Avatar className="h-16 w-16">
                                <AvatarImage src={mockUser.avatarUrl} />
                                <AvatarFallback>{mockUser.displayName.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div>
                                  <p className="font-semibold text-lg">{mockUser.displayName}</p>
                                  <p className="text-sm text-muted-foreground">{mockUser.email}</p>
                              </div>
                          </div>
                          <Separator />
                      </div>
                      <div className="flex flex-col flex-grow overflow-y-auto">
                        <nav className="grid gap-2 px-4">
                            <Button variant="ghost" className="justify-start gap-3 text-base h-12" onClick={() => {setActiveView('profile'); setMenuOpen(false);}}>
                                <User /> {t('profile')}
                            </Button>
                            <Button variant="ghost" className="justify-start gap-3 text-base h-12" onClick={() => {setActiveView('store'); setMenuOpen(false);}}>
                                <ShoppingBag /> {t('store')}
                            </Button>
                            <Button asChild variant="ghost" className="justify-start gap-3 text-base h-12">
                              <Link href="/slooki-academy" onClick={() => setMenuOpen(false)}>
                                <GraduationCap /> {t('academy')}
                              </Link>
                            </Button>
                             <Button asChild variant="ghost" className="justify-start gap-3 text-base h-12">
                              <Link href="/sadaqa-jariyah" onClick={() => setMenuOpen(false)}>
                                <Gift /> {t('sadaqaJariyah')}
                              </Link>
                            </Button>
                             <Button variant="ghost" className="justify-start gap-3 text-base h-12" onClick={() => {setActiveView('settings'); setMenuOpen(false);}}>
                                <Settings /> {t('accountSettings')}
                            </Button>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="justify-start gap-3 text-base h-12">
                                        <Languages /> {t('language')}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuRadioGroup value={language} onValueChange={(value) => setLanguage(value as 'en' | 'ar' | 'ur')}>
                                        <DropdownMenuRadioItem value="en">English</DropdownMenuRadioItem>
                                        <DropdownMenuRadioItem value="ar">العربية</DropdownMenuRadioItem>
                                        <DropdownMenuRadioItem value="ur">اردو</DropdownMenuRadioItem>
                                    </DropdownMenuRadioGroup>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </nav>
                      </div>
                      <div className="p-4 border-t mt-auto">
                          <Button asChild variant="ghost" className="justify-start gap-3 text-base h-12 w-full text-destructive hover:text-destructive">
                              <Link href="/welcome">
                                  <LogOut /> {t('logOut')}
                              </Link>
                          </Button>
                      </div>
                  </SheetContent>
            </Sheet>
        </header>
    );

    const centeredHeader = (title: string) => (
        <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex justify-between items-center">
             <div className="w-10"></div>
            <h1 className="text-xl font-headline font-bold text-primary text-center flex-1">
                {title}
            </h1>
             <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu className="h-6 w-6" />
                    </Button>
                </SheetTrigger>
                  <SheetContent side="left" className="p-0 flex flex-col">
                      <SheetHeader className="p-4 border-b">
                          <SheetTitle className="font-headline text-primary flex items-center justify-center gap-3">
                              <Logo />
                          </SheetTitle>
                      </SheetHeader>
                      <div className="p-4">
                          <div className="flex items-center gap-4 mb-4">
                              <Avatar className="h-16 w-16">
                                <AvatarImage src={mockUser.avatarUrl} />
                                <AvatarFallback>{mockUser.displayName.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div>
                                  <p className="font-semibold text-lg">{mockUser.displayName}</p>
                                  <p className="text-sm text-muted-foreground">{mockUser.email}</p>
                              </div>
                          </div>
                          <Separator />
                      </div>
                      <div className="flex flex-col flex-grow overflow-y-auto">
                        <nav className="grid gap-2 px-4">
                            <Button variant="ghost" className="justify-start gap-3 text-base h-12" onClick={() => {setActiveView('profile'); setMenuOpen(false);}}>
                                <User /> {t('profile')}
                            </Button>
                            <Button variant="ghost" className="justify-start gap-3 text-base h-12" onClick={() => {setActiveView('store'); setMenuOpen(false);}}>
                                <ShoppingBag /> {t('store')}
                            </Button>
                            <Button asChild variant="ghost" className="justify-start gap-3 text-base h-12">
                              <Link href="/slooki-academy" onClick={() => setMenuOpen(false)}>
                                <GraduationCap /> {t('academy')}
                              </Link>
                            </Button>
                             <Button asChild variant="ghost" className="justify-start gap-3 text-base h-12">
                              <Link href="/sadaqa-jariyah" onClick={() => setMenuOpen(false)}>
                                <Gift /> {t('sadaqaJariyah')}
                              </Link>
                            </Button>
                             <Button variant="ghost" className="justify-start gap-3 text-base h-12" onClick={() => {setActiveView('settings'); setMenuOpen(false);}}>
                                <Settings /> {t('accountSettings')}
                            </Button>
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="justify-start gap-3 text-base h-12">
                                        <Languages /> {t('language')}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuRadioGroup value={language} onValueChange={(value) => setLanguage(value as 'en' | 'ar' | 'ur')}>
                                        <DropdownMenuRadioItem value="en">English</DropdownMenuRadioItem>
                                        <DropdownMenuRadioItem value="ar">العربية</DropdownMenuRadioItem>
                                        <DropdownMenuRadioItem value="ur">اردو</DropdownMenuRadioItem>
                                    </DropdownMenuRadioGroup>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </nav>
                      </div>
                      <div className="p-4 border-t mt-auto">
                           <Button asChild variant="ghost" className="justify-start gap-3 text-base h-12 w-full text-destructive hover:text-destructive">
                              <Link href="/welcome">
                                  <LogOut /> {t('logOut')}
                             
                          </Link>
                          </Button>
                      </div>
                  </SheetContent>
            </Sheet>
        </header>
    );
    
    switch (activeView) {
        case 'dashboard':
            return defaultHeader;
        case 'routines':
            return centeredHeader(t('myRoutines'));
        case 'social':
             return centeredHeader(t('socialHub'));
        case 'profile':
            return centeredHeader(t('myProfile'));
        case 'store':
             return centeredHeader(t('store'));
        case 'settings':
            return centeredHeader(t('settings'));
        default:
             return null;
    }
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView header={renderHeader()} />;
      case 'routines':
        return <RoutinesView header={renderHeader()} />;
      case 'social':
        return <SocialHubView header={renderHeader()} />;
      case 'profile':
        return <ProfileView userId={mockUser.id} header={renderHeader()} />;
      case 'store':
        return <StoreView header={renderHeader()} />;
      case 'settings':
        return <SettingsView header={renderHeader()} />;
      default:
        return <DashboardView header={renderHeader()} />;
    }
  };

  const NavButton = ({ view, icon: Icon, labelKey, href }: { view?: ActiveView; icon: React.ElementType; labelKey: string, href?: string }) => {
    const content = (
        <>
            <Icon className="h-6 w-6" />
            <span>{t(labelKey)}</span>
        </>
    );

    const className = cn(
        "flex flex-col items-center justify-center gap-1 text-xs font-medium w-full h-full transition-colors",
        activeView === view ? "text-primary" : "text-muted-foreground hover:text-primary"
    );

    if (href) {
        return (
            <Link href={href} className={className}>
                {content}
            </Link>
        )
    }

    return (
        <button
            onClick={() => setActiveView(view!)}
            className={className}
            >
            {content}
        </button>
    );
  }

  return (
    <div ref={mainContainerRef} className="h-full flex flex-col relative">
      <main className="flex-1 overflow-y-auto flex flex-col">
        {renderView()}
      </main>

      <footer className="h-20 bg-card border-t shadow-inner">
        <div className="grid grid-cols-5 h-full items-center">
            <NavButton view="dashboard" icon={HomeIcon} labelKey="home" />
            <NavButton view="routines" icon={ClipboardList} labelKey="myRoutines" />
            
            <div className="flex justify-center items-center">
                <Button 
                    asChild
                    size="icon"
                    className="w-14 h-14 rounded-full bg-accent hover:bg-accent/90 shadow-lg -translate-y-4"
                >
                  <Link href="/ai-chat">
                    <Logo />
                    <span className="sr-only">SALOOK360 AI</span>
                  </Link>
                </Button>
            </div>
            
            <NavButton view="social" icon={Users} labelKey="socialHub" />
            <NavButton href="/analytics" icon={LayoutGrid} labelKey="dashboard" />
        </div>
      </footer>
    </div>
  );
}
