'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { BrainCircuit, Loader2, Sparkles, Clock } from 'lucide-react';
import { suggestAppointmentTimes, SuggestAppointmentTimesOutput } from '@/ai/flows/suggest-appointment-times';
import { appointments } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const formSchema = z.object({
  preferences: z.string().min(10, 'Por favor describe tus preferencias con más detalle.'),
  appointmentDuration: z.coerce.number().min(5, 'La duración debe ser de al menos 5 minutos.'),
});

type FormValues = z.infer<typeof formSchema>;

export function SuggestTimesDialog() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestAppointmentTimesOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      preferences: 'Prefiere horarios de mañana, pero es flexible por la tarde. Evitar horas de almuerzo (12-1pm).',
      appointmentDuration: 30,
    },
  });

  async function handleSuggest(data: FormValues) {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const calendarData = JSON.stringify(
        appointments.map(a => ({
          title: a.title,
          start: `${format(a.date, 'yyyy-MM-dd')}T${a.startTime}`,
          end: `${format(a.date, 'yyyy-MM-dd')}T${a.endTime}`,
        })),
        null, 2
      );
      
      const response = await suggestAppointmentTimes({ ...data, calendarData });
      setResult(response);
    } catch (e: any) {
      setError(e.message || 'Ocurrió un error inesperado.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full">
          <BrainCircuit className="mr-2" />
          Sugerir Horarios con IA
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Sugerencias de Horarios Inteligentes</DialogTitle>
          <DialogDescription>
            Deja que nuestra IA encuentre el horario perfecto para tu próxima cita según tu agenda y preferencias.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSuggest)} className="space-y-4">
            <FormField
              control={form.control}
              name="preferences"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preferencias</FormLabel>
                  <FormControl>
                    <Textarea placeholder="ej. mañanas preferidas, no en fines de semana" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="appointmentDuration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Duración de la Cita (minutos)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="ej. 30" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? <Loader2 className="animate-spin" /> : 'Encontrar un Horario'}
            </Button>
          </form>
        </Form>
        {result && (
          <div className="mt-4 space-y-4">
            <Alert>
              <Sparkles className="h-4 w-4" />
              <AlertTitle>Horarios Sugeridos</AlertTitle>
              <AlertDescription className="space-y-2 pt-2">
                <p className="text-sm text-muted-foreground">{result.reasoning}</p>
                <ul className="space-y-2">
                  {result.suggestedTimes.map((time, index) => (
                    <li key={index} className="flex items-center gap-2 p-2 rounded-md bg-muted">
                        <Clock className="size-4 text-primary" />
                        <span className="font-medium text-foreground">
                            {format(new Date(time), "EEE, d 'de' MMM, yyyy 'a las' h:mm a", { locale: es })}
                        </span>
                    </li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          </div>
        )}
        {error && (
            <div className="mt-4">
                <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cerrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
