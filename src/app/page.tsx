
"use client";

import React, { useState } from 'react';
import { LayoutDashboard, Users, User, Bot } from 'lucide-react';

import { DashboardView } from '@/components/dashboard/dashboard-view';
import { CommunityView } from '@/components/community/community-view';
import { ProfileView } from '@/components/profile/profile-view';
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

type ActiveView = 'dashboard' | 'community' | 'profile';

export default function Home() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [isCreateOpen, setCreateOpen] = useState(false);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'community':
        return <CommunityView />;
      case 'profile':
        return <ProfileView />;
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
            <NavButton view="community" icon={Users} label="Community" />
            
            <div className="flex justify-center items-center h-full">
                <Button 
                    size="icon"
                    className="w-16 h-16 rounded-full bg-accent hover:bg-accent/90 shadow-lg -translate-y-6"
                    onClick={() => setCreateOpen(true)}
                >
                    <Bot className="h-8 w-8 text-accent-foreground" />
                </Button>
            </div>
            
            <NavButton view="profile" icon={User} label="Profile" />
            {/* Placeholder for a potential 4th main navigation item */}
            <div /> 
        </div>
      </footer>

      <Dialog open={isCreateOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create with AI</DialogTitle>
            <DialogDescription>
              Describe your goal and let AI create a personalized routine for you.
            </DialogDescription>
          </DialogHeader>
          <RoutineForm onRoutineCreated={() => setCreateOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}
