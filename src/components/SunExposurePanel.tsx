import { SUN_VITAMIN_D_DAILY_CAP, vitaminDFromSun } from '../lib/nutrition';

interface Props {
  minutes: number;
  onChange: (m: number) => void;
}

export function SunExposurePanel({ minutes, onChange }: Props) {
  const vitD = vitaminDFromSun(minutes);

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 className="text-lg font-semibold">
          <span className="ml-2">🌞</span>חשיפה לשמש
        </h2>
        <label className="flex items-center gap-2 text-sm">
          <span className="text-slate-600 dark:text-slate-400">דקות בשמש היום:</span>
          <input
            type="number"
            min={0}
            max={1440}
            value={minutes}
            onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
            className="w-20 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-sm tabular-nums focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </label>
        <span className="text-sm text-slate-600 dark:text-slate-400">
          תרומה לוויטמין D:{' '}
          <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {vitD.toFixed(0)}
          </span>{' '}
          מק"ג
        </span>
        <span className="text-xs text-slate-500">
          (~1 מק"ג לדקה, עד {SUN_VITAMIN_D_DAILY_CAP} מק"ג ליום)
        </span>
      </div>
    </section>
  );
}
