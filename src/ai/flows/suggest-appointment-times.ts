'use server';

/**
 * @fileOverview AI agent to suggest optimal appointment times based on calendar data and user preferences.
 *
 * - suggestAppointmentTimes - A function that suggests appointment times.
 * - SuggestAppointmentTimesInput - The input type for the suggestAppointmentTimes function.
 * - SuggestAppointmentTimesOutput - The return type for the suggestAppointmentTimes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAppointmentTimesInputSchema = z.object({
  calendarData: z
    .string()
    .describe(
      'Datos del calendario del usuario, incluidas las citas existentes y la disponibilidad.'
    ),
  preferences: z
    .string()
    .describe('Preferencias del usuario para los horarios de las citas, como horas y días preferidos.'),
  appointmentDuration: z
    .number()
    .describe('La duración de la cita en minutos.'),
});
export type SuggestAppointmentTimesInput = z.infer<
  typeof SuggestAppointmentTimesInputSchema
>;

const SuggestAppointmentTimesOutputSchema = z.object({
  suggestedTimes: z
    .array(z.string())
    .describe('Una matriz de horarios de citas sugeridos en formato ISO.'),
  reasoning: z
    .string()
    .describe('El razonamiento detrás de los horarios de cita sugeridos.'),
});
export type SuggestAppointmentTimesOutput = z.infer<
  typeof SuggestAppointmentTimesOutputSchema
>;

export async function suggestAppointmentTimes(
  input: SuggestAppointmentTimesInput
): Promise<SuggestAppointmentTimesOutput> {
  return suggestAppointmentTimesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAppointmentTimesPrompt',
  input: {schema: SuggestAppointmentTimesInputSchema},
  output: {schema: SuggestAppointmentTimesOutputSchema},
  prompt: `Eres un asistente de IA que sugiere horarios de citas óptimos en función de los datos del calendario y las preferencias del usuario.

  Analiza los siguientes datos del calendario y las preferencias del usuario para sugerir los mejores horarios para las citas:

  Datos del calendario: {{{calendarData}}}
  Preferencias: {{{preferences}}}
  Duración de la cita: {{{appointmentDuration}}} minutos

  Proporciona al menos tres horarios de cita sugeridos, junto con una breve explicación de por qué cada horario es óptimo. La fecha actual es {{now}}.
  Devuelve los horarios en formato ISO.
`,
});

const suggestAppointmentTimesFlow = ai.defineFlow(
  {
    name: 'suggestAppointmentTimesFlow',
    inputSchema: SuggestAppointmentTimesInputSchema,
    outputSchema: SuggestAppointmentTimesOutputSchema,
  },
  async input => {
    const {output} = await prompt({...input, now: new Date().toISOString()});
    return output!;
  }
);
