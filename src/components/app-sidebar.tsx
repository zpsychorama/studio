'use client';

import {
  Rocket,
  LayoutDashboard,
  BarChart3,
  CalendarDays,
  Settings,
  Building,
  Send,
  LogOut,
  PanelLeft,
  Contact,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';

const menuItems = [
  {
    href: '/dashboard',
    icon: LayoutDashboard,
    label: 'Panel de control',
  },
  {
    href: '/reports',
    icon: BarChart3,
    label: 'Informes',
  },
  {
    href: '/calendar',
    icon: CalendarDays,
    label: 'Calendario',
  },
    {
    href: '/clientes',
    icon: Contact,
    label: 'Clientes',
  },
  {
    href: '/companies',
    icon: Building,
    label: 'Empresas',
  },
  {
    href: '/marketing',
    icon: Send,
    label: 'Marketing',
  },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <Sidebar variant="sidebar" collapsible="icon" className="border-r">
      <SidebarHeader className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="shrink-0 size-10 bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
            <Rocket className="size-5" />
        </Button>
        <div className="flex flex-col group-[[data-collapsible=icon]]:hidden">
            <h2 className="text-lg font-bold text-sidebar-foreground">Movilventas</h2>
        </div>
        <SidebarTrigger className="ml-auto hidden sm:flex" />
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{
                  children: item.label,
                }}
                className={cn(
                  "justify-start",
                  pathname === item.href && "bg-sidebar-accent text-sidebar-accent-foreground"
                )}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="flex-col !items-stretch p-2">
        <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/settings'}
                tooltip={{ children: 'Configuración' }}
                className={cn(
                    "justify-start",
                    pathname.startsWith('/settings') && "bg-sidebar-accent text-sidebar-accent-foreground"
                  )}
              >
                <Link href="/settings">
                  <Settings />
                  <span>Configuración</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
