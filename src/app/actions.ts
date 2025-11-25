'use server';

import {
  budgetBasedRecommendations,
  type BudgetBasedRecommendationsInput,
} from '@/ai/flows/budget-based-recommendations';

export async function getBudgetRecommendations(input: BudgetBasedRecommendationsInput) {
  try {
    const result = await budgetBasedRecommendations(input);
    return result;
  } catch (error) {
    console.error('AI recommendation failed:', error);
    throw new Error('Failed to get recommendations from AI.');
  }
}
