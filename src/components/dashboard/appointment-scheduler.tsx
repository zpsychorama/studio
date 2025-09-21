'use client';
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { appointments } from '@/lib/data';
import { isSameDay, format } from 'date-fns';
import { SuggestTimesDialog } from '@/components/ai/suggest-times-dialog';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '../ui/scroll-area';

export function AppointmentScheduler() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const todaysAppointments = appointments.filter(app => isSameDay(app.date, date || new Date()));

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Appointments</CardTitle>
        <CardDescription>Manage your schedule and get AI suggestions.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow space-y-4">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border self-center"
        />
        <div className="space-y-2 flex-grow">
          <h3 className="font-semibold text-sm">
            Appointments for {format(date || new Date(), 'MMMM d, yyyy')}
          </h3>
          <ScrollArea className="h-48">
            {todaysAppointments.length > 0 ? (
              <div className="space-y-2 pr-4">
                {todaysAppointments.map((app) => (
                  <div key={app.id} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <div>
                      <p className="font-semibold text-sm">{app.title}</p>
                      <p className="text-xs text-muted-foreground">{app.notes}</p>
                    </div>
                    <Badge variant="outline">{app.startTime} - {app.endTime}</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-sm text-muted-foreground py-10">
                No appointments for this day.
              </div>
            )}
          </ScrollArea>
        </div>
        <div className='mt-auto pt-4'>
            <SuggestTimesDialog />
        </div>
      </CardContent>
    </Card>
  );
}
