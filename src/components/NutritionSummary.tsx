import { useMemo } from 'react';
import { computeBreakdown, statusOf } from '../lib/nutrition';
import type { Meals, NutritionFacts, NutritionTarget } from '../types';
import { ProgressBar } from './ProgressBar';

interface Props {
  totals: NutritionFacts;
  target: NutritionTarget;
  meals: Meals;
  sunVitaminD: number;
}

export function NutritionSummary({ totals, target, meals, sunVitaminD }: Props) {
  const recommendations = buildRecommendations(totals, target);
  const breakdown = useMemo(() => {
    const b = computeBreakdown(meals);
    if (sunVitaminD > 0) {
      b.vitaminD = [{ foodId: '__sun__', amount: sunVitaminD }, ...b.vitaminD]
        .sort((a, c) => c.amount - a.amount);
    }
    return b;
  }, [meals, sunVitaminD]);

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm">
      <h2 className="mb-3 text-lg font-semibold">סיכום יומי</h2>

      <div className="grid grid-cols-1 gap-x-6 gap-y-3 md:grid-cols-2">
        <ProgressBar label='קלוריות' actual={totals.calories} target={target.calories} unit='קק"ל' sources={breakdown.calories} />
        <ProgressBar label="חלבון" actual={totals.protein} target={target.protein} unit="ג" sources={breakdown.protein} />
        <ProgressBar label="פחמימות" actual={totals.carbs} target={target.carbs} unit="ג" sources={breakdown.carbs} />
        <ProgressBar label="שומן" actual={totals.fat} target={target.fat} unit="ג" sources={breakdown.fat} />
        <ProgressBar label="סיבים תזונתיים" actual={totals.fiber} target={target.fiber} unit="ג" sources={breakdown.fiber} />
        <ProgressBar label="סוכר (מקסימום)" actual={totals.sugar} target={target.sugarMax} unit="ג" isLimit sources={breakdown.sugar} />
        <ProgressBar label='נתרן (מקסימום)' actual={totals.sodium} target={target.sodiumMax} unit='מ"ג' isLimit sources={breakdown.sodium} />
        <ProgressBar label='סידן' actual={totals.calcium} target={target.calcium} unit='מ"ג' sources={breakdown.calcium} />
        <ProgressBar label='ברזל' actual={totals.iron} target={target.iron} unit='מ"ג' sources={breakdown.iron} />
        <ProgressBar label='ויטמין A' actual={totals.vitaminA} target={target.vitaminA} unit='מק"ג' sources={breakdown.vitaminA} />
        <ProgressBar label='ויטמין C' actual={totals.vitaminC} target={target.vitaminC} unit='מ"ג' sources={breakdown.vitaminC} />
        <ProgressBar label='ויטמין D' actual={totals.vitaminD} target={target.vitaminD} unit='מק"ג' sources={breakdown.vitaminD} />
        <ProgressBar label='ויטמין B12' actual={totals.vitaminB12} target={target.vitaminB12} unit='מק"ג' sources={breakdown.vitaminB12} />
      </div>

      {recommendations.length > 0 && (
        <div className="mt-4 rounded-md border border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-900/20 p-3">
          <h3 className="mb-2 text-sm font-semibold">המלצות</h3>
          <ul className="list-disc space-y-1 pr-5 text-sm">
            {recommendations.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function buildRecommendations(totals: NutritionFacts, target: NutritionTarget): string[] {
  const recs: string[] = [];
  const lowMessages: Record<string, string> = {
    protein: 'חסר חלבון - הוסף ביצים, עוף, דג, יוגורט או קטניות',
    fiber: 'חסרים סיבים - הוסף ירקות, פירות או דגנים מלאים',
    calcium: 'חסר סידן - הוסף חלב, יוגורט, גבינה או טחינה',
    iron: 'חסר ברזל - הוסף בקר, קטניות, פטרוזיליה או טחינה',
    vitaminA: 'חסר ויטמין A - הוסף גזר, בטטה או ירקות עליים',
    vitaminC: 'חסר ויטמין C - הוסף פלפל אדום, לימון או ברוקולי',
    vitaminD: 'חסר ויטמין D - הוסף סלמון, חלב מועשר או חשיפה לשמש',
    vitaminB12: 'חסר ויטמין B12 - הוסף בשר, דגים או מוצרי חלב',
  };

  const checks: Array<[keyof NutritionFacts, number, string]> = [
    ['protein', target.protein, lowMessages.protein],
    ['fiber', target.fiber, lowMessages.fiber],
    ['calcium', target.calcium, lowMessages.calcium],
    ['iron', target.iron, lowMessages.iron],
    ['vitaminA', target.vitaminA, lowMessages.vitaminA],
    ['vitaminC', target.vitaminC, lowMessages.vitaminC],
    ['vitaminD', target.vitaminD, lowMessages.vitaminD],
    ['vitaminB12', target.vitaminB12, lowMessages.vitaminB12],
  ];

  for (const [key, tgt, msg] of checks) {
    if (statusOf(totals[key], tgt) === 'low') recs.push(msg);
  }

  if (statusOf(totals.sodium, target.sodiumMax, true) === 'high') {
    recs.push('צריכת נתרן גבוהה - הפחת אוכל מעובד וחטיפים מלוחים');
  }
  if (statusOf(totals.sugar, target.sugarMax, true) === 'high') {
    recs.push('צריכת סוכר גבוהה - הפחת ממתקים ומשקאות ממותקים');
  }

  return recs;
}
