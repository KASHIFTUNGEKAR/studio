'use server';
/**
 * @fileOverview A Genkit flow that generates a concise summary of a client's interaction history and remarks.
 *
 * - summarizeLeadContext - A function that handles the lead context summarization process.
 * - LeadContextSummaryInput - The input type for the summarizeLeadContext function.
 * - LeadContextSummaryOutput - The return type for the summarizeLeadContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LeadContextSummaryInputSchema = z.object({
  clientName: z.string().describe("The name of the client."),
  remarks: z.string().describe("The client's remarks, including historical notes."),
  statusHistory: z.array(z.string()).describe("An array of strings representing the client's status history."),
});
export type LeadContextSummaryInput = z.infer<typeof LeadContextSummaryInputSchema>;

const LeadContextSummaryOutputSchema = z.object({
  summary: z.string().describe("A concise summary of the client's interaction history and remarks."),
});
export type LeadContextSummaryOutput = z.infer<typeof LeadContextSummaryOutputSchema>;

export async function summarizeLeadContext(
  input: LeadContextSummaryInput
): Promise<LeadContextSummaryOutput> {
  return leadContextSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'leadContextSummaryPrompt',
  input: {schema: LeadContextSummaryInputSchema},
  output: {schema: LeadContextSummaryOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing client lead information for real estate employees.

Your goal is to provide a concise summary of the client's interaction history and remarks, focusing on key details that would help an employee quickly understand the lead's current situation and prepare for follow-ups.

Client Name: {{{clientName}}}
Remarks: {{{remarks}}}
Status History: {{{#each statusHistory}}}- {{{this}}}\n{{{/each}}}

Based on the provided information, generate a concise summary. The summary should be no more than 3-4 sentences and highlight the most recent status, any key requirements, and next steps or important notes.`,}
);

const leadContextSummaryFlow = ai.defineFlow(
  {
    name: 'leadContextSummaryFlow',
    inputSchema: LeadContextSummaryInputSchema,
    outputSchema: LeadContextSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
