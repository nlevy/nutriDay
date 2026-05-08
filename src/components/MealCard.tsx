import { useState } from 'react';
import { foodById } from '../data/foods';
import { aggregateMeal } from '../lib/nutrition';
import type { MealItem } from '../types';
import { FoodPicker } from './FoodPicker';

interface Props {
  title: string;
  emoji: string;
  items: MealItem[];
  onChange: (items: MealItem[]) => void;
}

const FOOD_MIME = 'application/x-food';

export function MealCard({ title, emoji, items, onChange }: Props) {
  const totals = aggregateMeal(items);
  const [dragDepth, setDragDepth] = useState(0);
  const isDragOver = dragDepth > 0;

  const updateGrams = (idx: number, grams: number) => {
    const copy = [...items];
    copy[idx] = { ...copy[idx], grams };
    onChange(copy);
  };

  const remove = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  const acceptsDrag = (e: React.DragEvent) => e.dataTransfer.types.includes(FOOD_MIME);

  const onDragEnter = (e: React.DragEvent) => {
    if (!acceptsDrag(e)) return;
    e.preventDefault();
    setDragDepth((d) => d + 1);
  };
  const onDragOver = (e: React.DragEvent) => {
    if (!acceptsDrag(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };
  const onDragLeave = (e: React.DragEvent) => {
    if (!acceptsDrag(e)) return;
    setDragDepth((d) => Math.max(0, d - 1));
  };
  const onDrop = (e: React.DragEvent) => {
    if (!acceptsDrag(e)) return;
    e.preventDefault();
    setDragDepth(0);
    try {
      const raw = e.dataTransfer.getData(FOOD_MIME);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (typeof data.foodId === 'string' && typeof data.grams === 'number') {
        onChange([...items, { foodId: data.foodId, grams: data.grams }]);
      }
    } catch {
      // ignore malformed payload
    }
  };

  return (
    <section
      onDragEnter={onDragEnter}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={`flex flex-col rounded-xl border bg-white dark:bg-slate-800 p-4 shadow-sm transition ${
        isDragOver
          ? 'border-blue-500 ring-2 ring-blue-500'
          : 'border-slate-200 dark:border-slate-700'
      }`}
    >
      <header className="mb-3 flex items-baseline justify-between">
        <h3 className="text-base font-semibold">
          <span className="ml-2">{emoji}</span>
          {title}
        </h3>
        <span className="text-xs text-slate-500 tabular-nums">
          {Math.round(totals.calories)} קק"ל
        </span>
      </header>

      <ul className="mb-3 flex-1 space-y-2">
        {items.length === 0 && (
          <li className="text-sm text-slate-500 dark:text-slate-400">
            לא נוספו מאכלים. גרור לכאן מאכל מהרשימה או השתמש בחיפוש למטה.
          </li>
        )}
        {items.map((item, idx) => {
          const food = foodById[item.foodId];
          if (!food) return null;
          return (
            <li
              key={`${item.foodId}-${idx}`}
              className="flex items-center gap-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2 py-1.5 text-sm"
            >
              <span className="flex-1 truncate">{food.nameHe}</span>
              <input
                type="number"
                min={0}
                value={item.grams}
                onChange={(e) => updateGrams(idx, Number(e.target.value))}
                className="w-16 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-1.5 py-0.5 text-left tabular-nums"
              />
              <span className="text-xs text-slate-500">ג</span>
              <button
                type="button"
                onClick={() => remove(idx)}
                aria-label="הסר"
                className="text-slate-400 hover:text-red-500"
              >
                ✕
              </button>
            </li>
          );
        })}
      </ul>

      <FoodPicker
        onSelect={(food) => onChange([...items, { foodId: food.id, grams: food.defaultGrams }])}
        placeholder="+ הוסף מאכל"
      />
    </section>
  );
}
