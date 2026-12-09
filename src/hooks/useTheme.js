import { useCallback, useState } from 'react';

const read = () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

/** Light/dark theme stored on <html data-theme> and in localStorage. The initial value is set inline in index.html. */
export default function useTheme() {
  const [theme, setTheme] = useState(read);

  const apply = useCallback((next) => {
    const root = document.documentElement;
    root.classList.add('theme-switching');
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable: theme still works for this visit */
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#171725' : '#F7F7FB');
    window.setTimeout(() => root.classList.remove('theme-switching'), 650);
    setTheme(next);
  }, []);

  const toggle = useCallback(() => apply(read() === 'dark' ? 'light' : 'dark'), [apply]);

  return { theme, toggle, isDark: theme === 'dark' };
}
