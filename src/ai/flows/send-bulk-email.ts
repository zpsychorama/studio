'use server';

/**
 * @fileOverview AI flow for sending bulk marketing emails.
 *
 * - sendBulkEmail - A function that composes and "sends" a bulk email to companies.
 * - SendBulkEmailInput - The input type for the sendBulkEmail function.
 * - SendBulkEmailOutput - The return type for the sendBulkEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { companies } from '@/lib/data';
import { emailTemplate } from '@/lib/email-template';

const SendBulkEmailInputSchema = z.object({
  subject: z.string().describe('The subject line of the email.'),
  body: z.string().describe('The main content/body of the email.'),
  companyIds: z.array(z.string()).describe('An array of company IDs to send the email to.'),
});
export type SendBulkEmailInput = z.infer<typeof SendBulkEmailInputSchema>;

const SendBulkEmailOutputSchema = z.object({
  success: z.boolean(),
  sentCount: z.number(),
  message: z.string(),
});
export type SendBulkEmailOutput = z.infer<typeof SendBulkEmailOutputSchema>;

export async function sendBulkEmail(
  input: SendBulkEmailInput
): Promise<SendBulkEmailOutput> {
  return sendBulkEmailFlow(input);
}

// This is a placeholder for a real email sending service.
async function sendEmail(to: string, subject: string, htmlBody: string) {
  console.log('============== EMAIL SIMULATION ==============');
  console.log(`TO: ${to}`);
  console.log(`SUBJECT: ${subject}`);
  console.log('------------------ BODY --------------------');
  console.log(htmlBody);
  console.log('============================================');
  // In a real application, you would integrate with an email service
  // like SendGrid, Mailgun, or AWS SES here.
  return Promise.resolve({ success: true });
}

const sendBulkEmailFlow = ai.defineFlow(
  {
    name: 'sendBulkEmailFlow',
    inputSchema: SendBulkEmailInputSchema,
    outputSchema: SendBulkEmailOutputSchema,
  },
  async ({ subject, body, companyIds }) => {
    try {
      const allCompanies = companies;
      const targetCompanies = allCompanies.filter(c => companyIds.includes(c.id));
      let sentCount = 0;
      
      if (targetCompanies.length === 0) {
        return {
            success: false,
            sentCount: 0,
            message: "No se ha seleccionado ninguna empresa de destino."
        }
      }

      for (const company of targetCompanies) {
        // We'll generate a fake email address for simulation purposes.
        const emailAddress = `${company.name.toLowerCase().replace(/[\s.]/g, '')}@example.com`;
        
        const htmlBody = emailTemplate(body);

        // In a real app, you might want to handle failures and retries.
        const result = await sendEmail(emailAddress, subject, htmlBody);
        if (result.success) {
          sentCount++;
        }
      }

      return {
        success: true,
        sentCount,
        message: `Se enviaron correos electrónicos a ${sentCount} de ${targetCompanies.length} empresas seleccionadas.`,
      };
    } catch (error: any) {
        console.error("Failed to send bulk email:", error);
        return {
            success: false,
            sentCount: 0,
            message: error.message || 'Ocurrió un error inesperado al enviar los correos.'
        }
    }
  }
);
