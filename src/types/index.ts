export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active';
export type MealKey = 'breakfast' | 'lunch' | 'snack' | 'dinner';

export type FoodCategory =
  | 'protein'
  | 'grain'
  | 'vegetable'
  | 'fruit'
  | 'dairy'
  | 'fat'
  | 'nuts'
  | 'herb'
  | 'other';

export interface NutritionFacts {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  sodium: number;
  calcium: number;
  iron: number;
  vitaminA: number;
  vitaminC: number;
  vitaminD: number;
  vitaminB12: number;
}

export interface Food {
  id: string;
  nameHe: string;
  nameEn: string;
  category: FoodCategory;
  defaultGrams: number;
  per100g: NutritionFacts;
}

export interface UserProfile {
  age: number;
  weightKg: number;
  heightCm: number;
  gender: Gender;
  activityLevel: ActivityLevel;
}

export interface MealItem {
  foodId: string;
  grams: number;
}

export interface FrequentFood {
  foodId: string;
  defaultGrams: number;
}

export interface Meals {
  breakfast: MealItem[];
  lunch: MealItem[];
  snack: MealItem[];
  dinner: MealItem[];
}

export interface NutritionTarget {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugarMax: number;
  sodiumMax: number;
  calcium: number;
  iron: number;
  vitaminA: number;
  vitaminC: number;
  vitaminD: number;
  vitaminB12: number;
}

export type Theme = 'light' | 'dark';
