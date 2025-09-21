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
      'User calendar data, including existing appointments and availability.'
    ),
  preferences: z
    .string()
    .describe('User preferences for appointment times, such as preferred hours and days.'),
  appointmentDuration: z
    .number()
    .describe('The duration of the appointment in minutes.'),
});
export type SuggestAppointmentTimesInput = z.infer<
  typeof SuggestAppointmentTimesInputSchema
>;

const SuggestAppointmentTimesOutputSchema = z.object({
  suggestedTimes: z
    .array(z.string())
    .describe('An array of suggested appointment times in ISO format.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the suggested appointment times.'),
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
  prompt: `You are an AI assistant that suggests optimal appointment times based on user calendar data and preferences.

  Analyze the following calendar data and user preferences to suggest the best appointment times:

  Calendar Data: {{{calendarData}}}
  Preferences: {{{preferences}}}
  Appointment Duration: {{{appointmentDuration}}} minutes

  Provide at least three suggested appointment times, along with a brief explanation of why each time is optimal. The current date is {{now}}.
  Return the times in ISO format.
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
