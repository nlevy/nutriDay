import { useState } from 'react';
import { foods } from '../data/foods';
import type { Food } from '../types';

interface Props {
  onSelect: (food: Food) => void;
  excludeIds?: string[];
  placeholder?: string;
}

export function FoodPicker({ onSelect, excludeIds = [], placeholder = 'חפש מאכל...' }: Props) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);

  const matches = q.trim().length === 0
    ? []
    : foods
        .filter((f) => !excludeIds.includes(f.id))
        .filter((f) => f.nameHe.includes(q.trim()) || f.nameEn.toLowerCase().includes(q.trim().toLowerCase()))
        .slice(0, 8);

  return (
    <div className="relative">
      <input
        type="text"
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        placeholder={placeholder}
        className="w-full rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
      {open && matches.length > 0 && (
        <ul className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 shadow-lg">
          {matches.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onSelect(f);
                  setQ('');
                  setOpen(false);
                }}
                className="block w-full px-3 py-2 text-right text-sm hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                {f.nameHe}
                <span className="mr-2 text-xs text-slate-500">{f.nameEn}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
