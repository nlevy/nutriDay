import { foodById } from '../data/foods';
import { statusOf, statusToColorClasses, type SourceContribution } from '../lib/nutrition';

const SPECIAL_LABELS: Record<string, string> = {
  __sun__: 'חשיפה לשמש',
};

function sourceLabel(foodId: string): string {
  return SPECIAL_LABELS[foodId] ?? foodById[foodId]?.nameHe ?? foodId;
}

interface Props {
  label: string;
  actual: number;
  target: number;
  unit: string;
  isLimit?: boolean;
  sources?: SourceContribution[];
}

export function ProgressBar({ label, actual, target, unit, isLimit, sources }: Props) {
  const status = statusOf(actual, target, isLimit);
  const colorClass = statusToColorClasses(status);
  const pct = target > 0 ? Math.min(150, Math.round((actual / target) * 100)) : 0;
  const widthPct = Math.min(100, pct);
  const hasSources = sources && sources.length > 0;

  return (
    <div className="group relative space-y-1">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="tabular-nums text-slate-600 dark:text-slate-400">
          {actual.toFixed(actual < 10 ? 1 : 0)} / {target} {unit}
          <span className="mr-2 font-semibold">{pct}%</span>
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className={`h-full rounded-full transition-all ${colorClass}`}
          style={{ width: `${widthPct}%` }}
        />
      </div>
      {hasSources && (
        <div className="pointer-events-none invisible absolute start-0 top-full z-30 mt-1 w-72 rounded-md border border-slate-200 bg-white p-2 text-xs opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 dark:border-slate-600 dark:bg-slate-800">
          <div className="mb-1 font-semibold">מקורות:</div>
          <ul className="space-y-0.5">
            {sources.slice(0, 8).map((s) => {
              const sharePct = actual > 0 ? Math.round((s.amount / actual) * 100) : 0;
              return (
                <li key={s.foodId} className="flex items-baseline justify-between gap-2">
                  <span className="truncate">{sourceLabel(s.foodId)}</span>
                  <span className="tabular-nums text-slate-500 dark:text-slate-400">
                    {s.amount.toFixed(s.amount < 10 ? 1 : 0)} {unit}
                    <span className="mr-1">({sharePct}%)</span>
                  </span>
                </li>
              );
            })}
            {sources.length > 8 && (
              <li className="text-slate-500 dark:text-slate-400">ועוד {sources.length - 8}...</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
