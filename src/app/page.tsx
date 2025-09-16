
"use client";

import React, { useState } from 'react';
import { LayoutDashboard, Users, User, Bot, ShoppingBag } from 'lucide-react';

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
import { RoutineForm } from '@/components/dashboard/routine-form';
import Logo from '@/components/logo';

type ActiveView = 'dashboard' | 'social' | 'profile' | 'store';

export default function Home() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [isCreateOpen, setCreateOpen] = useState(false);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'social':
        return <SocialHubView />;
      case 'profile':
        return <ProfileView />;
      case 'store':
        return <StoreView />;
      default:
        return <DashboardView />;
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
    <>
      <main className="flex-1 overflow-y-auto flex flex-col">
        {renderView()}
      </main>

      <footer className="h-20 bg-card border-t shadow-inner">
        <div className="grid grid-cols-5 h-full items-center">
            <NavButton view="dashboard" icon={LayoutDashboard} label="Dashboard" />
            <NavButton view="social" icon={Users} label="Social Hub" />
            
            <div className="flex justify-center items-center h-full">
                <Button 
                    size="icon"
                    className="w-16 h-16 rounded-full bg-accent hover:bg-accent/90 shadow-lg -translate-y-6"
                    onClick={() => setCreateOpen(true)}
                >
                    <Logo />
                </Button>
            </div>
            
            <NavButton view="profile" icon={User} label="Profile" />
            <NavButton view="store" icon={ShoppingBag} label="Store" />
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
    </>
  );
}
