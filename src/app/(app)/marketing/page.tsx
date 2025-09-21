'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send, Loader2, Rocket } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { sendBulkEmail } from '@/ai/flows/send-bulk-email';
import { emailTemplate } from '@/lib/email-template';

const formSchema = z.object({
  subject: z.string().min(5, 'El asunto debe tener al menos 5 caracteres.'),
  body: z.string().min(20, 'El cuerpo del correo debe tener al menos 20 caracteres.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function MarketingPage() {
  const [loading, setLoading] = useState(false);
  const [previewHtml, setPreviewHtml] = useState('');
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: 'Novedades y Promociones en Movilventas',
      body: '<p>Hola,</p><p>Queríamos compartir contigo nuestras últimas actualizaciones y ofertas especiales. ¡No te las pierdas!</p>',
    },
  });

  const watchBody = form.watch('body');

  async function handleSendEmail(data: FormValues) {
    setLoading(true);
    try {
      const result = await sendBulkEmail(data);
      if (result.success) {
        toast({
          title: '¡Campaña enviada!',
          description: result.message,
        });
        form.reset();
      } else {
        throw new Error(result.message);
      }
    } catch (e: any) {
      toast({
        variant: 'destructive',
        title: 'Error al enviar la campaña',
        description: e.message || 'Ocurrió un error inesperado.',
      });
    } finally {
      setLoading(false);
    }
  }

  const handlePreview = () => {
    const currentBody = form.getValues('body');
    setPreviewHtml(emailTemplate(currentBody));
  };


  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Panel de Marketing</h1>
        <p className="text-muted-foreground">
          Crea y envía campañas de correo electrónico a todas tus empresas.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Crear Campaña de Correo</CardTitle>
            <CardDescription>
              Escribe el asunto y el contenido del correo. Puedes usar etiquetas HTML para dar formato.
            </CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSendEmail)}>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Asunto</FormLabel>
                      <FormControl>
                        <Input placeholder="Asunto del correo" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="body"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cuerpo del Correo</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Escribe tu mensaje aquí. Puedes usar HTML."
                          {...field}
                          rows={10}
                        />
                      </FormControl>
                       <FormDescription>
                        Puedes usar etiquetas HTML como &lt;p&gt;, &lt;b&gt;, &lt;a href="..."&gt; para dar formato.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button type="button" variant="outline" onClick={handlePreview}>
                  Vista Previa
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      <Send className="mr-2" />
                      Enviar a Todas las Empresas
                    </>
                  )}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vista Previa del Correo</CardTitle>
            <CardDescription>Así es como se verá tu correo en la bandeja de entrada del cliente.</CardDescription>
          </CardHeader>
          <CardContent>
            {previewHtml ? (
              <div className="w-full h-[450px] border rounded-md overflow-hidden">
                <iframe
                  srcDoc={previewHtml}
                  className="w-full h-full border-0"
                  title="Vista Previa de Correo"
                />
              </div>
            ) : (
              <Alert>
                <Rocket className="h-4 w-4" />
                <AlertTitle>Genera una vista previa</AlertTitle>
                <AlertDescription>
                  Haz clic en el botón "Vista Previa" para ver cómo se verá tu correo. El contenido se actualizará automáticamente si editas el cuerpo del correo.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
