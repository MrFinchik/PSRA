import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BattalionsSection } from './components/BattalionsSection';
import { ConstitutionModal } from './components/ConstitutionModal';
import { Footer } from './components/Footer';
import { Header, type ThemeMode } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HighCommandSection } from './components/HighCommandSection';
import { KeyBattlesSection } from './components/KeyBattlesSection';
import { RanksSection } from './components/RanksSection';
import { SubfactionsSection } from './components/SubfactionsSection';
import { WarMapSection } from './components/WarMapSection';
import { TRANSLATIONS, type Language, type UiStyle } from './data/i18n';

const THEME_STORAGE_KEY = 'nsra-theme-mode';
const LANGUAGE_STORAGE_KEY = 'nsra-language';
const UI_STYLE_STORAGE_KEY = 'nsra-ui-style';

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

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'ru' || saved === 'en' || saved === 'ua') {
      return saved;
    }
  } catch {
    // Ignore storage restrictions
  }
  return 'ru';
}

function getInitialUiStyle(): UiStyle {
  try {
    const saved = localStorage.getItem(UI_STYLE_STORAGE_KEY);
    if (saved === 'archive' || saved === 'windows' || saved === 'modern') {
      return saved;
    }
  } catch {
    // Ignore storage restrictions
  }
  return 'archive';
}

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialThemeMode);
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [uiStyle, setUiStyle] = useState<UiStyle>(getInitialUiStyle);
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : true
  );
  const [constitutionOpen, setConstitutionOpen] = useState(false);

  const t = TRANSLATIONS[language];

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
    document.documentElement.lang = language === 'ua' ? 'uk' : language;
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    document.documentElement.setAttribute('data-style', uiStyle);
    try {
      localStorage.setItem(UI_STYLE_STORAGE_KEY, uiStyle);
    } catch {
      // Ignore storage errors
    }
  }, [uiStyle]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--canvas)] text-[var(--ink)] archive-grain">
      <Header
        language={language}
        onChangeLanguage={setLanguage}
        themeMode={themeMode}
        onChangeThemeMode={setThemeMode}
        uiStyle={uiStyle}
        onChangeUiStyle={setUiStyle}
        t={t.nav}
        settingsT={t.settings}
      />

      <main className="flex-1">
        <HeroSection onOpenConstitution={() => setConstitutionOpen(true)} t={t.hero} />
        <AboutSection onOpenConstitution={() => setConstitutionOpen(true)} t={t.about} />
        <RanksSection t={t.ranks} />
        <HighCommandSection t={t.command} />
        <SubfactionsSection t={t.subfactions} />
        <BattalionsSection t={t.battalions} />
        <KeyBattlesSection t={t.battles} />
        <WarMapSection language={language} t={t.warMap} />
      </main>

      <Footer onOpenConstitution={() => setConstitutionOpen(true)} t={t.footer} navT={t.nav} />

      <ConstitutionModal
        isOpen={constitutionOpen}
        onClose={() => setConstitutionOpen(false)}
        t={t.constitution}
      />
    </div>
  );
}
