"use client";

import React, { useState } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Logo from '@/components/logo';
import { Bell, Compass, Heart, LayoutDashboard, LogOut, User } from 'lucide-react';

import { DashboardView } from '@/components/dashboard/dashboard-view';
import { FeedView } from '@/components/feed/feed-view';
import { ProfileView } from '@/components/profile/profile-view';

type ActiveView = 'dashboard' | 'feed' | 'profile';

export default function Home() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'feed':
        return <FeedView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-3">
            <Logo />
            <div className="flex flex-col">
              <span className="font-headline text-lg font-bold text-sidebar-primary-foreground group-data-[collapsible=icon]:hidden">
                SALOOK360
              </span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView('dashboard')}
                isActive={activeView === 'dashboard'}
                tooltip="Dashboard"
              >
                <LayoutDashboard />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView('feed')}
                isActive={activeView === 'feed'}
                tooltip="Feed"
              >
                <Compass />
                <span>Feed</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView('profile')}
                isActive={activeView === 'profile'}
                tooltip="Profile"
              >
                <User />
                <span>Profile</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-4">
           <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Logout">
                    <LogOut/>
                    <span>Logout</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
           </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="flex h-16 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="md:hidden" />
                <h1 className="text-2xl font-headline font-bold text-primary">
                    {activeView.charAt(0).toUpperCase() + activeView.slice(1)}
                </h1>
            </div>
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Bell className="h-5 w-5" />
                    <span className="sr-only">Notifications</span>
                </Button>
                <Avatar className="h-9 w-9">
                    <AvatarImage src="https://picsum.photos/seed/user-avatar/100/100" alt="User" />
                    <AvatarFallback>SU</AvatarFallback>
                </Avatar>
            </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          {renderView()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
