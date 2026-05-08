import type { FrequentFood, Meals } from '../types';

export const defaultFrequentFoods: FrequentFood[] = [
  { foodId: 'egg-large', defaultGrams: 50 },
  { foodId: 'sweet-potato', defaultGrams: 150 },
  { foodId: 'carrot', defaultGrams: 100 },
  { foodId: 'cucumber', defaultGrams: 100 },
  { foodId: 'pumpkin-seeds', defaultGrams: 30 },
  { foodId: 'almonds', defaultGrams: 7 },
  { foodId: 'banana', defaultGrams: 100 },
  { foodId: 'milk-3', defaultGrams: 200 },
  { foodId: 'chicken-breast', defaultGrams: 250 },
  { foodId: 'basmati-rice', defaultGrams: 320 },
  { foodId: 'broccoli', defaultGrams: 150 },
  { foodId: 'olive-oil', defaultGrams: 10 },
  { foodId: 'cilantro', defaultGrams: 30 },
  { foodId: 'lemon', defaultGrams: 30 },
  { foodId: 'blueberries', defaultGrams: 50 },
  { foodId: 'tuna-light', defaultGrams: 112 },
  { foodId: 'red-pepper', defaultGrams: 150 },
  { foodId: 'tomato', defaultGrams: 120 },
  { foodId: 'brazil-nuts', defaultGrams: 9 },
];

export const typicalDay: Meals = {
  breakfast: [
    { foodId: 'egg-large', grams: 150 },
    { foodId: 'sweet-potato', grams: 150 },
    { foodId: 'carrot', grams: 100 },
    { foodId: 'cucumber', grams: 100 },
    { foodId: 'pumpkin-seeds', grams: 30 },
    { foodId: 'almonds', grams: 7 },
    { foodId: 'banana', grams: 100 },
    { foodId: 'milk-3', grams: 200 },
  ],
  lunch: [
    { foodId: 'chicken-breast', grams: 250 },
    { foodId: 'basmati-rice', grams: 320 },
    { foodId: 'broccoli', grams: 150 },
    { foodId: 'olive-oil', grams: 10 },
    { foodId: 'cilantro', grams: 30 },
    { foodId: 'lemon', grams: 30 },
  ],
  snack: [
    { foodId: 'blueberries', grams: 50 },
  ],
  dinner: [
    { foodId: 'tuna-light', grams: 112 },
    { foodId: 'red-pepper', grams: 150 },
    { foodId: 'sweet-potato', grams: 100 },
    { foodId: 'cucumber', grams: 200 },
    { foodId: 'tomato', grams: 120 },
    { foodId: 'cilantro', grams: 30 },
    { foodId: 'almonds', grams: 7 },
    { foodId: 'brazil-nuts', grams: 9 },
    { foodId: 'olive-oil', grams: 10 },
    { foodId: 'milk-3', grams: 400 },
  ],
};

export const emptyMeals: Meals = {
  breakfast: [],
  lunch: [],
  snack: [],
  dinner: [],
};
