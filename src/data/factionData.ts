import heroFormationImg from '../assets/images/hero_nsra_formation.jpg';
import peoplesArmyImg from '../assets/images/subfaction_peoples_army_1797098808795.jpg';
import sovietContingentImg from '../assets/images/subfaction_soviet_contingent_1797102654597.jpg';
import navalFleetImg from '../assets/images/subfaction_naval_fleet_1797102652613.jpg';
import deploymentOpsImg from '../assets/images/deployment_albania_ops_1797102654733.jpg';
import mapFw2Img from '../assets/images/map_fw2.png';
import mapFw3BlankImg from '../assets/images/map_fw3_blank.png';
import { OFFICIAL_LINKS } from './constitutionData';

export type RankCategory = 'all' | 'enlisted' | 'nco' | 'warrant' | 'officer' | 'command';

export interface RankInsignia {
  bars: number;
  stars: number;
  stripe: 'none' | 'thin' | 'double' | 'wreath' | 'cadet' | 'armyGeneral';
}

export interface FactionRank {
  id: string;
  tier: number;
  title: string;
  albanianTitle: string;
  category: Exclude<RankCategory, 'all'>;
  insignia: RankInsignia;
}

export type NavalRankGroup =
  | 'all'
  | 'enlisted'
  | 'warrant'
  | 'junior'
  | 'senior'
  | 'flag';

export interface NavalRank {
  id: string;
  tier: number;
  navalTitle: string;
  shortTitle: string;
  armyEquivalent: string;
  group: Exclude<NavalRankGroup, 'all'>;
  insignia: RankInsignia;
}

export interface HighCommandCard {
  id: string;
  cardNumber: string;
  office: string;
  department: string;
  holderName: string;
  rankTitle: string;
  status: 'vacant' | 'assigned';
  clearance: string;
  responsibilities: string;
  notes: string;
  isCustom?: boolean;
}

export interface MilitaryUnitDossier {
  id: string;
  fileNumber: string;
  code: string;
  name: string;
  albanianName: string;
  motto?: string;
  classification: string;
  roleLabel: string;
  gamePlatform: string;
  discordUrl: string;
  discordLabel: string;
  unitKind: 'main' | 'subfaction';
  draftNotice?: string;
  image: string;
  imageCaption: string;
  summary: string;
  description: string;
  highlights?: string[];
  tasks: string[];
  subordination: string;
  entryNotes: string;
  headquarters: string;
}

export type BattalionCategory = 'all' | 'combat' | 'special' | 'training_penal';

export interface BattalionRecord {
  id: string;
  code: string;
  numberLabel: string;
  name: string;
  codename?: string;
  primaryRole: string;
  category: Exclude<BattalionCategory, 'all'>;
  categoryLabel: string;
  commander?: string;
  classification: string;
  summary: string;
  tasks: string[];
  subordination: string;
}

export type BattleCategory = 'defense' | 'offensive' | 'joint';

export interface KeyBattleRecord {
  id: string;
  code: string;
  date: string;
  title: string;
  category: BattleCategory;
  location: string;
  units: string[];
  outcome: string;
  summary: string;
  report: string;
}

export interface WarMapMarker {
  id: string;
  label: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  tone: 'pact' | 'frontline' | 'naval';
  status: string;
  forces: string;
  description: string;
}

export const HERO_MEDIA = {
  image: heroFormationImg,
  alt: 'Архивный снимок построения личного состава фракции НСРА на фоне военной техники',
};

export const DEPLOYMENT_MEDIA = {
  image: deploymentOpsImg,
  caption: 'Фотоархив № 09 · Горный узел связи и передовые позиции обороны, Албания',
  alt: 'Архивная черно-белая фотография горных укреплений и полевой радиомачты в туманной долине Албании',
};

// Ground ranks ordered lowest (tier 1) -> highest (tier 21)
export const FACTION_RANKS: FactionRank[] = [
  {
    id: 'rank-01',
    tier: 1,
    title: 'Учебный центр',
    albanianTitle: 'Qendra Stërvitore',
    category: 'enlisted',
    insignia: { bars: 0, stars: 0, stripe: 'none' },
  },
  {
    id: 'rank-02',
    tier: 2,
    title: 'Рядовой',
    albanianTitle: 'Ushtar',
    category: 'enlisted',
    insignia: { bars: 1, stars: 0, stripe: 'none' },
  },
  {
    id: 'rank-03',
    tier: 3,
    title: 'Ефрейтор',
    albanianTitle: 'Ushtar i Parë',
    category: 'enlisted',
    insignia: { bars: 2, stars: 0, stripe: 'none' },
  },
  {
    id: 'rank-04',
    tier: 4,
    title: 'Младший сержант',
    albanianTitle: 'Tetar',
    category: 'nco',
    insignia: { bars: 2, stars: 0, stripe: 'thin' },
  },
  {
    id: 'rank-05',
    tier: 5,
    title: 'Сержант',
    albanianTitle: 'Rreshter',
    category: 'nco',
    insignia: { bars: 3, stars: 0, stripe: 'thin' },
  },
  {
    id: 'rank-06',
    tier: 6,
    title: 'Старший сержант',
    albanianTitle: 'Rreshter i Parë',
    category: 'nco',
    insignia: { bars: 3, stars: 0, stripe: 'double' },
  },
  {
    id: 'rank-07',
    tier: 7,
    title: 'Старшина',
    albanianTitle: 'Kapter',
    category: 'nco',
    insignia: { bars: 4, stars: 0, stripe: 'thin' },
  },
  {
    id: 'rank-08',
    tier: 8,
    title: 'Прапорщик',
    albanianTitle: 'Nënoficer i Parë',
    category: 'warrant',
    insignia: { bars: 0, stars: 2, stripe: 'none' },
  },
  {
    id: 'rank-09',
    tier: 9,
    title: 'Старший прапорщик',
    albanianTitle: 'Nënoficer i Lartë',
    category: 'warrant',
    insignia: { bars: 0, stars: 3, stripe: 'none' },
  },
  {
    id: 'rank-10',
    tier: 10,
    title: 'Курсант (Офицерское училище)',
    albanianTitle: 'Kursant i Shkollës së Oficerëve',
    category: 'warrant',
    insignia: { bars: 0, stars: 0, stripe: 'cadet' },
  },
  {
    id: 'rank-11',
    tier: 11,
    title: 'Младший лейтенант',
    albanianTitle: 'Nëntoger',
    category: 'officer',
    insignia: { bars: 0, stars: 1, stripe: 'thin' },
  },
  {
    id: 'rank-12',
    tier: 12,
    title: 'Лейтенант',
    albanianTitle: 'Toger',
    category: 'officer',
    insignia: { bars: 0, stars: 2, stripe: 'thin' },
  },
  {
    id: 'rank-13',
    tier: 13,
    title: 'Старший лейтенант',
    albanianTitle: 'Toger i Parë',
    category: 'officer',
    insignia: { bars: 0, stars: 3, stripe: 'thin' },
  },
  {
    id: 'rank-14',
    tier: 14,
    title: 'Капитан',
    albanianTitle: 'Kapiten',
    category: 'officer',
    insignia: { bars: 0, stars: 4, stripe: 'thin' },
  },
  {
    id: 'rank-15',
    tier: 15,
    title: 'Майор',
    albanianTitle: 'Major',
    category: 'officer',
    insignia: { bars: 0, stars: 1, stripe: 'double' },
  },
  {
    id: 'rank-16',
    tier: 16,
    title: 'Подполковник',
    albanianTitle: 'Nënkolonel',
    category: 'officer',
    insignia: { bars: 0, stars: 2, stripe: 'double' },
  },
  {
    id: 'rank-17',
    tier: 17,
    title: 'Полковник',
    albanianTitle: 'Kolonel',
    category: 'officer',
    insignia: { bars: 0, stars: 3, stripe: 'double' },
  },
  {
    id: 'rank-18',
    tier: 18,
    title: 'Генерал-майор',
    albanianTitle: 'Gjeneralmajor',
    category: 'command',
    insignia: { bars: 0, stars: 1, stripe: 'wreath' },
  },
  {
    id: 'rank-19',
    tier: 19,
    title: 'Генерал-лейтенант',
    albanianTitle: 'Gjenerallejtënant',
    category: 'command',
    insignia: { bars: 0, stars: 2, stripe: 'wreath' },
  },
  {
    id: 'rank-20',
    tier: 20,
    title: 'Генерал-полковник',
    albanianTitle: 'Gjeneralkolonel',
    category: 'command',
    insignia: { bars: 0, stars: 3, stripe: 'wreath' },
  },
  {
    id: 'rank-21',
    tier: 21,
    title: 'Генерал Армии',
    albanianTitle: 'Gjeneral i Armatës',
    category: 'command',
    insignia: { bars: 0, stars: 4, stripe: 'armyGeneral' },
  },
];

// Naval ranks ordered lowest (Матрос, tier 1) -> highest (Адмирал флота, tier 17)
export const NAVAL_RANKS: NavalRank[] = [
  {
    id: 'vmf-01',
    tier: 1,
    navalTitle: 'Матрос',
    shortTitle: 'матрос',
    armyEquivalent: 'Рядовой',
    group: 'enlisted',
    insignia: { bars: 1, stars: 0, stripe: 'none' },
  },
  {
    id: 'vmf-02',
    tier: 2,
    navalTitle: 'Старший матрос',
    shortTitle: 'ст. матрос',
    armyEquivalent: 'Ефрейтор',
    group: 'enlisted',
    insignia: { bars: 2, stars: 0, stripe: 'none' },
  },
  {
    id: 'vmf-03',
    tier: 3,
    navalTitle: 'Старшина 2-й статьи',
    shortTitle: 'старшина 2 ст.',
    armyEquivalent: 'Младший сержант',
    group: 'warrant',
    insignia: { bars: 2, stars: 0, stripe: 'thin' },
  },
  {
    id: 'vmf-04',
    tier: 4,
    navalTitle: 'Старшина 1-й статьи',
    shortTitle: 'старшина 1 ст.',
    armyEquivalent: 'Сержант',
    group: 'warrant',
    insignia: { bars: 3, stars: 0, stripe: 'thin' },
  },
  {
    id: 'vmf-05',
    tier: 5,
    navalTitle: 'Главный старшина',
    shortTitle: 'гл. старшина',
    armyEquivalent: 'Старший сержант',
    group: 'warrant',
    insignia: { bars: 3, stars: 0, stripe: 'double' },
  },
  {
    id: 'vmf-06',
    tier: 6,
    navalTitle: 'Главный корабельный старшина',
    shortTitle: 'гл. кор. старшина',
    armyEquivalent: 'Старшина',
    group: 'warrant',
    insignia: { bars: 4, stars: 0, stripe: 'thin' },
  },
  {
    id: 'vmf-07',
    tier: 7,
    navalTitle: 'Мичман',
    shortTitle: 'мичман',
    armyEquivalent: 'Прапорщик',
    group: 'warrant',
    insignia: { bars: 0, stars: 2, stripe: 'none' },
  },
  {
    id: 'vmf-08',
    tier: 8,
    navalTitle: 'Старший мичман',
    shortTitle: 'ст. мичман',
    armyEquivalent: 'Старший прапорщик',
    group: 'warrant',
    insignia: { bars: 0, stars: 3, stripe: 'none' },
  },
  {
    id: 'vmf-09',
    tier: 9,
    navalTitle: 'Лейтенант',
    shortTitle: 'лейтенант',
    armyEquivalent: 'Младший лейтенант',
    group: 'junior',
    insignia: { bars: 0, stars: 1, stripe: 'thin' },
  },
  {
    id: 'vmf-10',
    tier: 10,
    navalTitle: 'Старший лейтенант',
    shortTitle: 'ст. лейтенант',
    armyEquivalent: 'Лейтенант',
    group: 'junior',
    insignia: { bars: 0, stars: 2, stripe: 'thin' },
  },
  {
    id: 'vmf-11',
    tier: 11,
    navalTitle: 'Капитан-лейтенант',
    shortTitle: 'кап.-лейтенант',
    armyEquivalent: 'Старший лейтенант',
    group: 'junior',
    insignia: { bars: 0, stars: 3, stripe: 'thin' },
  },
  {
    id: 'vmf-12',
    tier: 12,
    navalTitle: 'Капитан 3-го ранга',
    shortTitle: 'капитан 3 р.',
    armyEquivalent: 'Майор',
    group: 'senior',
    insignia: { bars: 0, stars: 1, stripe: 'double' },
  },
  {
    id: 'vmf-13',
    tier: 13,
    navalTitle: 'Капитан 2-го ранга',
    shortTitle: 'капитан 2 р.',
    armyEquivalent: 'Подполковник',
    group: 'senior',
    insignia: { bars: 0, stars: 2, stripe: 'double' },
  },
  {
    id: 'vmf-14',
    tier: 14,
    navalTitle: 'Капитан 1-го ранга',
    shortTitle: 'капитан 1 р.',
    armyEquivalent: 'Полковник',
    group: 'senior',
    insignia: { bars: 0, stars: 3, stripe: 'double' },
  },
  {
    id: 'vmf-15',
    tier: 15,
    navalTitle: 'Вице-адмирал',
    shortTitle: 'вице-адм.',
    armyEquivalent: 'Генерал-майор',
    group: 'flag',
    insignia: { bars: 0, stars: 1, stripe: 'wreath' },
  },
  {
    id: 'vmf-16',
    tier: 16,
    navalTitle: 'Адмирал',
    shortTitle: 'адм.',
    armyEquivalent: 'Генерал-лейтенант',
    group: 'flag',
    insignia: { bars: 0, stars: 2, stripe: 'wreath' },
  },
  {
    id: 'vmf-17',
    tier: 17,
    navalTitle: 'Адмирал флота',
    shortTitle: 'адм. флота',
    armyEquivalent: 'Генерал-полковник',
    group: 'flag',
    insignia: { bars: 0, stars: 3, stripe: 'wreath' },
  },
];

export const HIGH_COMMAND_CARDS: HighCommandCard[] = [
  {
    id: 'hc-gensec',
    cardNumber: 'Карта № 01',
    office: 'Генеральный секретарь ЦК',
    department: 'Центральный комитет НСРА',
    holderName: 'Раити | ra1ta2ta3',
    rankTitle: 'Высшее руководство',
    status: 'assigned',
    clearance: 'Особая папка',
    responsibilities:
      'Высшее должностное лицо НСРА: стратегическое управление фракцией, председательство в Центральном комитете, утверждение политического курса и ключевых решений.',
    notes: 'Действующий Генеральный секретарь ЦК НСРА.',
  },
  {
    id: 'hc-pm',
    cardNumber: 'Карта № 02',
    office: 'Премьер-министр',
    department: 'Совет министров НСРА',
    holderName: 'Мавик | Tarasiysm',
    rankTitle: 'Высшее руководство',
    status: 'assigned',
    clearance: 'Особая папка',
    responsibilities:
      'Глава исполнительной власти НСРА: координация работы всех министерств, контроль исполнения решений ЦК, внутренняя организация и развитие инфраструктуры фракции.',
    notes: 'Действующий Премьер-министр НСРА.',
  },
  {
    id: 'hc-mod',
    cardNumber: 'Карта № 03',
    office: 'Министр обороны',
    department: 'Министерство обороны НСРА',
    holderName: 'Бронепоезд | oioioi3575',
    rankTitle: 'Министр обороны',
    status: 'assigned',
    clearance: 'Особая папка',
    responsibilities:
      'Руководство вооруженными силами НСРА (АНА, батальоны и флот), планирование боевых развертываний, контроль боеготовности и офицерских кадров.',
    notes: 'Действующий Министр обороны НСРА.',
  },
  {
    id: 'hc-mvd',
    cardNumber: 'Карта № 04',
    office: 'Министр внутренних дел',
    department: 'Министерство внутренних дел (МВД НСРА)',
    holderName: 'Фосфор | fossfor1',
    rankTitle: 'Министр внутренних дел',
    status: 'assigned',
    clearance: 'Особая папка',
    responsibilities:
      'Обеспечение правопорядка, соблюдения Конституции, контроль 3-й военной гауптвахты и командование 7-м специальным отрядом МВД «Гирокастра» (работа ДРГ).',
    notes: 'Действующий Министр внутренних дел НСРА.',
  },
  {
    id: 'hc-mid',
    cardNumber: 'Карта № 05',
    office: 'Министр иностранных дел',
    department: 'Министерство иностранных дел (МИД НСРА)',
    holderName: '',
    rankTitle: 'Назначается позже',
    status: 'vacant',
    clearance: 'Совершенно секретно',
    responsibilities:
      'Ведение внешней политики республики, дипломатические переговоры с союзными и сторонними фракциями, оформление официальных соглашений и нот.',
    notes: 'Пост временно вакантен.',
  },
  {
    id: 'hc-sk',
    cardNumber: 'Карта № 06',
    office: 'Командующий Советским контингентом',
    department: 'Саб-фракция · Советский Контингент (2-я гв. мсд)',
    holderName: 'А.С Марьин | zopmiy',
    rankTitle: 'Командующий СК',
    status: 'assigned',
    clearance: 'Совершенно секретно',
    responsibilities:
      'Командование Советским Контингентом Войск в Албании (2-й гвардейской мотострелковой «Таманской» дивизией), удержание флангов и бронетанковое взаимодействие с АНА.',
    notes: 'Действующий командующий Советским контингентом.',
  },
  {
    id: 'hc-vmf',
    cardNumber: 'Карта № 07',
    office: 'Командующий ВМФ НСРА',
    department: 'Саб-фракция · Военно-морской флот (Dead Ahead)',
    holderName: 'Фидай | Bleklokke',
    rankTitle: 'Командующий ВМФ',
    status: 'assigned',
    clearance: 'Совершенно секретно',
    responsibilities:
      'Командование Военно-морским флотом НСРА, проведение флотских развертываний в Dead Ahead и подготовка старшинского и офицерского состава флота.',
    notes: 'Действующий командующий ВМФ НСРА.',
  },
];

export const CC_MEMBERS: string[] = [
  'Раити',
  'Мавик',
  'Фосфор',
  'Бронепоезд',
  'Фидай',
  'Петарда',
  'Гончая',
  'Мститель',
  'Шторм',
  'Харон',
  'Гулит',
];

export const MAIN_ARMY_UNIT: MilitaryUnitDossier = {
  id: 'ana',
  fileNumber: 'Дело № АНА-00',
  code: 'АНА',
  name: 'Албанская народная армия (АНА)',
  albanianName: 'Ushtria Popullore Shqiptare',
  classification: 'Основной состав',
  roleLabel: 'Основная боевая единица фракции',
  gamePlatform: 'Roblox · Cold War',
  discordUrl: OFFICIAL_LINKS.nsraDiscord,
  discordLabel: 'Discord-сервер НСРА',
  unitKind: 'main',
  image: peoplesArmyImg,
  imageCaption: 'Снимок № 14 · Горная застава и боевой пост Албанской народной армии, 1979',
  summary:
    'АНА не является саб-фракцией — это фундамент и главная регулярная боевая единица НСРА в Cold War, объединяющая линейные части, батальоны и гарнизоны.',
  description:
    'Албанская народная армия составляет основную ударную и оборонительную силу Народной Социалистической Республики Албания. Через КМБ и линейные подразделения АНА проходят все бойцы фракции: именно армия удерживает ключевые рубежи и составляет костяк всех фракционных сражений.',
  tasks: [
    'Базовая подготовка новобранцев (КМБ) и поддержание строевой выучки по Конституции НСРА.',
    'Удержание стратегических высот, пограничных застав и укрепрайонов на балканском фронте.',
    'Проведение основных полевых операций и фракционных битв в Cold War.',
  ],
  subordination: 'Министерство обороны НСРА · Высшее командование',
  entryNotes: 'Основной состав фракции — зачисление происходит сразу при вступлении на сервер НСРА.',
  headquarters: 'Тирана · Центральный гарнизон АНА',
};

export const SUBFACTIONS: MilitaryUnitDossier[] = [
  {
    id: 'soviet-contingent',
    fileNumber: 'Дело № СК-01',
    code: '2-я гв. мсд',
    name: 'Советский Контингент Войск В Албании',
    albanianName: '2-я гвардейская мотострелковая «Таманская» дивизия им. М. И. Калинина',
    motto: '«Наша сила — в единстве!»',
    classification: 'Секретно',
    roleLabel: 'Саб-фракция · Удержание флангов',
    gamePlatform: 'Roblox · Cold War',
    discordUrl: OFFICIAL_LINKS.sovietDiscord,
    discordLabel: 'Discord Советского Контингента',
    unitKind: 'subfaction',
    draftNotice: 'Удержание флангов · Бронетехника и мотострелковые части',
    image: sovietContingentImg,
    imageCaption: 'Снимок № 21 · 2-я гв. мсд «Таманская» на марше в районе дислокации «Каваии»',
    summary:
      '«Наша сила — в единстве!» — 2-я гвардейская мотострелковая «Таманская» дивизия им. М. И. Калинина (1-я Танковая армия ВС СССР, дислокация «Каваии»). Основная боевая задача — удержание флангов при активном применении бронетехники.',
    description:
      'Советский Контингент Войск в Албании — они же 2-я гвардейская мотострелковая «Таманская» ордена Октябрьской Революции, Краснознамённая, ордена Суворова дивизия имени М. И. Калинина (2-я гв. мсд), входящая в состав Первой Танковой армии Вооружённых Сил Советского Союза. Примерная численность засекречена, но иностранная разведка фиксирует от 8 500 до 27 300 военнослужащих.\n\nВ состав дивизии входят: 1-й гвардейский мотострелковый Севастопольский Краснознамённый ордена Александра Невского полк имени 60-летия СССР (включающий 370-й Отдельный Гвардейский Медицинский Батальон и 221-й Отдельный Гвардейский Разведывательно-поисковой Батальон), 15-й гвардейский мотострелковый Шавлинский ордена Ленина Краснознамённый полк, легендарный 100-й гвардейский танковый Чертковский дважды ордена Ленина Краснознамённый орденов Суворова, Кутузова и Богдана Хмельницкого полк имени маршала бронетанковых войск М. Е. Катукова, а также 469-я Отдельная Гвардейская Бригада Специального Назначения «Разгром».\n\nВсе три полка прошли боевое крещение в Великой Отечественной войне. Сама Таманская дивизия была основана из 127-й стрелковой дивизии, приняла крещение в сентябре 1941 года под Смоленском, где за массовый героизм получила звание Гвардейской, и завершила войну 17 апреля 1945 года. С 1945 по 1986 год дивизия располагалась в посёлке «Калининец». В ноябре 1986 года в связи с обострением обстановки в Югославии и угрозой высадки НАТО с Итальянского полуострова Албания запросила военную помощь у СССР, и дивизия была переброшена в район «Каваии».',
    highlights: [
      'Боевой дух контингента стабильно высок благодаря тщательной подготовке личного состава перед отправкой в Албанию.',
      'Краповые береты — 469-я ОГБрСпН «Разгром», сформированная из военнослужащих 69-й Школы Офицеров и Прапорщиков, является самым элитным подразделением контингента.',
      'Таманская дивизия, в отличие от АНА, активно использует бронетехнику: нередко число членов экипажей сопоставимо с численностью пехоты.',
      'Дивизия открыта для всех, кто работает в команде — принимаются как русскоговорящие, так и англоговорящие бойцы.',
    ],
    tasks: [
      'Основная боевая задача: надёжное удержание флангов на всех ключевых направлениях фронта.',
      'Активная бронетанковая и мотострелковая поддержка частей Албанской народной армии.',
      'Разведывательно-поисковые действия (221-й ОГРПБ), эвакуация (370-й ОГМБ) и спецоперации бригады «Разгром».',
    ],
    subordination: 'Командующий СК (А.С Марьин | zopmiy) · Первая Танковая армия / МО НСРА',
    entryNotes: 'Таманская дивизия ждёт всех — русских и англичан, готовых к слаженной командной игре.',
    headquarters: 'Каваии (ранее пос. Калининец · переброска ноябрь 1986)',
  },
  {
    id: 'vmf',
    fileNumber: 'Дело № ВМФ-02',
    code: 'ВМФ',
    name: 'Военно-морской флот (ВМФ)',
    albanianName: 'Flota Luftarake Detare',
    classification: 'Секретно',
    roleLabel: 'Саб-фракция · Dead Ahead',
    gamePlatform: 'Roblox · Dead Ahead (не Cold War)',
    discordUrl: OFFICIAL_LINKS.vmfDiscord,
    discordLabel: 'Discord-сервер ВМФ',
    unitKind: 'subfaction',
    draftNotice: 'Морские операции и флотские бои в Dead Ahead',
    image: navalFleetImg,
    imageCaption: 'Снимок № 28 · База ВМФ и скальное укрытие кораблей на побережье',
    summary:
      'Морская саб-фракция НСРА. В отличие от сухопутных сил, боевые события и развертывания ВМФ проходят в Roblox-игре Dead Ahead, а не в Cold War.',
    description:
      'Военно-морской флот (ВМФ АНА) — официальная морская саб-фракция НСРА с собственной вертикалью флотских званий (см. вкладку «Звания Флота» в разделе 02). Все флотские сражения, патрули и ивенты ВМФ проводятся на базе Roblox-игры Dead Ahead.',
    tasks: [
      'Проведение морских сражений, флотских развертываний и учений в игре Dead Ahead.',
      'Подготовка матросского, старшинского, мичманского и офицерского состава ВМФ.',
      'Обеспечение господства на морских коммуникациях и защита прибрежных рубежей.',
    ],
    subordination: 'Командующий ВМФ (Фидай | Bleklokke) · Министерство обороны НСРА',
    entryNotes: 'Вступление через официальный Discord-сервер ВМФ НСРА.',
    headquarters: 'Влёра · Морская база (Dead Ahead)',
  },
];

export const BATTALIONS: BattalionRecord[] = [
  {
    id: 'bat-1-mp',
    code: 'БАТ-01',
    numberLabel: '1-й батальон',
    name: '1-й батальон морской пехоты',
    codename: '«Luanët e Detit»',
    primaryRole: 'Удержание точек',
    category: 'combat',
    categoryLabel: 'Боевой батальон',
    classification: 'Боевая часть',
    summary:
      'Батальон морской пехоты («Морские львы»), главная задача которого — стойкое удержание стратегических точек и контроль ключевых секторов поля боя.',
    tasks: [
      'Основная задача — удержание ключевых точек и недопущение их захвата противником.',
      'Захват и закрепление на передовых позициях во время фракционных битв.',
      'Охрана прибрежных укрепрайонов и взаимодействие с фланговыми подразделениями.',
    ],
    subordination: 'Албанская народная армия · Министерство обороны НСРА',
  },
  {
    id: 'bat-6-toga',
    code: 'БАТ-06',
    numberLabel: '6-й батальон',
    name: '6-й батальон Национальной гвардии',
    codename: '«Тога»',
    primaryRole: 'Механизированный батальон (техника)',
    category: 'combat',
    categoryLabel: 'Механизированный батальон',
    classification: 'Нацгвардия',
    summary:
      'Механизированный батальон Национальной гвардии, выполняющий боевые задачи с активным использованием бронетехники и транспортных средств.',
    tasks: [
      'Выполнение боевых и штурмовых задач с использованием бронетехники и мобильных групп.',
      'Огневая поддержка пехоты, быстрая переброска резервов и прорыв укреплённых рубежей.',
      'Совместные механизированные маневры с подразделениями АНА и Советского контингента.',
    ],
    subordination: 'Национальная гвардия · Министерство обороны НСРА',
  },
  {
    id: 'bat-7-mvd',
    code: 'МВД-07',
    numberLabel: '7-й спецотряд',
    name: '7-й специальный отряд МВД',
    codename: '«Гирокастра»',
    primaryRole: 'Работа ДРГ',
    category: 'special',
    categoryLabel: 'Специальный отряд МВД',
    commander: 'МВД «Фосфор» (fossfor1)',
    classification: 'Особое назначение',
    summary:
      'Специальное подразделение Министерства внутренних дел, ориентированное на работу ДРГ (диверсионно-разведывательной группы), скрытные рейды и спецоперации по приказу МВД.',
    tasks: [
      'Основная задача — работа ДРГ: диверсии в тылу противника, разведка маршрутов и срыв снабжения.',
      'Проведение точечных засад, зачисток и антидиверсионных рейдов.',
      'Обеспечение внутренней безопасности и охрана высшего руководства НСРА.',
    ],
    subordination: 'Министерство внутренних дел (МВД НСРА)',
  },
  {
    id: 'corps-international',
    code: 'КМП-АНА',
    numberLabel: 'Спецкорпус',
    name: 'Корпус международной поддержки Албании',
    codename: 'Экспедиционный отряд АНА',
    primaryRole: 'Помощь союзникам по запросу',
    category: 'special',
    categoryLabel: 'Международный корпус',
    classification: 'Отборный состав',
    summary:
      'В нем собраны наши лучшие бойцы Албанской Народной Армии, которых мы отправляем как наемников на помощь нашим товарищам, в случае если у них недостаточно людей либо просто по их запросу.',
    tasks: [
      'Выдвижение лучших бойцов АНА на усиление союзных и дружественных фракций по их запросу.',
      'Выполнение ответственных боевых задач на внешних театрах в составе экспедиционных групп.',
      'Порядок вступления: подать заявку в канале #жалобы-и-заявки, пинганув любого члена @Секретариат ЦК АПТ (решение принимается ими).',
    ],
    subordination: 'Секретариат ЦК АПТ · Высшее командование АНА',
  },
  {
    id: 'bat-8-training',
    code: 'УЧБ-08',
    numberLabel: '8-й батальон',
    name: '8-й учебный батальон',
    codename: 'Обучение «зеленых» бойцов',
    primaryRole: 'Обучение командной игре',
    category: 'training_penal',
    categoryLabel: 'Учебное учреждение',
    classification: 'Учебная часть',
    summary:
      'Базовый учебный батальон для обучения «зеленых» бойцов командной игре: адаптация во фракции, изучение Конституции НСРА, строевая и тактическая подготовка после КМБ.',
    tasks: [
      'Проведение вводных инструктажей, строевых смотров и учебных боев.',
      'Обучение основам командного взаимодействия, радиообмена и выбора классов.',
      'Аттестация новобранцев и перевод в регулярные боевые батальоны АНА.',
    ],
    subordination: 'Учебное управление · Министерство обороны НСРА',
  },
  {
    id: 'bat-3-guardhouse',
    code: 'ГВ-03',
    numberLabel: '3-я гауптвахта',
    name: '3-я военная гауптвахта',
    codename: 'Исправительное учреждение',
    primaryRole: 'Военно-исправительный режим',
    category: 'training_penal',
    categoryLabel: 'Военная гауптвахта',
    classification: 'Дисциплинарный режим',
    summary:
      'Военно-исправительное учреждение строгого режима для военнослужащих, допустивших нарушения устава и Конституции НСРА. Перевод осуществляется по дисциплинарным взысканиям до прохождения исправительной подготовки.',
    tasks: [
      'Содержание под дисциплинарным режимом и восстановление строевой выучки нарушителей.',
      'Проведение обязательных дисциплинарных тренировок и отработки выговоров.',
      'Возвращение исправившихся бойцов в основной строй по решению командования и МВД.',
    ],
    subordination: 'Министерство внутренних дел · Военная комендатура',
  },
];

export const KEY_BATTLES: KeyBattleRecord[] = [
  {
    id: 'battle-epirus-line',
    code: 'СВ-01',
    date: 'Фракционная война II',
    title: 'Битва за Эпирский рубеж и южную границу Албании',
    category: 'defense',
    location: 'Южная Албания · Граница с Грецией (Эпир)',
    units: ['1-й БМП «Luanët e Detit»', '6-й бат «Тога»', 'Советский Контингент (2-я гв. мсд)'],
    outcome: 'Рубеж удержан · Фронт стабилизирован',
    summary:
      'Ключевое оборонительное сражение на южном направлении: 1-й батальон морской пехоты удерживал центральные высоты, пока Таманская дивизия и 6-й батальон «Тога» отбивали фланговые атаки.',
    report:
      'В ходе Второй фракционной войны южное направление на стыке Албании и Северной Греции стало главным очагом напряжённости на Балканах.\n\nПодразделения 1-го батальона морской пехоты «Luanët e Detit» заняли господствующие высоты и удержали ключевые контрольные точки под плотным давлением сил противника. Бронегруппы 6-го механизированного батальона «Тога» обеспечили манёвренную поддержку, а части Советского Контингента (2-я гв. мсд «Таманская») надёжно прикрыли оба фланга.\n\nИтог: попытка прорыва к центральным районам Албании сорвана, линия соприкосновения в Эпире закреплена за силами ПАКТ.',
  },
  {
    id: 'battle-kavaja-shield',
    code: 'СВ-02',
    date: 'Ноябрь 1986 · Развертывание',
    title: 'Операция «Каваии» — прикрытие Адриатического побережья',
    category: 'joint',
    location: 'Сектор Каваии · Дуррес — Влёра',
    units: ['АНА', 'Советский Контингент (2-я гв. мсд)', '7-й отряд МВД «Гирокастра»'],
    outcome: 'Побережье полностью перекрыто',
    summary:
      'Масштабное совместное развертывание АНА и переброшенной из Калининца 2-й гв. мсд «Таманская» для предотвращения возможной высадки блока НАТО со стороны Италии.',
    report:
      'В связи с обострением обстановки на Балканах и угрозой морского десанта с Апеннинского полуострова командование НСРА и Генштаб СССР провели скоординированное прикрытие побережья.\n\nОсновные силы Таманской дивизии (1-й и 15-й гв. мсп, 100-й гв. танковый полк и 469-я ОГБрСпН «Разгром») развернулись в районе Каваии, сформировав эшелонированный бронетанковый кулак на флангах. 7-й отряд МВД «Гирокастра» взял под контроль тыловые коммуникации и развернул группы ДРГ для раннего выявления высадок.\n\nИтог: побережье Албании превращено в неприступный укрепрайон, обеспечивший тыл всему Балканскому фронту.',
  },
  {
    id: 'battle-gjirokaster-raid',
    code: 'СВ-03',
    date: 'Фракционная война II',
    title: 'Рейд ДРГ в горном секторе Гирокастры',
    category: 'offensive',
    location: 'Горный сектор Гирокастра · Тылы противника',
    units: ['7-й отряд МВД «Гирокастра»', '469-я ОГБрСпН «Разгром»', 'Корпус международной поддержки'],
    outcome: 'Срыв наступления противника',
    summary:
      'Скрытная диверсионно-разведывательная операция 7-го отряда МВД и бойцов спецназначения по нарушению логистики и передовых позиций вражеских группировок.',
    report:
      'Перед очередным витком боёв на южном участке фронта 7-й специальный отряд МВД «Гирокастра» под командованием МВД «Фосфор» во взаимодействии с разведгруппами 469-й ОГБрСпН «Разгром» провёл серию глубоких ДРГ-вылазок.\n\nБойцы вскрыли маршруты подвоза техники, дезорганизовали передовые наблюдательные пункты и вынудили противника оттянуть часть сил с линии прорыва. В решающий момент отборные бойцы Корпуса международной поддержки Албании поддержали союзный участок фронта.\n\nИтог: ударная группировка противника потеряла темп, а инициатива на участке перешла к силам НСРА.',
  },
  {
    id: 'battle-adriatic-convoy',
    code: 'СВ-04',
    date: 'Морской театр · Dead Ahead',
    title: 'Сражение за Адриатические проливы',
    category: 'joint',
    location: 'Адриатическое море · Сектор Влёра (Dead Ahead)',
    units: ['ВМФ АНА', '1-й БМП «Luanët e Detit»'],
    outcome: 'Контроль прибрежных вод сохранён',
    summary:
      'Серия морских столкновений корабельных групп ВМФ НСРА под командованием Фидая в Dead Ahead по защите подходов к базе Влёра и срыву блокады.',
    report:
      'На морском театре в Dead Ahead корабельные соединения ВМФ НСРА обеспечили прикрытие Адриатического сектора и морских подходов к главной базе Влёра.\n\nГрамотное распределение экипажей, скоординированный огонь главных калибров и плотная работа старшинского и офицерского состава флота позволили отразить попытки перехвата морских путей.\n\nИтог: морские рубежи республики удержаны, ВМФ подтвердил статус полноценного боевого крыла НСРА.',
  },
];

export const WAR_MAPS = {
  fw2: {
    image: mapFw2Img,
    alt: 'Интерактивная стратегическая карта Второй фракционной войны в Европе',
  },
  fw3: {
    image: mapFw3BlankImg,
    alt: 'Пустая базовая стратегическая карта Европы под Третью фракционную войну',
  },
};

export const FW2_MAP_MARKERS: WarMapMarker[] = [
  {
    id: 'albania-hq',
    label: 'НСРА · Албания (Тирана / Каваии)',
    x: 49.0,
    y: 79.4,
    tone: 'pact',
    status: 'Опорный плацдарм ПАКТ на Балканах',
    forces: 'АНА · 1-й БМП · 6-й бат «Тога» · 2-я гв. мсд «Таманская»',
    description:
      'Главная база Народной Социалистической Республики Албания и место дислокации Советского Контингента (район Каваии). Несокрушимый узел обороны Балканского фронта.',
  },
  {
    id: 'epirus-front',
    label: 'Балканский фронт (Эпир / Греция)',
    x: 52.8,
    y: 82.8,
    tone: 'frontline',
    status: 'Активная линия боевых действий ФВ-2',
    forces: 'АНА · Советский Контингент · 7-й отряд МВД (ДРГ)',
    description:
      'Непосредственная линия соприкосновения на южной границе Албании с силами НАТО. Район ожесточённых позиционных и фланговых боёв за ключевые высоты.',
  },
  {
    id: 'adriatic-navy',
    label: 'Адриатика · База ВМФ Влёра',
    x: 46.5,
    y: 80.5,
    tone: 'naval',
    status: 'Морской рубеж (Dead Ahead)',
    forces: 'ВМФ АНА (Командующий: Фидай)',
    description:
      'Зона ответственности Военно-морского флота НСРА, прикрывающая Адриатическое побережье и пролив Отранто от высадок со стороны Италии.',
  },
  {
    id: 'central-germany',
    label: 'Центрально-Европейский фронт (Германия)',
    x: 36.2,
    y: 56.5,
    tone: 'frontline',
    status: 'Главный фронт столкновения ПАКТ — НАТО',
    forces: 'Силы ПАКТ · Экспедиционные группы поддержки',
    description:
      'Центральный участок Второй фракционной войны: плотная полоса активных сражений между Восточным блоком и силами НАТО от Северного моря до Альп.',
  },
  {
    id: 'north-flank',
    label: 'Северный рубеж (Дания / Шлезвиг)',
    x: 36.6,
    y: 43.2,
    tone: 'frontline',
    status: 'Оспариваемый северный пролив',
    forces: 'Союзные части ПАКТ',
    description:
      'Стратегический узел выхода из Балтики — активная приграничная зона боёв северного крыла Второй фракционной войны.',
  },
  {
    id: 'anatolia-front',
    label: 'Черноморско-Анатолийский фронт',
    x: 78.2,
    y: 73.5,
    tone: 'frontline',
    status: 'Юго-восточный театр ФВ-2',
    forces: 'Южная группировка ПАКТ',
    description:
      'Активная линия противостояния на северном побережье Анатолии и подступах к Закавказью.',
  },
];

export const FW2_LEGEND = [
  { color: '#692527', labelRu: 'Блок ПАКТ (НСРА / СССР / Союзники)', labelEn: 'PACT Bloc (PSRA / USSR / Allies)', labelUa: 'Блок ПАКТ (НСРА / СРСР / Союзники)' },
  { color: '#BC4D50', labelRu: 'Активные фронты и спорные зоны', labelEn: 'Active Frontlines & Contested Zones', labelUa: 'Активні фронти та спірні зони' },
  { color: '#2E345A', labelRu: 'Блок НАТО и западная коалиция', labelEn: 'NATO & Western Coalition', labelUa: 'Блок НАТО та західна коаліція' },
  { color: '#7D589B', labelRu: 'Внеблоковые силы (Югославия / Швеция)', labelEn: 'Non-Aligned (Yugoslavia / Sweden)', labelUa: 'Позаблокові сили (Югославія / Швеція)' },
  { color: '#838385', labelRu: 'Нейтральные территории', labelEn: 'Neutral Territories', labelUa: 'Нейтральні території' },
];

export const FW3_LEGEND = [
  { color: '#7E8082', labelRu: 'Равнинные провинции', labelEn: 'Plains Provinces', labelUa: 'Рівнинні провінції' },
  { color: '#586442', labelRu: 'Горно-лесные укреплённые сектора', labelEn: 'Mountain / Forest Terrain', labelUa: 'Гірсько-лісові сектори' },
  { color: '#AFC17E', labelRu: 'Прибрежные и десантные зоны', labelEn: 'Coastal & Landing Zones', labelUa: 'Прибережні та десантні зони' },
  { color: '#141618', labelRu: 'Ключевые стратегические узлы', labelEn: 'Key Strategic Hubs', labelUa: 'Ключові стратегічні вузли' },
];
