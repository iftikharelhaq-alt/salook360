
"use client";

import React, { useState, useRef } from 'react';
import { Home as HomeIcon, Users, User, ShoppingBag, Menu, ClipboardList, LayoutGrid, LogOut, Settings, Languages, Check } from 'lucide-react';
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
  SheetPortal,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import Logo from '@/components/logo';
import { RoutinesView } from '@/components/routines/routines-view';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { SettingsView } from '@/components/profile/settings-view';

type ActiveView = 'dashboard' | 'routines' | 'social' | 'profile' | 'store' | 'settings';
type Language = 'English' | 'العربية' | 'اردو';


const mockUser = {
  id: 'u5',
  displayName: 'Salookians',
  email: 'seeker@example.com',
  avatarUrl: 'https://picsum.photos/seed/user-avatar/100/100'
};

export default function Home() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('English');
  const mainContainerRef = useRef<HTMLDivElement>(null);


  const renderHeader = () => {
    const defaultHeader = (
        <header className="p-4 md:p-6 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-10 border-b">
            <div>
                <h1 className="text-2xl font-bold text-foreground">Hello,</h1>
                <p className="text-3xl font-headline text-primary">Salookians</p>
            </div>
            <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu className="h-6 w-6" />
                    </Button>
                </SheetTrigger>
                <SheetPortal container={mainContainerRef.current}>
                   <SheetContent side="left" className="p-0">
                      <SheetHeader className="p-4 border-b">
                          <SheetTitle className="font-headline text-primary flex items-center gap-3">
                              <Logo />
                              SALOOK360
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
                      <div className="flex flex-col justify-between h-[calc(100%-150px)]">
                        <nav className="grid gap-2 px-4">
                            <Button variant="ghost" className="justify-start gap-3 text-base h-12" onClick={() => {setActiveView('profile'); setMenuOpen(false);}}>
                                <User /> Profile
                            </Button>
                            <Button variant="ghost" className="justify-start gap-3 text-base h-12" onClick={() => {setActiveView('store'); setMenuOpen(false);}}>
                                <ShoppingBag /> Store
                            </Button>
                             <Button variant="ghost" className="justify-start gap-3 text-base h-12" onClick={() => {setActiveView('settings'); setMenuOpen(false);}}>
                                <Settings /> Account Settings
                            </Button>
                        </nav>
                        <div className="p-4 border-t">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="justify-start gap-3 text-base h-12 w-full">
                                        <Languages /> {language}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start">
                                    <DropdownMenuItem onClick={() => setLanguage('English')}>
                                        <span className="flex-1">English</span>
                                        {language === 'English' && <Check className="h-4 w-4" />}
                                    </DropdownMenuItem>
                                     <DropdownMenuItem onClick={() => setLanguage('العربية')}>
                                        <span className="flex-1">العربية</span>
                                        {language === 'العربية' && <Check className="h-4 w-4" />}
                                    </DropdownMenuItem>
                                     <DropdownMenuItem onClick={() => setLanguage('اردو')}>
                                        <span className="flex-1">اردو</span>
                                        {language === 'اردو' && <Check className="h-4 w-4" />}
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <Button variant="ghost" className="justify-start gap-3 text-base h-12 w-full text-destructive hover:text-destructive">
                                <LogOut /> Log Out
                            </Button>
                        </div>
                      </div>
                  </SheetContent>
                </SheetPortal>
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
                <SheetPortal container={mainContainerRef.current}>
                  <SheetContent side="left" className="p-0">
                      <SheetHeader className="p-4 border-b">
                          <SheetTitle className="font-headline text-primary flex items-center gap-3">
                              <Logo />
                              SALOOK360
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
                      <div className="flex flex-col justify-between h-[calc(100%-150px)]">
                        <nav className="grid gap-2 px-4">
                            <Button variant="ghost" className="justify-start gap-3 text-base h-12" onClick={() => {setActiveView('profile'); setMenuOpen(false);}}>
                                <User /> Profile
                            </Button>
                            <Button variant="ghost" className="justify-start gap-3 text-base h-12" onClick={() => {setActiveView('store'); setMenuOpen(false);}}>
                                <ShoppingBag /> Store
                            </Button>
                             <Button variant="ghost" className="justify-start gap-3 text-base h-12" onClick={() => {setActiveView('settings'); setMenuOpen(false);}}>
                                <Settings /> Account Settings
                            </Button>
                        </nav>
                        <div className="p-4 border-t">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="justify-start gap-3 text-base h-12 w-full">
                                        <Languages /> {language}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start">
                                    <DropdownMenuItem onClick={() => setLanguage('English')}>
                                        <span className="flex-1">English</span>
                                        {language === 'English' && <Check className="h-4 w-4" />}
                                    </DropdownMenuItem>
                                     <DropdownMenuItem onClick={() => setLanguage('العربية')}>
                                        <span className="flex-1">العربية</span>
                                        {language === 'العربية' && <Check className="h-4 w-4" />}
                                    </DropdownMenuItem>
                                     <DropdownMenuItem onClick={() => setLanguage('اردو')}>
                                        <span className="flex-1">اردو</span>
                                        {language === 'اردو' && <Check className="h-4 w-4" />}
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <Button variant="ghost" className="justify-start gap-3 text-base h-12 w-full text-destructive hover:text-destructive">
                                <LogOut /> Log Out
                            </Button>
                        </div>
                      </div>
                  </SheetContent>
                </SheetPortal>
            </Sheet>
        </header>
    );
    
    switch (activeView) {
        case 'dashboard':
            return defaultHeader;
        case 'routines':
            return centeredHeader("My Routines");
        case 'social':
             return centeredHeader("Social Hub");
        case 'profile':
            return centeredHeader("My Profile");
        case 'store':
             return centeredHeader("Store");
        case 'settings':
            return centeredHeader("Settings");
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

  const NavButton = ({ view, icon: Icon, label, href }: { view?: ActiveView; icon: React.ElementType; label: string, href?: string }) => {
    const content = (
        <>
            <Icon className="h-6 w-6" />
            <span>{label}</span>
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
            <NavButton view="dashboard" icon={HomeIcon} label="Home" />
            <NavButton view="routines" icon={ClipboardList} label="My Routines" />
            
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
            
            <NavButton view="social" icon={Users} label="Social Hub" />
            <NavButton href="/analytics" icon={LayoutGrid} label="Dashboard" />
        </div>
      </footer>
    </div>
  );
}
