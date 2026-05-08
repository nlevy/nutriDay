import { useTheme } from '../hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="החלף ערכת נושא"
      className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-3 py-1.5 text-sm transition-colors"
    >
      {theme === 'dark' ? '☀️ בהיר' : '🌙 כהה'}
    </button>
  );
}
