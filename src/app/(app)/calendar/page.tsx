import { AppointmentScheduler } from "@/components/dashboard/appointment-scheduler";

export default function CalendarPage() {
    return (
        <div className="space-y-6">
             <header>
                <h1 className="text-3xl font-bold tracking-tight">Calendar</h1>
                <p className="text-muted-foreground">
                    View and manage your appointments.
                </p>
            </header>
            <div className="mx-auto max-w-2xl">
              <AppointmentScheduler />
            </div>
        </div>
    )
}