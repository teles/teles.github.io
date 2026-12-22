/** Light and dark theme. The first paint is handled by an inline script in the layout. */
export type Theme = 'light' | 'dark';

const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const system = window.matchMedia('(prefers-color-scheme: dark)');

function stored(): Theme | null {
  try {
    const value = localStorage.getItem('theme');
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

export function currentTheme(): Theme {
  return root.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function setTheme(theme: Theme, remember = true) {
  root.dataset.theme = theme;
  if (remember) {
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Private mode: the choice lasts for this page only.
    }
  }
  button?.setAttribute('aria-label', theme === 'dark' ? 'Switch to the light theme' : 'Switch to the dark theme');
}

setTheme(currentTheme(), false);
button?.addEventListener('click', () => setTheme(currentTheme() === 'dark' ? 'light' : 'dark'));
// Follow the system until the visitor picks a theme here.
system.addEventListener('change', (event) => {
  if (!stored()) setTheme(event.matches ? 'dark' : 'light', false);
});
