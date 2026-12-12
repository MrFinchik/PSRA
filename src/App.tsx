import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArmyDeploymentSection } from './components/ArmyDeploymentSection';
import { BattalionsSection } from './components/BattalionsSection';
import { ConstitutionModal } from './components/ConstitutionModal';
import { Footer } from './components/Footer';
import { Header, type ThemeMode } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HighCommandSection } from './components/HighCommandSection';
import { RanksSection } from './components/RanksSection';
import { SubfactionsSection } from './components/SubfactionsSection';
import {
  INITIAL_DEPLOYMENTS,
  INITIAL_HIGH_COMMAND_CARDS,
  type ArmyDeploymentRecord,
  type HighCommandCard,
} from './data/factionData';

const THEME_STORAGE_KEY = 'nsra-theme-mode';
const HIGH_COMMAND_STORAGE_KEY = 'nsra-high-command-v2';
const CC_MEMBERS_STORAGE_KEY = 'nsra-cc-members-v1';
const DEPLOYMENT_STORAGE_KEY = 'nsra-deployments-v2';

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

function loadArrayFromStorage<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T[];
    if (Array.isArray(parsed)) {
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
  const [constitutionOpen, setConstitutionOpen] = useState(false);

  const [highCommandCards, setHighCommandCards] = useState<HighCommandCard[]>(() => {
    const loaded = loadArrayFromStorage(HIGH_COMMAND_STORAGE_KEY, INITIAL_HIGH_COMMAND_CARDS);
    return loaded.length > 0 ? loaded : INITIAL_HIGH_COMMAND_CARDS;
  });

  const [ccMembers, setCcMembers] = useState<string[]>(() =>
    loadArrayFromStorage<string>(CC_MEMBERS_STORAGE_KEY, [])
  );

  const [deployments, setDeployments] = useState<ArmyDeploymentRecord[]>(() => {
    const loaded = loadArrayFromStorage(DEPLOYMENT_STORAGE_KEY, INITIAL_DEPLOYMENTS);
    return loaded.length > 0 ? loaded : INITIAL_DEPLOYMENTS;
  });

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
      localStorage.setItem(CC_MEMBERS_STORAGE_KEY, JSON.stringify(ccMembers));
    } catch {
      // Ignore storage errors
    }
  }, [ccMembers]);

  useEffect(() => {
    try {
      localStorage.setItem(DEPLOYMENT_STORAGE_KEY, JSON.stringify(deployments));
    } catch {
      // Ignore storage errors
    }
  }, [deployments]);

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

  // Central Committee roster handlers
  const handleAddCcMember = (name: string) => {
    setCcMembers((prev) => [...prev, name]);
  };
  const handleRemoveCcMember = (index: number) => {
    setCcMembers((prev) => prev.filter((_, idx) => idx !== index));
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

  return (
    <div className="min-h-screen flex flex-col bg-[var(--canvas)] text-[var(--ink)] archive-grain">
      <Header resolvedTheme={resolvedTheme} onToggleTheme={handleToggleTheme} />

      <main className="flex-1">
        <HeroSection
          themeMode={themeMode}
          onChangeThemeMode={setThemeMode}
          onOpenConstitution={() => setConstitutionOpen(true)}
        />
        <AboutSection onOpenConstitution={() => setConstitutionOpen(true)} />
        <RanksSection />
        <HighCommandSection
          cards={highCommandCards}
          ccMembers={ccMembers}
          onSaveCard={handleSaveHighCommand}
          onAddCard={handleAddHighCommand}
          onResetCard={handleResetHighCommand}
          onDeleteCard={handleDeleteHighCommand}
          onAddCcMember={handleAddCcMember}
          onRemoveCcMember={handleRemoveCcMember}
        />
        <SubfactionsSection />
        <BattalionsSection />
        <ArmyDeploymentSection
          records={deployments}
          onSaveRecord={handleSaveDeployment}
          onAddRecord={handleAddDeployment}
          onResetRecord={handleResetDeployment}
          onDeleteRecord={handleDeleteDeployment}
        />
      </main>

      <Footer onOpenConstitution={() => setConstitutionOpen(true)} />

      <ConstitutionModal
        isOpen={constitutionOpen}
        onClose={() => setConstitutionOpen(false)}
      />
    </div>
  );
}
