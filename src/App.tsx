import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArmyDeploymentSection } from './components/ArmyDeploymentSection';
import { Footer } from './components/Footer';
import { Header, type ThemeMode } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HighCommandSection } from './components/HighCommandSection';
import { LoreArchiveSection } from './components/LoreArchiveSection';
import { RanksSection } from './components/RanksSection';
import { SubfactionsSection } from './components/SubfactionsSection';
import {
  INITIAL_DEPLOYMENTS,
  INITIAL_HIGH_COMMAND_CARDS,
  INITIAL_LORE_FILES,
  type ArmyDeploymentRecord,
  type HighCommandCard,
  type LoreFile,
} from './data/factionData';

const THEME_STORAGE_KEY = 'nsra-theme-mode';
const LORE_STORAGE_KEY = 'nsra-lore-archive-v2';
const HIGH_COMMAND_STORAGE_KEY = 'nsra-high-command-v1';
const DEPLOYMENT_STORAGE_KEY = 'nsra-deployments-v1';

function getInitialThemeMode(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light' || saved === 'system') {
      return saved;
    }
  } catch {
    // Ignore storage restrictions
  }
  return 'system';
}

function loadFromStorage<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Ignore malformed localStorage
  }
  return fallback;
}

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialThemeMode);
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : true
  );

  const [highCommandCards, setHighCommandCards] = useState<HighCommandCard[]>(() =>
    loadFromStorage(HIGH_COMMAND_STORAGE_KEY, INITIAL_HIGH_COMMAND_CARDS)
  );
  const [deployments, setDeployments] = useState<ArmyDeploymentRecord[]>(() =>
    loadFromStorage(DEPLOYMENT_STORAGE_KEY, INITIAL_DEPLOYMENTS)
  );
  const [loreFiles, setLoreFiles] = useState<LoreFile[]>(() =>
    loadFromStorage(LORE_STORAGE_KEY, INITIAL_LORE_FILES)
  );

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

  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage errors
    }
  }, [themeMode, resolvedTheme]);

  useEffect(() => {
    try {
      localStorage.setItem(HIGH_COMMAND_STORAGE_KEY, JSON.stringify(highCommandCards));
    } catch {
      // Ignore storage errors
    }
  }, [highCommandCards]);

  useEffect(() => {
    try {
      localStorage.setItem(DEPLOYMENT_STORAGE_KEY, JSON.stringify(deployments));
    } catch {
      // Ignore storage errors
    }
  }, [deployments]);

  useEffect(() => {
    try {
      localStorage.setItem(LORE_STORAGE_KEY, JSON.stringify(loreFiles));
    } catch {
      // Ignore storage errors
    }
  }, [loreFiles]);

  const handleToggleTheme = () => {
    setThemeMode(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  // High command handlers
  const handleSaveHighCommand = (updated: HighCommandCard) => {
    setHighCommandCards((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };
  const handleAddHighCommand = (created: HighCommandCard) => {
    setHighCommandCards((prev) => [...prev, created]);
  };
  const handleResetHighCommand = (id: string) => {
    const orig = INITIAL_HIGH_COMMAND_CARDS.find((c) => c.id === id);
    if (!orig) return;
    setHighCommandCards((prev) => prev.map((c) => (c.id === id ? orig : c)));
  };
  const handleDeleteHighCommand = (id: string) => {
    setHighCommandCards((prev) => prev.filter((c) => c.id !== id));
  };

  // Deployment handlers
  const handleSaveDeployment = (updated: ArmyDeploymentRecord) => {
    setDeployments((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  };
  const handleAddDeployment = (created: ArmyDeploymentRecord) => {
    setDeployments((prev) => [created, ...prev]);
  };
  const handleResetDeployment = (id: string) => {
    const orig = INITIAL_DEPLOYMENTS.find((r) => r.id === id);
    if (!orig) return;
    setDeployments((prev) => prev.map((r) => (r.id === id ? orig : r)));
  };
  const handleDeleteDeployment = (id: string) => {
    setDeployments((prev) => prev.filter((r) => r.id !== id));
  };

  // Lore handlers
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
        <HighCommandSection
          cards={highCommandCards}
          onSaveCard={handleSaveHighCommand}
          onAddCard={handleAddHighCommand}
          onResetCard={handleResetHighCommand}
          onDeleteCard={handleDeleteHighCommand}
        />
        <SubfactionsSection />
        <ArmyDeploymentSection
          records={deployments}
          onSaveRecord={handleSaveDeployment}
          onAddRecord={handleAddDeployment}
          onResetRecord={handleResetDeployment}
          onDeleteRecord={handleDeleteDeployment}
        />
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
