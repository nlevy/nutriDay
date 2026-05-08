import { statusOf, statusToColorClasses } from '../lib/nutrition';

interface Props {
  ml: number;
  targetMl: number;
  onChange: (ml: number) => void;
}

const QUICK_BUTTONS = [
  { label: 'כוס (200)', delta: 200 },
  { label: 'בקבוק (500)', delta: 500 },
];

export function WaterPanel({ ml, targetMl, onChange }: Props) {
  const status = statusOf(ml, targetMl);
  const colorClass = statusToColorClasses(status);
  const pct = targetMl > 0 ? Math.min(150, Math.round((ml / targetMl) * 100)) : 0;
  const widthPct = Math.min(100, pct);
  const adjust = (delta: number) => onChange(Math.max(0, ml + delta));

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm">
      <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 className="text-lg font-semibold">
          <span className="ml-2">💧</span>שתיית מים
        </h2>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            max={10000}
            step={50}
            value={ml}
            onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
            className="w-24 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-sm tabular-nums focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <span className="text-xs text-slate-500">מ"ל</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_BUTTONS.map((b) => (
            <button
              key={b.delta}
              type="button"
              onClick={() => adjust(b.delta)}
              className="rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-xs hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              + {b.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => adjust(-200)}
            className="rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-xs hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            − 200
          </button>
        </div>
      </div>
      <div className="space-y-1">
        <div className="flex items-baseline justify-between text-sm">
          <span className="text-slate-600 dark:text-slate-400">יעד יומי</span>
          <span className="tabular-nums text-slate-600 dark:text-slate-400">
            {ml} / {targetMl} מ"ל
            <span className="mr-2 font-semibold">{pct}%</span>
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
          <div className={`h-full rounded-full transition-all ${colorClass}`} style={{ width: `${widthPct}%` }} />
        </div>
      </div>
    </section>
  );
}
