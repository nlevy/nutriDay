import { calculateBMI } from '../lib/nutrition';
import type { ActivityLevel, Gender, UserProfile } from '../types';

interface Props {
  profile: UserProfile;
  onChange: (p: UserProfile) => void;
}

const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: 'יושבני (מעט/ללא פעילות)',
  light: 'קל (פעילות 1-3 ימים בשבוע)',
  moderate: 'בינוני (פעילות 3-5 ימים)',
  active: 'פעיל (פעילות 6-7 ימים)',
};

export function ProfileForm({ profile, onChange }: Props) {
  const update = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
    onChange({ ...profile, [key]: value });
  };

  const bmi = calculateBMI(profile.weightKg, profile.heightCm);

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm">
      <h2 className="mb-3 text-lg font-semibold">פרופיל אישי</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Field label="גיל">
          <input
            type="number"
            min={1}
            max={120}
            value={profile.age}
            onChange={(e) => update('age', Number(e.target.value))}
            className={inputCls}
          />
        </Field>
        <Field label='משקל (ק"ג)'>
          <input
            type="number"
            min={1}
            max={400}
            value={profile.weightKg}
            onChange={(e) => update('weightKg', Number(e.target.value))}
            className={inputCls}
          />
        </Field>
        <Field label='גובה (ס"מ)'>
          <input
            type="number"
            min={50}
            max={250}
            value={profile.heightCm}
            onChange={(e) => update('heightCm', Number(e.target.value))}
            className={inputCls}
          />
        </Field>
        <Field label="BMI">
          <div className="px-2 py-1.5 text-sm">
            <span className="font-semibold tabular-nums">
              {bmi > 0 ? bmi.toFixed(1) : '—'}
            </span>
          </div>
        </Field>
        <Field label="מין">
          <select
            value={profile.gender}
            onChange={(e) => update('gender', e.target.value as Gender)}
            className={inputCls}
          >
            <option value="male">זכר</option>
            <option value="female">נקבה</option>
          </select>
        </Field>
        <Field label="רמת פעילות">
          <select
            value={profile.activityLevel}
            onChange={(e) => update('activityLevel', e.target.value as ActivityLevel)}
            className={inputCls}
          >
            {(Object.keys(ACTIVITY_LABELS) as ActivityLevel[]).map((k) => (
              <option key={k} value={k}>{ACTIVITY_LABELS[k]}</option>
            ))}
          </select>
        </Field>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-slate-600 dark:text-slate-400">{label}</span>
      {children}
    </label>
  );
}

const inputCls =
  'rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500';
