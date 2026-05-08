import { useMemo } from 'react';
import { FrequentFoodsPanel } from './components/FrequentFoodsPanel';
import { MealCard } from './components/MealCard';
import { NutritionSummary } from './components/NutritionSummary';
import { ProfileForm } from './components/ProfileForm';
import { SleepPanel } from './components/SleepPanel';
import { SunExposurePanel } from './components/SunExposurePanel';
import { ThemeToggle } from './components/ThemeToggle';
import { WaterPanel } from './components/WaterPanel';
import { defaultFrequentFoods, emptyMeals, typicalDay } from './data/typicalDay';
import { useLocalStorage } from './hooks/useLocalStorage';
import { aggregateAll, getNutritionTarget, vitaminDFromSun, waterTargetMl } from './lib/nutrition';
import type { FrequentFood, MealItem, MealKey, Meals, NutritionFacts, UserProfile } from './types';

const defaultProfile: UserProfile = {
  age: 35,
  weightKg: 75,
  heightCm: 175,
  gender: 'male',
  activityLevel: 'moderate',
};

const dateString = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

function normalizeMeals(m: Partial<Meals> | Meals): Meals {
  return {
    breakfast: m.breakfast ?? [],
    lunch: m.lunch ?? [],
    snack: m.snack ?? [],
    dinner: m.dinner ?? [],
  };
}

function App() {
  const [profile, setProfile] = useLocalStorage<UserProfile>('nutri.profile', defaultProfile);
  const [frequentFoods, setFrequentFoods] = useLocalStorage<FrequentFood[]>('nutri.frequentFoods', defaultFrequentFoods);
  const [storedMeals, setStoredMeals] = useLocalStorage<Meals>(`nutri.meals.${dateString()}`, emptyMeals);
  const [sunMinutes, setSunMinutes] = useLocalStorage<number>(`nutri.sun.${dateString()}`, 0);
  const [waterMl, setWaterMl] = useLocalStorage<number>(`nutri.water.${dateString()}`, 0);
  const [sleepHours, setSleepHours] = useLocalStorage<number>(`nutri.sleep.${dateString()}`, 0);

  const meals = useMemo(() => normalizeMeals(storedMeals), [storedMeals]);

  const setMeals = (next: Meals | ((prev: Meals) => Meals)) => {
    if (typeof next === 'function') {
      setStoredMeals((prev) => next(normalizeMeals(prev)));
    } else {
      setStoredMeals(next);
    }
  };

  const baseTotals = useMemo(() => aggregateAll(meals), [meals]);
  const sunVitaminD = useMemo(() => vitaminDFromSun(sunMinutes), [sunMinutes]);
  const totals = useMemo<NutritionFacts>(
    () => ({ ...baseTotals, vitaminD: baseTotals.vitaminD + sunVitaminD }),
    [baseTotals, sunVitaminD],
  );
  const target = useMemo(() => getNutritionTarget(profile), [profile]);
  const waterTarget = useMemo(() => waterTargetMl(profile.weightKg), [profile.weightKg]);

  const updateMeal = (key: MealKey, items: MealItem[]) => {
    setMeals({ ...meals, [key]: items });
  };

  const addToMeal = (key: MealKey, foodId: string, grams: number) => {
    setMeals((prev) => ({ ...prev, [key]: [...prev[key], { foodId, grams }] }));
  };

  const loadTypicalDay = () => {
    if (confirm('לטעון את התפריט היומי השגרתי? הארוחות הנוכחיות יוחלפו.')) {
      setMeals(typicalDay);
    }
  };

  const resetMeals = () => {
    if (confirm('לאפס את כל הארוחות של היום?')) {
      setMeals(emptyMeals);
      setSunMinutes(0);
      setWaterMl(0);
      setSleepHours(0);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="leading-tight">
            <h1 className="text-xl font-bold">NutriDay</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">מחשבון תזונה יומי</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadTypicalDay}
              className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-3 py-1.5 text-sm transition-colors"
            >
              טען תפריט יומי שגרתי
            </button>
            <button
              type="button"
              onClick={resetMeals}
              className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-3 py-1.5 text-sm transition-colors"
            >
              איפוס יום
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-4 px-4 py-6">
        <ProfileForm profile={profile} onChange={setProfile} />
        <FrequentFoodsPanel
          frequentFoods={frequentFoods}
          onChange={setFrequentFoods}
          onAddToMeal={addToMeal}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MealCard
            title="ארוחת בוקר"
            emoji="🍳"
            items={meals.breakfast}
            onChange={(items) => updateMeal('breakfast', items)}
          />
          <MealCard
            title="ארוחת צהריים"
            emoji="🍗"
            items={meals.lunch}
            onChange={(items) => updateMeal('lunch', items)}
          />
          <MealCard
            title="ארוחת ביניים"
            emoji="🫐"
            items={meals.snack}
            onChange={(items) => updateMeal('snack', items)}
          />
          <MealCard
            title="ארוחת ערב"
            emoji="🥗"
            items={meals.dinner}
            onChange={(items) => updateMeal('dinner', items)}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <SunExposurePanel minutes={sunMinutes} onChange={setSunMinutes} />
          <WaterPanel ml={waterMl} targetMl={waterTarget} onChange={setWaterMl} />
        </div>
        <SleepPanel hours={sleepHours} age={profile.age} onChange={setSleepHours} />
        <NutritionSummary totals={totals} target={target} meals={meals} sunVitaminD={sunVitaminD} />
        <footer className="pt-4 text-center text-xs text-slate-500">
          הנתונים נשמרים מקומית בדפדפן בלבד
        </footer>
      </main>
    </div>
  );
}

export default App;
