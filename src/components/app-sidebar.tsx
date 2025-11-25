'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarDays, CloudSun, Landmark, TrafficCone } from 'lucide-react';

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarContent,
  useSidebar,
  SidebarMenuButton,
  SidebarFooter,
  SidebarRail,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

const navItems = [
  { href: '/', icon: Landmark, label: 'Budget AI' },
  { href: '/itinerary', icon: CalendarDays, label: 'Itinerary' },
  { href: '/traffic', icon: TrafficCone, label: 'Traffic' },
  { href: '/weather', icon: CloudSun, label: 'Weather' },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { state, isMobile } = useSidebar();
  const isCollapsed = state === 'collapsed';

  const renderLink = (item: typeof navItems[0]) => {
    const isActive = pathname === item.href;
    return (
      <SidebarMenuButton
        asChild
        isActive={isActive}
        className={cn('w-full', {
          'bg-sidebar-accent text-sidebar-accent-foreground font-semibold':
            isActive,
        })}
      >
        <Link href={item.href}>
          <item.icon className="shrink-0" />
          <span className="truncate">{item.label}</span>
        </Link>
      </SidebarMenuButton>
    );
  };

  return (
    <Sidebar className="border-r" collapsible="icon">
      <SidebarHeader className="p-4">
        <Button variant="ghost" className="h-10 w-full justify-start gap-2 px-2">
          <Logo className="size-6 shrink-0 text-primary" />
          <span className="truncate text-lg font-bold tracking-tight font-headline">
            SuroyTaBAI
          </span>
        </Button>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label} className="px-2">
              {isCollapsed && !isMobile ? (
                <Tooltip>
                  <TooltipTrigger asChild>{renderLink(item)}</TooltipTrigger>
                  <TooltipContent side="right" align="center">
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              ) : (
                renderLink(item)
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <Separator className="my-2" />
        <p className="text-xs text-sidebar-foreground/70 p-2 text-center group-data-[collapsible=icon]:hidden">
            Your ultimate Cebu travel companion.
        </p>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
