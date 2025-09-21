import { StatCards } from '@/components/dashboard/stat-cards';
import { OverviewChart } from '@/components/dashboard/overview-chart';
import { AppointmentScheduler } from '@/components/dashboard/appointment-scheduler';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
        <header>
            <h1 className="text-3xl font-bold tracking-tight">Panel de control</h1>
            <p className="text-muted-foreground">Bienvenido a la descripción general de tu negocio.</p>
        </header>

        <StatCards />
      
        <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
                <OverviewChart />
            </div>
            <div className="lg:col-span-1">
                <AppointmentScheduler />
            </div>
        </div>

        <RecentTransactions />
    </div>
  );
}
