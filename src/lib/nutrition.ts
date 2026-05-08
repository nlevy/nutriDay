import { foodById } from '../data/foods';
import type {
  ActivityLevel,
  MealItem,
  Meals,
  NutritionFacts,
  NutritionTarget,
  UserProfile,
} from '../types';

const ZERO: NutritionFacts = {
  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
  fiber: 0,
  sugar: 0,
  sodium: 0,
  calcium: 0,
  iron: 0,
  vitaminA: 0,
  vitaminC: 0,
  vitaminD: 0,
  vitaminB12: 0,
};

const KEYS: (keyof NutritionFacts)[] = [
  'calories', 'protein', 'carbs', 'fat', 'fiber', 'sugar',
  'sodium', 'calcium', 'iron', 'vitaminA', 'vitaminC', 'vitaminD', 'vitaminB12',
];

export function nutritionForItem(item: MealItem): NutritionFacts {
  const food = foodById[item.foodId];
  if (!food) return { ...ZERO };
  const factor = item.grams / 100;
  const out: NutritionFacts = { ...ZERO };
  for (const k of KEYS) {
    out[k] = food.per100g[k] * factor;
  }
  return out;
}

export function aggregateMeal(items: MealItem[]): NutritionFacts {
  const total: NutritionFacts = { ...ZERO };
  for (const item of items) {
    const n = nutritionForItem(item);
    for (const k of KEYS) total[k] += n[k];
  }
  return total;
}

export function aggregateAll(meals: Meals): NutritionFacts {
  const total: NutritionFacts = { ...ZERO };
  for (const list of [meals.breakfast, meals.lunch, meals.snack, meals.dinner]) {
    const n = aggregateMeal(list);
    for (const k of KEYS) total[k] += n[k];
  }
  return total;
}

export function waterTargetMl(weightKg: number): number {
  return Math.round(Math.max(weightKg, 50) * 30);
}

export interface SleepRange {
  min: number;
  max: number;
}

export function calculateBMI(weightKg: number, heightCm: number): number {
  if (heightCm <= 0 || weightKg <= 0) return 0;
  const m = heightCm / 100;
  return weightKg / (m * m);
}

export interface BMICategory {
  label: string;
  status: NutrientStatus;
}

export function bmiCategory(bmi: number): BMICategory {
  if (bmi <= 0) return { label: '—', status: 'good' };
  if (bmi < 18.5) return { label: 'תת-משקל', status: 'mid-low' };
  if (bmi < 25) return { label: 'תקין', status: 'good' };
  if (bmi < 30) return { label: 'עודף משקל', status: 'mid-low' };
  return { label: 'השמנה', status: 'high' };
}

export function recommendedSleepRange(age: number): SleepRange {
  if (age < 1) return { min: 12, max: 16 };
  if (age <= 2) return { min: 11, max: 14 };
  if (age <= 5) return { min: 10, max: 13 };
  if (age <= 13) return { min: 9, max: 12 };
  if (age <= 17) return { min: 8, max: 10 };
  if (age < 65) return { min: 7, max: 9 };
  return { min: 7, max: 8 };
}

export interface SourceContribution {
  foodId: string;
  amount: number;
}

export type NutrientBreakdown = Record<keyof NutritionFacts, SourceContribution[]>;

export function computeBreakdown(meals: Meals): NutrientBreakdown {
  const merged = new Map<string, NutritionFacts>();
  for (const list of [meals.breakfast, meals.lunch, meals.snack, meals.dinner]) {
    for (const item of list) {
      const n = nutritionForItem(item);
      const existing = merged.get(item.foodId);
      if (existing) {
        for (const k of KEYS) existing[k] += n[k];
      } else {
        merged.set(item.foodId, { ...n });
      }
    }
  }

  const result = {} as NutrientBreakdown;
  for (const k of KEYS) result[k] = [];

  for (const [foodId, n] of merged) {
    for (const k of KEYS) {
      if (n[k] > 0.01) result[k].push({ foodId, amount: n[k] });
    }
  }

  for (const k of KEYS) result[k].sort((a, b) => b.amount - a.amount);
  return result;
}

export const SUN_VITAMIN_D_PER_MINUTE = 1;
export const SUN_VITAMIN_D_DAILY_CAP = 25;

export function vitaminDFromSun(minutes: number): number {
  const safe = Math.max(0, Math.min(minutes, 1440));
  return Math.min(safe * SUN_VITAMIN_D_PER_MINUTE, SUN_VITAMIN_D_DAILY_CAP);
}

const ACTIVITY_FACTOR: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
};

export function getNutritionTarget(profile: UserProfile): NutritionTarget {
  const { age, weightKg, heightCm, gender, activityLevel } = profile;

  const bmr = gender === 'male'
    ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
    : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;

  const calories = Math.round(bmr * ACTIVITY_FACTOR[activityLevel]);

  const protein = Math.round(weightKg * 1.0);
  const fatGrams = Math.round((calories * 0.30) / 9);
  const carbsGrams = Math.round((calories - protein * 4 - fatGrams * 9) / 4);

  const isMale = gender === 'male';
  const isOlderFemale = gender === 'female' && age >= 51;
  const isOlderMale = gender === 'male' && age >= 71;
  const isFemaleReproductive = gender === 'female' && age >= 19 && age <= 50;

  return {
    calories,
    protein,
    fat: fatGrams,
    carbs: carbsGrams,
    fiber: isMale ? 38 : 25,
    sugarMax: 50,
    sodiumMax: 2300,
    calcium: (isOlderFemale || isOlderMale) ? 1200 : 1000,
    iron: isFemaleReproductive ? 18 : 8,
    vitaminA: isMale ? 900 : 700,
    vitaminC: isMale ? 90 : 75,
    vitaminD: 15,
    vitaminB12: 2.4,
  };
}

export type NutrientStatus = 'low' | 'mid-low' | 'good' | 'high';

export function statusOf(actual: number, target: number, isLimit = false): NutrientStatus {
  if (target <= 0) return 'good';
  const pct = (actual / target) * 100;
  if (isLimit) {
    if (pct > 100) return 'high';
    if (pct > 80) return 'good';
    return 'good';
  }
  if (pct < 70) return 'low';
  if (pct < 90) return 'mid-low';
  if (pct <= 110) return 'good';
  return 'high';
}

export function statusToColorClasses(status: NutrientStatus): string {
  switch (status) {
    case 'low':
      return 'bg-red-500';
    case 'mid-low':
      return 'bg-yellow-500';
    case 'good':
      return 'bg-green-500';
    case 'high':
      return 'bg-orange-500';
  }
}
