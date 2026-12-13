import heroFormationImg from '../assets/images/hero_nsra_formation.jpg';
import peoplesArmyImg from '../assets/images/subfaction_peoples_army_1797098808795.jpg';
import sovietContingentImg from '../assets/images/subfaction_soviet_contingent_1797102654597.jpg';
import navalFleetImg from '../assets/images/subfaction_naval_fleet_1797102652613.jpg';
import deploymentOpsImg from '../assets/images/deployment_albania_ops_1797102654733.jpg';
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
  category: Exclude<BattalionCategory, 'all'>;
  categoryLabel: string;
  commander?: string;
  classification: string;
  summary: string;
  tasks: string[];
  subordination: string;
}

export type DeploymentType = 'battle' | 'deployment' | 'exercise';

export interface ArmyDeploymentRecord {
  id: string;
  code: string;
  date: string;
  title: string;
  type: DeploymentType;
  location: string;
  units: string[];
  outcome: string;
  status: 'template' | 'published';
  summary: string;
  report: string;
  isCustom?: boolean;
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

export const INITIAL_HIGH_COMMAND_CARDS: HighCommandCard[] = [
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
      'Обеспечение правопорядка, соблюдения Конституции, контроль исправительных учреждений (3-й дисбат) и командование 7-м специальным отрядом МВД «Гирокастра».',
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
    notes: 'Карточка подготовлена под заполнение.',
  },
  {
    id: 'hc-sk',
    cardNumber: 'Карта № 06',
    office: 'Командующий Советским контингентом',
    department: 'Саб-фракция · Советский контингент',
    holderName: 'Петарда | zopmiy',
    rankTitle: 'Командующий СК',
    status: 'assigned',
    clearance: 'Совершенно секретно',
    responsibilities:
      'Руководство личным составом Советского контингента и координация совместных операций с Министерством обороны НСРА.',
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

export const INITIAL_CC_MEMBERS: string[] = [
  'Раити',
  'Мавик',
  'Фосфор',
  'Бронепоезд',
  'Фидай',
  'Петарда',
  'Гончая',
  'Подгузник',
  'Мститель',
  'Коррупционер',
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
    code: 'СК',
    name: 'Советский контингент',
    albanianName: 'Kontingjenti Sovjetik',
    classification: 'Секретно',
    roleLabel: 'Саб-фракция',
    gamePlatform: 'Roblox · Cold War',
    discordUrl: OFFICIAL_LINKS.sovietDiscord,
    discordLabel: 'Discord Советского Контингента',
    unitKind: 'subfaction',
    draftNotice: 'Детальное описание саб-фракции будет дополнено командованием позже.',
    image: sovietContingentImg,
    imageCaption: 'Снимок № 21 · Колонна бронетехники на горном перевале в зоне развертывания',
    summary:
      'Отдельная саб-фракция в структуре НСРА, действующая в Cold War во взаимодействии с Албанской народной армией. Подробный устав готовится к публикации.',
    description:
      'Советский контингент — специализированная саб-фракция в составе НСРА. Детальная структура, требования отбора, снаряжение и боевые протоколы подразделения будут дополнены и уточнены командованием на следующем этапе наполнения сайта.',
    tasks: [
      'Усиление ключевых направлений и поддержка частей АНА во время развертываний в Cold War.',
      'Выполнение специализированных боевых и оперативных задач по приказу командования.',
      'Подробный перечень задач и регламент саб-фракции находится на стадии уточнения.',
    ],
    subordination: 'Командующий СК (Петарда | zopmiy) · Министерство обороны НСРА',
    entryNotes: 'Переход на официальный Discord-сервер Советского Контингента по ссылке ниже.',
    headquarters: 'Сектор уточняется · Полевое управление контингента',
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
    draftNotice: 'События ВМФ проходят в игре Dead Ahead (не в Cold War). Детальное описание дополнится позже.',
    image: navalFleetImg,
    imageCaption: 'Снимок № 28 · База ВМФ и скальное укрытие кораблей на побережье',
    summary:
      'Морская саб-фракция НСРА. В отличие от сухопутных сил, боевые события и развертывания ВМФ проходят в Roblox-игре Dead Ahead, а не в Cold War.',
    description:
      'Военно-морской флот (ВМФ АНА) — официальная морская саб-фракция НСРА с собственной вертикалью флотских званий (см. вкладку «Звания Флота» в разделе 02). Все флотские сражения, патрули и ивенты ВМФ проводятся на базе Roblox-игры Dead Ahead.',
    tasks: [
      'Проведение морских сражений, флотских развертываний и учений в игре Dead Ahead.',
      'Подготовка матросского, старшинского, мичманского и офицерского состава ВМФ.',
      'Детальный устав и состав корабельных дивизионов находятся на стадии дополнения.',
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
    category: 'combat',
    categoryLabel: 'Боевой батальон',
    classification: 'Боевая часть',
    summary:
      'Штурмовой батальон морской пехоты («Морские львы»), специализирующийся на захвате прибрежных плацдармов, прорыве обороны и быстрых фланговых ударах.',
    tasks: [
      'Штурм укрепленных позиций и высадка на ключевые точки карты.',
      'Работа на передовой линии во время крупных фракционных битв.',
      'Охрана прибрежных укрепрайонов и поддержка флотских направлений.',
    ],
    subordination: 'Албанская народная армия · Министерство обороны НСРА',
  },
  {
    id: 'bat-6-toga',
    code: 'БАТ-06',
    numberLabel: '6-й батальон',
    name: '6-й батальон Национальной гвардии',
    codename: '«Тога»',
    category: 'combat',
    categoryLabel: 'Боевой батальон',
    classification: 'Нацгвардия',
    summary:
      'Гвардейский батальон повышенной боевой готовности: оборона ключевых рубежей республики, охрана командных пунктов и оперативный резерв на критических участках.',
    tasks: [
      'Обеспечение стойкой обороны стратегических объектов и штабов.',
      'Быстрое усиление проседающих флангов во время развертываний.',
      'Почетная и гарнизонная служба на главных мероприятиях НСРА.',
    ],
    subordination: 'Национальная гвардия · Министерство обороны НСРА',
  },
  {
    id: 'bat-7-mvd',
    code: 'МВД-07',
    numberLabel: '7-й спецотряд',
    name: '7-й специальный отряд МВД',
    codename: '«Гирокастра»',
    category: 'special',
    categoryLabel: 'Специальный отряд МВД',
    commander: 'МВД «Фосфор» (fossfor1)',
    classification: 'Особое назначение',
    summary:
      'Специальное силовое подразделение Министерства внутренних дел, выполняющее задачи повышенной сложности, внутреннюю безопасность и спецоперации по прямому приказу МВД.',
    tasks: [
      'Проведение специальных операций, зачисток и антидиверсионных рейдов.',
      'Охрана высшего руководства, членов ЦК и секретных объектов.',
      'Контроль внутренней безопасности и пресечение угроз внутри контура фракции.',
    ],
    subordination: 'Министерство внутренних дел (МВД НСРА)',
  },
  {
    id: 'bat-8-training',
    code: 'УЧБ-08',
    numberLabel: '8-й батальон',
    name: '8-й учебный батальон',
    codename: 'Обучение «зеленых» бойцов',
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
    id: 'bat-3-disbat',
    code: 'ДБ-03',
    numberLabel: '3-й дисбат',
    name: '3-й дисциплинарный батальон',
    codename: 'Исправительное учреждение',
    category: 'training_penal',
    categoryLabel: 'Исправительное учреждение',
    classification: 'Дисциплинарный режим',
    summary:
      'Исправительное подразделение для провинившихся военнослужащих. Согласно статье 7.1.5 Конституции НСРА, три дисциплинарных выговора ведут к переводу в 3-й дисбат до прохождения дисциплинарной тренировки.',
    tasks: [
      'Перевоспитание и восстановление строевой дисциплины нарушителей устава.',
      'Проведение обязательных дисциплинарных тренировок и отработки взысканий.',
      'Возвращение исправившихся бойцов в основной строй по решению командования.',
    ],
    subordination: 'Министерство внутренних дел · Дисциплинарная комендатура',
  },
];

export const DEPLOYMENT_TYPE_LABELS: Record<DeploymentType, string> = {
  battle: 'Фракционная битва',
  deployment: 'Развертывание',
  exercise: 'Учения и патруль',
};

export const INITIAL_DEPLOYMENTS: ArmyDeploymentRecord[] = [
  {
    id: 'dep-01',
    code: 'ОП-001',
    date: 'Дата уточняется',
    title: 'Сводка № 01 — Фракционная битва в Албании (Шаблон)',
    type: 'battle',
    location: 'Албания · Сектор уточняется',
    units: ['АНА', 'Советский контингент'],
    outcome: 'Ожидает заполнения',
    status: 'template',
    summary:
      'Заготовка архивной записи под публикацию отчета о прошедшей фракционной битве: стороны, ход боя и итоги.',
    report: '',
  },
  {
    id: 'dep-02',
    code: 'ОП-002',
    date: 'Дата уточняется',
    title: 'Сводка № 02 — Плановое развертывание и удержание рубежей (Шаблон)',
    type: 'deployment',
    location: 'Албания · Горный сектор / Побережье',
    units: ['АНА', '1-й БМП «Luanët e Detit»', '6-й бат «Тога»'],
    outcome: 'Ожидает заполнения',
    status: 'template',
    summary:
      'Заготовка для публикации информации о прошедшем развертывании подразделений НСРА, составе участников и результатах.',
    report: '',
  },
  {
    id: 'dep-03',
    code: 'ОП-003',
    date: 'Дата уточняется',
    title: 'Сводка № 03 — Морская операция ВМФ в Dead Ahead (Шаблон)',
    type: 'exercise',
    location: 'Dead Ahead · Морской сектор',
    units: ['ВМФ'],
    outcome: 'Ожидает заполнения',
    status: 'template',
    summary:
      'Заготовка для фиксации флотских сражений и морских развертываний ВМФ НСРА в игре Dead Ahead.',
    report: '',
  },
];
