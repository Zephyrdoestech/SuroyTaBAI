'use server';

/**
 * @fileOverview Provides budget-based recommendations for places to visit, eat, and stay in Cebu.
 *
 * - budgetBasedRecommendations - A function that generates travel recommendations based on a user's budget.
 * - BudgetBasedRecommendationsInput - The input type for the budgetBasedRecommendations function.
 * - BudgetBasedRecommendationsOutput - The return type for the budgetBasedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BudgetBasedRecommendationsInputSchema = z.object({
  budget: z
    .string()
    .describe('The budget for the trip, e.g., \'5000 PHP\'.'),
  interests: z
    .string()
    .describe(
      'The interests of the traveler, e.g., \'historical sites, beaches, local cuisine\'.'
    ),
});
export type BudgetBasedRecommendationsInput = z.infer<
  typeof BudgetBasedRecommendationsInputSchema
>;

const BudgetBasedRecommendationsOutputSchema = z.object({
  recommendations: z.string().describe(
    'A detailed list of recommendations for places to visit, eat, and stay in Cebu, tailored to the specified budget and interests.'
  ),
});
export type BudgetBasedRecommendationsOutput = z.infer<
  typeof BudgetBasedRecommendationsOutputSchema
>;

export async function budgetBasedRecommendations(
  input: BudgetBasedRecommendationsInput
): Promise<BudgetBasedRecommendationsOutput> {
  return budgetBasedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'budgetBasedRecommendationsPrompt',
  input: {schema: BudgetBasedRecommendationsInputSchema},
  output: {schema: BudgetBasedRecommendationsOutputSchema},
  prompt: `You are a travel expert specializing in Cebu, Philippines. A user is planning a trip to Cebu and wants recommendations based on their budget and interests.

  Budget: {{{budget}}}
  Interests: {{{interests}}}

  Provide a detailed list of recommendations for places to visit, eat, and stay in Cebu, ensuring the recommendations are tailored to the user's budget and interests. Include estimated costs where possible.
  The response must only be the list of recommendations.
  `,
});

const budgetBasedRecommendationsFlow = ai.defineFlow(
  {
    name: 'budgetBasedRecommendationsFlow',
    inputSchema: BudgetBasedRecommendationsInputSchema,
    outputSchema: BudgetBasedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
