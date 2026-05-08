import { useState } from 'react';
import { foodById } from '../data/foods';
import type { FrequentFood, MealKey } from '../types';
import { FoodPicker } from './FoodPicker';

interface Props {
  frequentFoods: FrequentFood[];
  onChange: (next: FrequentFood[]) => void;
  onAddToMeal: (mealKey: MealKey, foodId: string, grams: number) => void;
}

const MEAL_LABELS: Record<MealKey, string> = {
  breakfast: 'ארוחת בוקר',
  lunch: 'ארוחת צהריים',
  snack: 'ארוחת ביניים',
  dinner: 'ארוחת ערב',
};

export function FrequentFoodsPanel({ frequentFoods, onChange, onAddToMeal }: Props) {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [targetMeal, setTargetMeal] = useState<MealKey>('breakfast');

  const toggle = (id: string) => {
    const next = new Set(checked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setChecked(next);
  };

  const updateGrams = (foodId: string, grams: number) => {
    onChange(frequentFoods.map((f) => (f.foodId === foodId ? { ...f, defaultGrams: grams } : f)));
  };

  const remove = (foodId: string) => {
    onChange(frequentFoods.filter((f) => f.foodId !== foodId));
    const next = new Set(checked);
    next.delete(foodId);
    setChecked(next);
  };

  const addFrequent = (foodId: string, defaultGrams: number) => {
    if (frequentFoods.some((f) => f.foodId === foodId)) return;
    onChange([...frequentFoods, { foodId, defaultGrams }]);
  };

  const addCheckedToMeal = () => {
    for (const f of frequentFoods) {
      if (checked.has(f.foodId)) onAddToMeal(targetMeal, f.foodId, f.defaultGrams);
    }
    setChecked(new Set());
  };

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm">
      <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">המאכלים השכיחים שלי</h2>
        <div className="flex items-center gap-2">
          <select
            value={targetMeal}
            onChange={(e) => setTargetMeal(e.target.value as MealKey)}
            className="rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-sm"
          >
            {(Object.keys(MEAL_LABELS) as MealKey[]).map((k) => (
              <option key={k} value={k}>{MEAL_LABELS[k]}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={addCheckedToMeal}
            disabled={checked.size === 0}
            className="rounded-md bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            הוסף נבחרים ({checked.size})
          </button>
        </div>
      </header>

      <ul className="mb-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
        {frequentFoods.map((f) => {
          const food = foodById[f.foodId];
          if (!food) return null;
          const isChecked = checked.has(f.foodId);
          return (
            <li
              key={f.foodId}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData(
                  'application/x-food',
                  JSON.stringify({ foodId: f.foodId, grams: f.defaultGrams }),
                );
                e.dataTransfer.effectAllowed = 'copy';
              }}
              className="flex items-center gap-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2 py-1.5 text-sm cursor-grab select-none active:cursor-grabbing"
            >
              <span className="text-slate-400" aria-hidden>⋮⋮</span>
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => toggle(f.foodId)}
                className="h-4 w-4 cursor-pointer accent-blue-600"
              />
              <span className="flex-1 truncate">{food.nameHe}</span>
              <input
                type="number"
                min={0}
                value={f.defaultGrams}
                onChange={(e) => updateGrams(f.foodId, Number(e.target.value))}
                className="w-16 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-1.5 py-0.5 text-left tabular-nums"
              />
              <span className="text-xs text-slate-500">ג</span>
              <button
                type="button"
                onClick={() => remove(f.foodId)}
                aria-label="הסר מהרשימה"
                className="text-slate-400 hover:text-red-500"
              >
                ✕
              </button>
            </li>
          );
        })}
      </ul>

      <div>
        <p className="mb-1 text-xs text-slate-500">הוסף מאכל לרשימת השכיחים:</p>
        <FoodPicker
          onSelect={(food) => addFrequent(food.id, food.defaultGrams)}
          excludeIds={frequentFoods.map((f) => f.foodId)}
          placeholder="חפש מאכל להוספה..."
        />
      </div>
    </section>
  );
}
