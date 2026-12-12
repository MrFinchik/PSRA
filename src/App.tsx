import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { Header, type ThemeMode } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LoreArchiveSection } from './components/LoreArchiveSection';
import { RanksSection } from './components/RanksSection';
import { SubfactionsSection } from './components/SubfactionsSection';
import { INITIAL_LORE_FILES, type LoreFile } from './data/factionData';

const THEME_STORAGE_KEY = 'nsra-theme-mode';
const LORE_STORAGE_KEY = 'nsra-lore-archive-v1';

function getInitialThemeMode(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light' || saved === 'system') {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'system';
}

function getInitialLoreFiles(): LoreFile[] {
  try {
    const raw = localStorage.getItem(LORE_STORAGE_KEY);
    if (!raw) return INITIAL_LORE_FILES;
    const parsed = JSON.parse(raw) as LoreFile[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Ignore malformed local storage
  }
  return INITIAL_LORE_FILES;
}

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialThemeMode);
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : true
  );
  const [loreFiles, setLoreFiles] = useState<LoreFile[]>(getInitialLoreFiles);

  // Listen for OS/device theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      setSystemPrefersDark(event.matches);
    };
    setSystemPrefersDark(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const resolvedTheme: 'dark' | 'light' =
    themeMode === 'system' ? (systemPrefersDark ? 'dark' : 'light') : themeMode;

  // Apply .dark class to <html> and persist preference
  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage access errors
    }
  }, [themeMode, resolvedTheme]);

  // Persist local lore archive drafts
  useEffect(() => {
    try {
      localStorage.setItem(LORE_STORAGE_KEY, JSON.stringify(loreFiles));
    } catch {
      // Ignore storage access errors
    }
  }, [loreFiles]);

  const handleToggleTheme = () => {
    setThemeMode(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const handleSaveLoreFile = (updated: LoreFile) => {
    setLoreFiles((prev) => prev.map((file) => (file.id === updated.id ? updated : file)));
  };

  const handleAddLoreFile = (created: LoreFile) => {
    setLoreFiles((prev) => [...prev, created]);
  };

  const handleResetLoreFile = (id: string) => {
    const original = INITIAL_LORE_FILES.find((file) => file.id === id);
    if (!original) return;
    setLoreFiles((prev) => prev.map((file) => (file.id === id ? original : file)));
  };

  const handleDeleteLoreFile = (id: string) => {
    setLoreFiles((prev) => prev.filter((file) => file.id !== id));
  };

  const filledLoreCount = loreFiles.filter((file) => file.status === 'draft').length;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--canvas)] text-[var(--ink)] archive-grain">
      <Header resolvedTheme={resolvedTheme} onToggleTheme={handleToggleTheme} />

      <main className="flex-1">
        <HeroSection
          themeMode={themeMode}
          onChangeThemeMode={setThemeMode}
          filledLoreCount={filledLoreCount}
          totalLoreCount={loreFiles.length}
        />
        <AboutSection />
        <RanksSection />
        <SubfactionsSection />
        <LoreArchiveSection
          loreFiles={loreFiles}
          onSaveFile={handleSaveLoreFile}
          onAddFile={handleAddLoreFile}
          onResetFile={handleResetLoreFile}
          onDeleteFile={handleDeleteLoreFile}
        />
      </main>

      <Footer />
    </div>
  );
}
