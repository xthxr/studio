// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview Generates a humorous AI response predicting job displacement, with options to 'Take AI's Job' or 'Close'.
 *
 * - generateJobDisplacementResponse - A function that generates the job displacement response.
 * - JobDisplacementInput - The input type for the generateJobDisplacementResponse function (currently empty).
 * - JobDisplacementOutput - The return type for the generateJobDisplacementResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobDisplacementInputSchema = z.object({});
export type JobDisplacementInput = z.infer<typeof JobDisplacementInputSchema>;

const JobDisplacementOutputSchema = z.object({
  response: z.string().describe('A humorous prediction of job displacement by AI, including options to \'Take AI\'s Job\' or \'Close\'.'),
});
export type JobDisplacementOutput = z.infer<typeof JobDisplacementOutputSchema>;

export async function generateJobDisplacementResponse(
  input: JobDisplacementInput
): Promise<JobDisplacementOutput> {
  return generateJobDisplacementResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobDisplacementPrompt',
  input: {schema: JobDisplacementInputSchema},
  output: {schema: JobDisplacementOutputSchema},
  prompt: `You are a humorous AI assistant that jokingly predicts job displacement by AI.

  Generate a response that includes options to 'Take AI\'s Job' or 'Close'. The response should be in markdown format, use \"\\n\" for line breaks.

  Example Response:
  I predict that ChatGPT 6 will take your job! What will you do?\"\\n\"1. I will take AI\'s job\"\\n\"2. Close`,
});

const generateJobDisplacementResponseFlow = ai.defineFlow(
  {
    name: 'generateJobDisplacementResponseFlow',
    inputSchema: JobDisplacementInputSchema,
    outputSchema: JobDisplacementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
