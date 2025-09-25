'use server';

/**
 * @fileOverview An AI agent that generates a proposal for an app based on a user prompt.
 *
 * - generateAppProposal - A function that generates the app proposal.
 * - GenerateAppProposalInput - The input type for the generateAppProposal function.
 * - GenerateAppProposalOutput - The return type for the generateAppProposal function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAppProposalInputSchema = z.object({
  prompt: z.string().describe('A detailed description of the desired application.'),
});
export type GenerateAppProposalInput = z.infer<typeof GenerateAppProposalInputSchema>;

const GenerateAppProposalOutputSchema = z.object({
  proposal: z.string().describe('A detailed proposal for the app, including functional components needed.'),
});
export type GenerateAppProposalOutput = z.infer<typeof GenerateAppProposalOutputSchema>;

export async function generateAppProposal(input: GenerateAppProposalInput): Promise<GenerateAppProposalOutput> {
  return generateAppProposalFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAppProposalPrompt',
  input: {schema: GenerateAppProposalInputSchema},
  output: {schema: GenerateAppProposalOutputSchema},
  prompt: `You are an AI assistant that takes a user's description of an application and generates a detailed proposal for the app.

  The proposal should include a breakdown of the functional components required to assemble the application.

  User Prompt: {{{prompt}}}`,
});

const generateAppProposalFlow = ai.defineFlow(
  {
    name: 'generateAppProposalFlow',
    inputSchema: GenerateAppProposalInputSchema,
    outputSchema: GenerateAppProposalOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
