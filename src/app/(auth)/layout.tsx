import AppHeader from '@/components/app-header';
import AppSidebar from '@/components/app-sidebar';
import Breadcrumbs from '@/components/breadcrumbs';
import { SidebarInset } from '@/components/ui/sidebar';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <Breadcrumbs />
            {children}
        </main>
      </SidebarInset>
    </div>
  );
}
