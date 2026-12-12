import heroBunkersImg from '../assets/images/hero_albanian_bunkers_1797098804480.jpg';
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
  order: string;
  code: string;
  title: string;
  albanianTitle: string;
  category: Exclude<RankCategory, 'all'>;
  categoryLabel: string;
  branch: string;
  clearance: string;
  insignia: RankInsignia;
  duties: string;
  requirements: string;
  authority: string;
}

export type NavalRankGroup =
  | 'all'
  | 'flag'
  | 'senior'
  | 'junior'
  | 'warrant'
  | 'enlisted';

export interface NavalRank {
  id: string;
  code: string;
  navalTitle: string;
  shortTitle: string;
  armyEquivalent: string;
  group: Exclude<NavalRankGroup, 'all'>;
  groupLabel: string;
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
  image: heroBunkersImg,
  caption: 'Фотоархив № 01 · Береговые доты сектора Влёра, 1978',
  alt: 'Архивная черно-белая фотография бетонных бункеров Албании на туманном горном побережье',
};

export const DEPLOYMENT_MEDIA = {
  image: deploymentOpsImg,
  caption: 'Фотоархив № 09 · Горный узел связи и передовые позиции обороны, Албания',
  alt: 'Архивная черно-белая фотография горных укреплений и полевой радиомачты в туманной долине Албании',
};

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Единоначалие и Конституция',
    text: 'Жизнь фракции опирается на действующую Конституцию НСРА, четкую вертикаль командования и решения Центрального комитета.',
  },
  {
    index: '02',
    title: 'Армия, батальоны и флот',
    text: 'Основная ударная сила — Албанская народная армия и профильные батальоны при взаимодействии с Советским контингентом и ВМФ (Dead Ahead).',
  },
  {
    index: '03',
    title: 'Дисциплина и архив операций',
    text: 'Все прошедшие в Албании фракционные битвы, назначения высших чинов и кадровые реестры фиксируются в едином архиве.',
  },
];

export const RANK_CATEGORY_LABELS: Record<RankCategory, string> = {
  all: 'Все звания',
  enlisted: 'Учебный и рядовой',
  nco: 'Сержанты',
  warrant: 'Прапорщики и курсанты',
  officer: 'Офицеры',
  command: 'Генералитет',
};

export const FACTION_RANKS: FactionRank[] = [
  {
    id: 'rank-01',
    order: '01',
    code: 'У-01',
    title: 'Учебный центр',
    albanianTitle: 'Qendra Stërvitore',
    category: 'enlisted',
    categoryLabel: 'Учебный и рядовой',
    branch: '8-й учебный батальон',
    clearance: 'Уровень I · Вводный',
    insignia: { bars: 0, stars: 0, stripe: 'none' },
    duties: 'Прохождение базового курса молодого бойца, изучение Конституции НСРА, строевых команд и дисциплины.',
    requirements: 'Первичное зачисление во фракцию и обучение в 8-м учебном батальоне.',
    authority: 'Исполнение приказов инструкторов и участие в учебных занятиях.',
  },
  {
    id: 'rank-02',
    order: '02',
    code: 'Р-02',
    title: 'Рядовой',
    albanianTitle: 'Ushtar',
    category: 'enlisted',
    categoryLabel: 'Учебный и рядовой',
    branch: 'Линейные части АНА',
    clearance: 'Уровень I · Базовый',
    insignia: { bars: 1, stars: 0, stripe: 'none' },
    duties: 'Несение дежурства на постах и КПП, участие в развертываниях и линейных построениях.',
    requirements: 'Успешное завершение Учебного центра и сдача базового зачета.',
    authority: 'Самостоятельное несение караульной службы в составе отделения.',
  },
  {
    id: 'rank-03',
    order: '03',
    code: 'Р-03',
    title: 'Ефрейтор',
    albanianTitle: 'Ushtar i Parë',
    category: 'enlisted',
    categoryLabel: 'Учебный и рядовой',
    branch: 'Линейные части АНА',
    clearance: 'Уровень I · Базовый',
    insignia: { bars: 2, stars: 0, stripe: 'none' },
    duties: 'Помощь командиру отделения, наставничество над новобранцами, контроль порядка на позиции.',
    requirements: 'Стабильная активность на развертываниях и рекомендация сержанта.',
    authority: 'Временное замещение командира огневой группы на дежурстве.',
  },
  {
    id: 'rank-04',
    order: '04',
    code: 'С-04',
    title: 'Младший сержант',
    albanianTitle: 'Tetar',
    category: 'nco',
    categoryLabel: 'Сержанты',
    branch: 'Младший командный состав',
    clearance: 'Уровень II · Служебный',
    insignia: { bars: 2, stars: 0, stripe: 'thin' },
    duties: 'Командование малым отделением, распределение бойцов по точкам обороны и проверка экипировки.',
    requirements: 'Успешная сдача полевого экзамена и положительная характеристика.',
    authority: 'Проведение локальных патрулей и строевых проверок рядового состава.',
  },
  {
    id: 'rank-05',
    order: '05',
    code: 'С-05',
    title: 'Сержант',
    albanianTitle: 'Rreshter',
    category: 'nco',
    categoryLabel: 'Сержанты',
    branch: 'Младший командный состав',
    clearance: 'Уровень II · Служебный',
    insignia: { bars: 3, stars: 0, stripe: 'thin' },
    duties: 'Руководство тактическим отделением в бою, проведение тренировок и подача рапортов о дисциплине.',
    requirements: 'Подтвержденное руководство отделением на развертываниях и аттестация.',
    authority: 'Организация учебных сборов и контроль дисциплины отделения.',
  },
  {
    id: 'rank-06',
    order: '06',
    code: 'С-06',
    title: 'Старший сержант',
    albanianTitle: 'Rreshter i Parë',
    category: 'nco',
    categoryLabel: 'Сержанты',
    branch: 'Старший сержантский состав',
    clearance: 'Уровень II · Служебный',
    insignia: { bars: 3, stars: 0, stripe: 'double' },
    duties: 'Заместитель командира взвода по строевой и полевой подготовке, координация сержантов.',
    requirements: 'Выслуга в звании сержанта и успешное проведение боевых сборов.',
    authority: 'Управление несколькими отделениями на поле боя и тренировках.',
  },
  {
    id: 'rank-07',
    order: '07',
    code: 'С-07',
    title: 'Старшина',
    albanianTitle: 'Kapter',
    category: 'nco',
    categoryLabel: 'Сержанты',
    branch: 'Старший сержантский состав',
    clearance: 'Уровень II · Служебный',
    insignia: { bars: 4, stars: 0, stripe: 'thin' },
    duties: 'Контроль тылового обеспечения, учета личного состава и координация сержантов подразделения.',
    requirements: 'Безупречная служба в сержантском корпусе и рекомендация командования.',
    authority: 'Координация отделений гарнизона при отсутствии старших офицеров.',
  },
  {
    id: 'rank-08',
    order: '08',
    code: 'П-08',
    title: 'Прапорщик',
    albanianTitle: 'Nënoficer i Parë',
    category: 'warrant',
    categoryLabel: 'Прапорщики и курсанты',
    branch: 'Инструкторский и тыловой состав',
    clearance: 'Уровень II · Служебный',
    insignia: { bars: 0, stars: 2, stripe: 'none' },
    duties: 'Подготовка личного состава, контроль складов, боеготовности техники и строевой выучки.',
    requirements: 'Выслуга в звании старшины и сдача квалификационной проверки.',
    authority: 'Руководство учебными группами и специализированными расчетами.',
  },
  {
    id: 'rank-09',
    order: '09',
    code: 'П-09',
    title: 'Старший прапорщик',
    albanianTitle: 'Nënoficer i Lartë',
    category: 'warrant',
    categoryLabel: 'Прапорщики и курсанты',
    branch: 'Старший инструкторский состав',
    clearance: 'Уровень II · Расширенный',
    insignia: { bars: 0, stars: 3, stripe: 'none' },
    duties: 'Курирование 8-го учебного батальона, помощь командирам рот, контроль дисциплины младшего состава.',
    requirements: 'Образцовая служба в корпусе прапорщиков и утверждение офицерским штабом.',
    authority: 'Право приема зачетов у рядового и сержантского состава.',
  },
  {
    id: 'rank-10',
    order: '10',
    code: 'П-10',
    title: 'Курсант (Офицерское училище)',
    albanianTitle: 'Kursant i Shkollës së Oficerëve',
    category: 'warrant',
    categoryLabel: 'Прапорщики и курсанты',
    branch: 'Офицерское училище НСРА',
    clearance: 'Уровень III · Кандидат в офицеры',
    insignia: { bars: 0, stars: 0, stripe: 'cadet' },
    duties: 'Прохождение офицерского училища: тактическое планирование, управление взводом и штабная работа.',
    requirements: 'Зачисление в офицерское училище после прохождения корпуса прапорщиков.',
    authority: 'Стажировка на командных должностях под контролем действующих офицеров.',
  },
  {
    id: 'rank-11',
    order: '11',
    code: 'О-11',
    title: 'Младший лейтенант',
    albanianTitle: 'Nëntoger',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Младший офицерский корпус',
    clearance: 'Уровень III · Секретно',
    insignia: { bars: 0, stars: 1, stripe: 'thin' },
    duties: 'Командование взводом, организация локальных маневров и аттестация младшего состава.',
    requirements: 'Успешный выпуск из Офицерского училища НСРА.',
    authority: 'Доступ к закрытым сводкам и утверждение составов боевых групп.',
  },
  {
    id: 'rank-12',
    order: '12',
    code: 'О-12',
    title: 'Лейтенант',
    albanianTitle: 'Toger',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Младший офицерский корпус',
    clearance: 'Уровень III · Секретно',
    insignia: { bars: 0, stars: 2, stripe: 'thin' },
    duties: 'Управление боевыми сменами, проведение тактических учений и контроль исполнения директив.',
    requirements: 'Активная служба в офицерском корпусе и положительная аттестация.',
    authority: 'Назначение нарядов и подача представлений на повышение бойцов.',
  },
  {
    id: 'rank-13',
    order: '13',
    code: 'О-13',
    title: 'Старший лейтенант',
    albanianTitle: 'Toger i Parë',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Младший офицерский корпус',
    clearance: 'Уровень III · Секретно',
    insignia: { bars: 0, stars: 3, stripe: 'thin' },
    duties: 'Заместитель командира роты, планирование развертываний и координация взводов в бою.',
    requirements: 'Подтвержденный боевой опыт командования на фракционных битвах.',
    authority: 'Управление сводными подразделениями на оперативном участке.',
  },
  {
    id: 'rank-14',
    order: '14',
    code: 'О-14',
    title: 'Капитан',
    albanianTitle: 'Kapiten',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Офицерский корпус',
    clearance: 'Уровень III · Секретно',
    insignia: { bars: 0, stars: 4, stripe: 'thin' },
    duties: 'Командование ротой или профильным направлением, ведение оперативных сводок и отчетности.',
    requirements: 'Назначение приказом старшего офицерского состава по итогам кампаний.',
    authority: 'Полное тактическое управление ротой и оформление наградных листов.',
  },
  {
    id: 'rank-15',
    order: '15',
    code: 'О-15',
    title: 'Майор',
    albanianTitle: 'Major',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Старший офицерский состав',
    clearance: 'Уровень IV · Сов. секретно',
    insignia: { bars: 0, stars: 1, stripe: 'double' },
    duties: 'Командование батальоном, разработка планов обороны и контроль работы младших офицеров.',
    requirements: 'Выдающиеся заслуги перед фракцией и утверждение штабом.',
    authority: 'Руководство батальонными операциями и кадровые рекомендации.',
  },
  {
    id: 'rank-16',
    order: '16',
    code: 'О-16',
    title: 'Подполковник',
    albanianTitle: 'Nënkolonel',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Старший офицерский состав',
    clearance: 'Уровень IV · Сов. секретно',
    insignia: { bars: 0, stars: 2, stripe: 'double' },
    duties: 'Заместитель командира полка или саб-фракции, координация взаимодействия АНА, батальонов и контингента.',
    requirements: 'Длительное командование батальоном и одобрение командования.',
    authority: 'Кадровая аттестация офицеров и руководство крупными развертываниями.',
  },
  {
    id: 'rank-17',
    order: '17',
    code: 'О-17',
    title: 'Полковник',
    albanianTitle: 'Kolonel',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Старший офицерский состав',
    clearance: 'Уровень IV · Сов. секретно',
    insignia: { bars: 0, stars: 3, stripe: 'double' },
    duties: 'Командование полком или крупным ведомственным направлением, согласование стратегических планов.',
    requirements: 'Прямое назначение Высшим командованием НСРА.',
    authority: 'Издание ведомственных приказов и кадровые назначения офицеров.',
  },
  {
    id: 'rank-18',
    order: '18',
    code: 'Г-18',
    title: 'Генерал-майор',
    albanianTitle: 'Gjeneralmajor',
    category: 'command',
    categoryLabel: 'Генералитет',
    branch: 'Высший командный состав',
    clearance: 'Уровень V · Особая папка',
    insignia: { bars: 0, stars: 1, stripe: 'wreath' },
    duties: 'Оперативное руководство крупными соединениями и курирование родов войск НСРА.',
    requirements: 'Присваивается решением Высшего командования за особые заслуги.',
    authority: 'Командование на уровне оперативного направления и штабные директивы.',
  },
  {
    id: 'rank-19',
    order: '19',
    code: 'Г-19',
    title: 'Генерал-лейтенант',
    albanianTitle: 'Gjenerallejtënant',
    category: 'command',
    categoryLabel: 'Генералитет',
    branch: 'Высший командный состав',
    clearance: 'Уровень V · Особая папка',
    insignia: { bars: 0, stars: 2, stripe: 'wreath' },
    duties: 'Заместитель высшего военного руководства, планирование кампаний и контроль боеспособности всех сил.',
    requirements: 'Высшее командное назначение в структуре вооруженных сил НСРА.',
    authority: 'Стратегическое управление соединениями и утверждение боевых приказов.',
  },
  {
    id: 'rank-20',
    order: '20',
    code: 'Г-20',
    title: 'Генерал-полковник',
    albanianTitle: 'Gjeneralkolonel',
    category: 'command',
    categoryLabel: 'Генералитет',
    branch: 'Высшее командование вооруженных сил',
    clearance: 'Уровень V · Особая папка',
    insignia: { bars: 0, stars: 3, stripe: 'wreath' },
    duties: 'Стратегическое руководство вооруженными силами НСРА, проведение ключевых кампаний.',
    requirements: 'Присваивается высшему военному руководству фракции.',
    authority: 'Высшие командные полномочия в вооруженных силах НСРА.',
  },
  {
    id: 'rank-21',
    order: '21',
    code: 'Г-21',
    title: 'Генерал Армии',
    albanianTitle: 'Gjeneral i Armatës',
    category: 'command',
    categoryLabel: 'Генералитет',
    branch: 'Верховное командование НСРА',
    clearance: 'Уровень V · Особая папка',
    insignia: { bars: 0, stars: 4, stripe: 'armyGeneral' },
    duties: 'Высшее воинское звание вооруженных сил НСРА: верховное руководство армией, саб-фракциями и военной доктриной.',
    requirements: 'Исключительное звание высшего военного руководства республики.',
    authority: 'Абсолютное военное командование в рамках Конституции и решений ЦК НСРА.',
  },
];

export const NAVAL_GROUP_LABELS: Record<NavalRankGroup, string> = {
  all: 'Все звания ВМФ',
  flag: 'Высший офицерский',
  senior: 'Старший офицерский',
  junior: 'Младший офицерский',
  warrant: 'Мичманский и старшинский',
  enlisted: 'Рядовой состав',
};

export const NAVAL_RANKS: NavalRank[] = [
  {
    id: 'vmf-01',
    code: 'Ф-01',
    navalTitle: 'Адмирал флота',
    shortTitle: 'адм. флота',
    armyEquivalent: 'Генерал-полковник',
    group: 'flag',
    groupLabel: 'Высший офицерский состав',
    insignia: { bars: 0, stars: 3, stripe: 'wreath' },
  },
  {
    id: 'vmf-02',
    code: 'Ф-02',
    navalTitle: 'Адмирал',
    shortTitle: 'адм.',
    armyEquivalent: 'Генерал-лейтенант',
    group: 'flag',
    groupLabel: 'Высший офицерский состав',
    insignia: { bars: 0, stars: 2, stripe: 'wreath' },
  },
  {
    id: 'vmf-03',
    code: 'Ф-03',
    navalTitle: 'Вице-адмирал',
    shortTitle: 'вице-адм.',
    armyEquivalent: 'Генерал-майор',
    group: 'flag',
    groupLabel: 'Высший офицерский состав',
    insignia: { bars: 0, stars: 1, stripe: 'wreath' },
  },
  {
    id: 'vmf-04',
    code: 'Ф-04',
    navalTitle: 'Капитан 1-го ранга',
    shortTitle: 'капитан 1 р.',
    armyEquivalent: 'Полковник',
    group: 'senior',
    groupLabel: 'Старший офицерский состав',
    insignia: { bars: 0, stars: 3, stripe: 'double' },
  },
  {
    id: 'vmf-05',
    code: 'Ф-05',
    navalTitle: 'Капитан 2-го ранга',
    shortTitle: 'капитан 2 р.',
    armyEquivalent: 'Подполковник',
    group: 'senior',
    groupLabel: 'Старший офицерский состав',
    insignia: { bars: 0, stars: 2, stripe: 'double' },
  },
  {
    id: 'vmf-06',
    code: 'Ф-06',
    navalTitle: 'Капитан 3-го ранга',
    shortTitle: 'капитан 3 р.',
    armyEquivalent: 'Майор',
    group: 'senior',
    groupLabel: 'Старший офицерский состав',
    insignia: { bars: 0, stars: 1, stripe: 'double' },
  },
  {
    id: 'vmf-07',
    code: 'Ф-07',
    navalTitle: 'Капитан-лейтенант',
    shortTitle: 'кап.-лейтенант',
    armyEquivalent: 'Старший лейтенант',
    group: 'junior',
    groupLabel: 'Младший офицерский состав',
    insignia: { bars: 0, stars: 3, stripe: 'thin' },
  },
  {
    id: 'vmf-08',
    code: 'Ф-08',
    navalTitle: 'Старший лейтенант',
    shortTitle: 'ст. лейтенант',
    armyEquivalent: 'Лейтенант',
    group: 'junior',
    groupLabel: 'Младший офицерский состав',
    insignia: { bars: 0, stars: 2, stripe: 'thin' },
  },
  {
    id: 'vmf-09',
    code: 'Ф-09',
    navalTitle: 'Лейтенант',
    shortTitle: 'лейтенант',
    armyEquivalent: 'Младший лейтенант',
    group: 'junior',
    groupLabel: 'Младший офицерский состав',
    insignia: { bars: 0, stars: 1, stripe: 'thin' },
  },
  {
    id: 'vmf-10',
    code: 'Ф-10',
    navalTitle: 'Старший мичман',
    shortTitle: 'ст. мичман',
    armyEquivalent: 'Старший прапорщик',
    group: 'warrant',
    groupLabel: 'Мичманский и старшинский состав',
    insignia: { bars: 0, stars: 3, stripe: 'none' },
  },
  {
    id: 'vmf-11',
    code: 'Ф-11',
    navalTitle: 'Мичман',
    shortTitle: 'мичман',
    armyEquivalent: 'Прапорщик',
    group: 'warrant',
    groupLabel: 'Мичманский и старшинский состав',
    insignia: { bars: 0, stars: 2, stripe: 'none' },
  },
  {
    id: 'vmf-12',
    code: 'Ф-12',
    navalTitle: 'Главный корабельный старшина',
    shortTitle: 'гл. кор. старшина',
    armyEquivalent: 'Старшина',
    group: 'warrant',
    groupLabel: 'Мичманский и старшинский состав',
    insignia: { bars: 4, stars: 0, stripe: 'thin' },
  },
  {
    id: 'vmf-13',
    code: 'Ф-13',
    navalTitle: 'Главный старшина',
    shortTitle: 'гл. старшина',
    armyEquivalent: 'Старший сержант',
    group: 'warrant',
    groupLabel: 'Мичманский и старшинский состав',
    insignia: { bars: 3, stars: 0, stripe: 'double' },
  },
  {
    id: 'vmf-14',
    code: 'Ф-14',
    navalTitle: 'Старшина 1-й статьи',
    shortTitle: 'старшина 1 ст.',
    armyEquivalent: 'Сержант',
    group: 'warrant',
    groupLabel: 'Мичманский и старшинский состав',
    insignia: { bars: 3, stars: 0, stripe: 'thin' },
  },
  {
    id: 'vmf-15',
    code: 'Ф-15',
    navalTitle: 'Старшина 2-й статьи',
    shortTitle: 'старшина 2 ст.',
    armyEquivalent: 'Младший сержант',
    group: 'warrant',
    groupLabel: 'Мичманский и старшинский состав',
    insignia: { bars: 2, stars: 0, stripe: 'thin' },
  },
  {
    id: 'vmf-16',
    code: 'Ф-16',
    navalTitle: 'Старший матрос',
    shortTitle: 'ст. матрос',
    armyEquivalent: 'Ефрейтор',
    group: 'enlisted',
    groupLabel: 'Рядовой состав',
    insignia: { bars: 2, stars: 0, stripe: 'none' },
  },
  {
    id: 'vmf-17',
    code: 'Ф-17',
    navalTitle: 'Матрос',
    shortTitle: 'матрос',
    armyEquivalent: 'Рядовой',
    group: 'enlisted',
    groupLabel: 'Рядовой состав',
    insignia: { bars: 1, stars: 0, stripe: 'none' },
  },
];

export const INITIAL_HIGH_COMMAND_CARDS: HighCommandCard[] = [
  {
    id: 'hc-pm',
    cardNumber: 'Карта № 01',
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
    cardNumber: 'Карта № 02',
    office: 'Министр обороны',
    department: 'Министерство обороны НСРА',
    holderName: '',
    rankTitle: 'Назначается позже',
    status: 'vacant',
    clearance: 'Особая папка',
    responsibilities:
      'Руководство вооруженными силами НСРА (АНА, батальоны и ВМФ), планирование боевых развертываний, контроль боеготовности и офицерских кадров.',
    notes: 'Карточка подготовлена под заполнение.',
  },
  {
    id: 'hc-mvd',
    cardNumber: 'Карта № 03',
    office: 'Министр внутренних дел',
    department: 'Министерство внутренних дел (МВД НСРА)',
    holderName: '',
    rankTitle: 'Назначается позже',
    status: 'vacant',
    clearance: 'Особая папка',
    responsibilities:
      'Обеспечение правопорядка, соблюдения Конституции, контроль исправительных учреждений (3-й дисбат) и руководство 7-м специальным отрядом МВД «Гирокастра».',
    notes: 'Карточка подготовлена под заполнение.',
  },
  {
    id: 'hc-mid',
    cardNumber: 'Карта № 04',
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
    cardNumber: 'Карта № 05',
    office: 'Командующий Советским контингентом',
    department: 'Саб-фракция · Советский контингент',
    holderName: '',
    rankTitle: 'Назначается позже',
    status: 'vacant',
    clearance: 'Совершенно секретно',
    responsibilities:
      'Руководство личным составом Советского контингента и координация совместных операций с Министерством обороны НСРА.',
    notes: 'Карточка подготовлена под заполнение.',
  },
  {
    id: 'hc-vmf',
    cardNumber: 'Карта № 06',
    office: 'Командующий ВМФ НСРА',
    department: 'Саб-фракция · Военно-морской флот (Dead Ahead)',
    holderName: '',
    rankTitle: 'Назначается позже',
    status: 'vacant',
    clearance: 'Совершенно секретно',
    responsibilities:
      'Командование Военно-морским флотом НСРА, проведение флотских развертываний в Dead Ahead и подготовка старшинского и офицерского состава флота.',
    notes: 'Карточка подготовлена под заполнение.',
  },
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
    'Албанская народная армия составляет основную ударную и оборонительную силу Народной Социалистической Республики Албания. Через 8-й учебный батальон и линейные подразделения АНА проходят все бойцы фракции: именно армия удерживает ключевые рубежи, проводит общевойсковые операции и составляет костяк всех фракционных сражений в Албании.',
  tasks: [
    'Базовая подготовка новобранцев и поддержание строевой выучки по Конституции НСРА.',
    'Удержание стратегических высот, пограничных застав и укрепрайонов в Албании.',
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
      'Советский контингент — специализированная саб-фракция в составе НСРА. Данная карточка подготовлена в рамках макета архива: детальная структура, требования отбора, снаряжение и боевые протоколы подразделения будут дополнены и уточнены командованием на следующем этапе наполнения сайта.',
    tasks: [
      'Усиление ключевых направлений и поддержка частей АНА во время развертываний в Cold War.',
      'Выполнение специализированных боевых и оперативных задач по приказу командования.',
      'Подробный перечень задач и регламент саб-фракции находится на стадии уточнения.',
    ],
    subordination: 'Командование Советского контингента · Министерство обороны НСРА',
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
      'Военно-морской флот (ВМФ АНА) — официальная морская саб-фракция НСРА с собственной вертикалью флотских званий (см. вкладку «Звания Флота» в разделе 02). Все флотские сражения, патрули и ивенты ВМФ проводятся на базе Roblox-игры Dead Ahead. Подробный устав соединений и экипажей будет дополнен позже.',
    tasks: [
      'Проведение морских сражений, флотских развертываний и учений в игре Dead Ahead.',
      'Подготовка матросского, старшинского, мичманского и офицерского состава ВМФ.',
      'Детальный устав и состав корабельных дивизионов находятся на стадии дополнения.',
    ],
    subordination: 'Командование ВМФ · Министерство обороны НСРА',
    entryNotes: 'Вступление через официальный Discord-сервер ВМФ НСРА.',
    headquarters: 'Влёра · Морская база (Dead Ahead)',
  },
];

export const BATTALION_CATEGORY_LABELS: Record<BattalionCategory, string> = {
  all: 'Все части (5)',
  combat: 'Боевые батальоны',
  special: 'Спецотряд МВД',
  training_penal: 'Учебные и исправительные',
};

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
    commander: 'МВД «Фосфор»',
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
    codename: 'Подготовка «зеленых» бойцов',
    category: 'training_penal',
    categoryLabel: 'Учебное учреждение',
    classification: 'Учебная часть',
    summary:
      'Базовый учебный батальон для новобранцев («зеленых» бойцов): адаптация во фракции, изучение Конституции НСРА, строевая и тактическая подготовка перед распределением.',
    tasks: [
      'Проведение вводных инструктажей, строевых смотров и учебных боев.',
      'Обучение основам командного взаимодействия, радиообмена и выбора классов.',
      'Аттестация новобранцев и выпуск в регулярные боевые подразделения АНА.',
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
