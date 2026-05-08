import { recommendedSleepRange, statusToColorClasses, type NutrientStatus } from '../lib/nutrition';

interface Props {
  hours: number;
  age: number;
  onChange: (h: number) => void;
}

function sleepStatus(hours: number, min: number, max: number): NutrientStatus {
  if (hours <= 0) return 'low';
  if (hours < min - 1) return 'low';
  if (hours < min) return 'mid-low';
  if (hours <= max) return 'good';
  return 'high';
}

function sleepLabel(hours: number, min: number, max: number): string {
  if (hours <= 0) return 'לא הוזן';
  if (hours < min - 1) return 'מעט מאוד שינה';
  if (hours < min) return 'מתחת לטווח המומלץ';
  if (hours <= max) return 'בטווח המומלץ';
  return 'מעל הטווח המומלץ';
}

export function SleepPanel({ hours, age, onChange }: Props) {
  const { min, max } = recommendedSleepRange(age);
  const status = sleepStatus(hours, min, max);
  const colorClass = statusToColorClasses(status);
  const label = sleepLabel(hours, min, max);

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 className="text-lg font-semibold">
          <span className="ml-2">😴</span>שעות שינה
        </h2>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="number"
            min={0}
            max={24}
            step={0.5}
            value={hours}
            onChange={(e) => onChange(Math.max(0, Math.min(24, Number(e.target.value) || 0)))}
            className="w-20 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-sm tabular-nums focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <span className="text-xs text-slate-500">שעות</span>
        </label>
        <span className="flex items-center gap-1.5 text-sm">
          <span className={`inline-block h-2.5 w-2.5 rounded-full ${colorClass}`} aria-hidden />
          <span className="text-slate-600 dark:text-slate-400">{label}</span>
        </span>
        <span className="text-xs text-slate-500">
          (טווח מומלץ לגיל {age}: {min}-{max} שעות)
        </span>
      </div>
    </section>
  );
}
