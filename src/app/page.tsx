
"use client";

import React, { useState, useRef } from 'react';
import { LayoutDashboard, Users, User, ShoppingBag, Menu } from 'lucide-react';

import { DashboardView } from '@/components/dashboard/dashboard-view';
import { SocialHubView } from '@/components/social/social-hub-view';
import { ProfileView } from '@/components/profile/profile-view';
import { StoreView } from '@/components/store/store-view';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetPortal,
} from "@/components/ui/sheet";
import { RoutineForm } from '@/components/dashboard/routine-form';
import Logo from '@/components/logo';

type ActiveView = 'dashboard' | 'social' | 'profile' | 'store';

export default function Home() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [isCreateOpen, setCreateOpen] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const mainContainerRef = useRef<HTMLDivElement>(null);


  const renderHeader = () => {
    switch (activeView) {
        case 'dashboard':
            return (
                <header className="p-4 md:p-6 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-10 border-b">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Hello,</h1>
                        <p className="text-3xl font-headline text-primary">Sincere Seeker</p>
                    </div>
                    <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="h-6 w-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetPortal container={mainContainerRef.current}>
                          <SheetContent side="left">
                              <SheetHeader>
                                  <SheetTitle className="font-headline">Menu</SheetTitle>
                              </SheetHeader>
                              <div className="grid gap-4 py-4">
                                  <Button variant="ghost" className="justify-start gap-3" onClick={() => {setActiveView('profile'); setMenuOpen(false);}}>
                                      <User /> Profile
                                  </Button>
                                  <Button variant="ghost" className="justify-start gap-3" onClick={() => {setActiveView('store'); setMenuOpen(false);}}>
                                      <ShoppingBag /> Store
                                  </Button>
                              </div>
                          </SheetContent>
                        </SheetPortal>
                    </Sheet>
                </header>
            );
        case 'social':
             return (
                <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b flex justify-between items-center">
                    <h1 className="text-2xl font-headline font-bold text-primary text-center flex-1">
                        Social Hub
                    </h1>
                     <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="h-6 w-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetPortal container={mainContainerRef.current}>
                          <SheetContent side="left">
                              <SheetHeader>
                                  <SheetTitle className="font-headline">Menu</SheetTitle>
                              </SheetHeader>
                              <div className="grid gap-4 py-4">
                                  <Button variant="ghost" className="justify-start gap-3" onClick={() => {setActiveView('profile'); setMenuOpen(false);}}>
                                      <User /> Profile
                                  </Button>
                                  <Button variant="ghost" className="justify-start gap-3" onClick={() => {setActiveView('store'); setMenuOpen(false);}}>
                                      <ShoppingBag /> Store
                                  </Button>
                              </div>
                          </SheetContent>
                        </SheetPortal>
                    </Sheet>
                </header>
            );
        case 'profile':
            return (
                 <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b">
                    <h1 className="text-2xl font-headline font-bold text-primary text-center">
                        My Profile
                    </h1>
                </header>
            );
        case 'store':
             return (
                <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b">
                    <h1 className="text-2xl font-headline font-bold text-primary text-center">
                        Store
                    </h1>
                </header>
            );
        default:
             return null;
    }
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView header={renderHeader()} />;
      case 'social':
        return <SocialHubView header={renderHeader()} />;
      case 'profile':
        return <ProfileView header={renderHeader()} />;
      case 'store':
        return <StoreView header={renderHeader()} />;
      default:
        return <DashboardView header={renderHeader()} />;
    }
  };

  const NavButton = ({ view, icon: Icon, label }: { view: ActiveView; icon: React.ElementType; label: string }) => (
    <button
      onClick={() => setActiveView(view)}
      className={cn(
        "flex flex-col items-center justify-center gap-1 text-xs font-medium w-full h-full transition-colors",
        activeView === view ? "text-primary" : "text-muted-foreground hover:text-primary"
      )}
    >
      <Icon className="h-6 w-6" />
      <span>{label}</span>
    </button>
  );

  return (
    <div ref={mainContainerRef} className="h-full flex flex-col relative">
      <main className="flex-1 overflow-y-auto flex flex-col">
        {renderView()}
      </main>

      <footer className="h-20 bg-card border-t shadow-inner">
        <div className="grid grid-cols-3 h-full items-center">
            <NavButton view="dashboard" icon={LayoutDashboard} label="Dashboard" />
            
            <div className="flex justify-center items-center h-full">
                <Button 
                    size="icon"
                    className="w-16 h-16 rounded-full bg-accent hover:bg-accent/90 shadow-lg -translate-y-6"
                    onClick={() => setCreateOpen(true)}
                >
                    <Logo />
                    <span className="sr-only">Create Routine</span>
                </Button>
            </div>
            
            <NavButton view="social" icon={Users} label="Social Hub" />
        </div>
      </footer>

      <Dialog open={isCreateOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>SALOOK AI</DialogTitle>
            <DialogDescription>
              Describe your goal and let our AI create a personalized routine for you. This is the first of many AI features to come.
            </DialogDescription>
          </DialogHeader>
          <RoutineForm onRoutineCreated={() => setCreateOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
