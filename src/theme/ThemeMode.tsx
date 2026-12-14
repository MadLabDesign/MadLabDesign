import React, {
  createContext,
  FunctionComponent,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

export type Mode = 'night' | 'day';

const STORAGE_KEY = 'madlab-theme';
const META_COLOURS: Record<Mode, string> = { night: '#000000', day: '#ffffff' };

interface ThemeModeValue {
  mode: Mode;
  setMode: (mode: Mode) => void;
  toggle: () => void;
}

const ThemeModeContext = createContext<ThemeModeValue>({
  mode: 'night',
  setMode: () => undefined,
  toggle: () => undefined,
});

const readMode = (): Mode =>
  document.documentElement.getAttribute('data-theme') === 'day'
    ? 'day'
    : 'night';

/**
 * Day / Night mode. The colours themselves live in theme/themes.css; this just
 * flips the data-theme attribute on <html> and remembers the choice.
 * public/theme-init.js applies the saved mode before the first paint.
 */
export const ThemeModeProvider: FunctionComponent = ({ children }) => {
  const [mode, setModeState] = useState<Mode>(readMode);

  const setMode = useCallback((next: Mode) => {
    const root = document.documentElement;
    root.classList.add('theme-fade');
    window.setTimeout(() => root.classList.remove('theme-fade'), 500);
    setModeState(next);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'day') root.setAttribute('data-theme', 'day');
    else root.removeAttribute('data-theme');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', META_COLOURS[mode]);
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch (error) {
      /* private mode: the choice just won't be remembered */
    }
  }, [mode]);

  const toggle = useCallback(() => setMode(mode === 'day' ? 'night' : 'day'), [
    mode,
    setMode,
  ]);

  return (
    <ThemeModeContext.Provider value={{ mode, setMode, toggle }}>
      {children}
    </ThemeModeContext.Provider>
  );
};

export const useThemeMode = () => useContext(ThemeModeContext);
