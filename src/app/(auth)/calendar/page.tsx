import { AppointmentScheduler } from "@/components/dashboard/appointment-scheduler";

export default function CalendarPage() {
    return (
        <div className="space-y-6">
             <header>
                <h1 className="text-3xl font-bold tracking-tight">Calendario</h1>
                <p className="text-muted-foreground">
                    Ver y gestionar tus citas.
                </p>
            </header>
            <div className="mx-auto max-w-2xl">
              <AppointmentScheduler />
            </div>
        </div>
    )
}
