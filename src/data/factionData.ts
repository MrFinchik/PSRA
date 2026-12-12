import heroBunkersImg from '../assets/images/hero_albanian_bunkers_1797098804480.jpg';
import peoplesArmyImg from '../assets/images/subfaction_peoples_army_1797098808795.jpg';
import sovietContingentImg from '../assets/images/subfaction_soviet_contingent_1797102654597.jpg';
import navalFleetImg from '../assets/images/subfaction_naval_fleet_1797102652613.jpg';
import deploymentOpsImg from '../assets/images/deployment_albania_ops_1797102654733.jpg';

export type RankCategory = 'all' | 'enlisted' | 'nco' | 'warrant' | 'officer' | 'command';

export interface RankInsignia {
  bars: number;
  stars: number;
  stripe: 'none' | 'thin' | 'double' | 'wreath' | 'cadet';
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

export type LoreStatus = 'pending' | 'draft';

export interface LoreFile {
  id: string;
  fileNumber: string;
  year: string;
  title: string;
  classification: string;
  category: string;
  status: LoreStatus;
  outlinePrompts: string[];
  content: string;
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

export const ABOUT_METADATA = [
  { label: 'Полное наименование', value: 'Народная Социалистическая Республика Албания' },
  { label: 'Индекс фонда', value: 'Фонд № 1976 / Тирана' },
  { label: 'Игровая площадка', value: 'Roblox · Cold War' },
  { label: 'Основная сила', value: 'Албанская народная армия (АНА)' },
  { label: 'Саб-фракции', value: 'Советский контингент · ВМФ НСРА' },
  { label: 'Статус архива', value: 'Макет фракции · Обновляется командованием' },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Единоначалие и устав',
    text: 'Каждый участник фракции действует в строгой вертикали подчинения — от бойца Учебного центра до высших чинов ЦК и Генерального штаба.',
  },
  {
    index: '02',
    title: 'Эшелонированная оборона',
    text: 'Основа боевой мощи НСРА — Албанская народная армия при взаимодействии с Советским контингентом и подразделениями ВМФ.',
  },
  {
    index: '03',
    title: 'Архивная дисциплина',
    text: 'Все прошедшие события в Албании, приказы о развертываниях, должностные карты ЦК и лор фиксируются в едином закрытом реестре.',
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
    branch: 'Учебный батальон АНА',
    clearance: 'Уровень I · Вводный',
    insignia: { bars: 0, stars: 0, stripe: 'none' },
    duties: 'Прохождение базового курса молодого бойца, изучение устава НСРА, строевых команд и дисциплины.',
    requirements: 'Первичное зачисление во фракцию и прохождение вводной подготовки.',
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
    authority: 'Организация учебных сборов и вынесение дисциплинарных замечаний.',
  },
  {
    id: 'rank-06',
    order: '06',
    code: 'С-06',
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
    id: 'rank-07',
    order: '07',
    code: 'П-07',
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
    id: 'rank-08',
    order: '08',
    code: 'П-08',
    title: 'Старший прапорщик',
    albanianTitle: 'Nënoficer i Lartë',
    category: 'warrant',
    categoryLabel: 'Прапорщики и курсанты',
    branch: 'Старший инструкторский состав',
    clearance: 'Уровень II · Расширенный',
    insignia: { bars: 0, stars: 3, stripe: 'none' },
    duties: 'Курирование Учебного центра, помощь командирам рот, контроль дисциплины младшего состава.',
    requirements: 'Образцовая служба в корпусе прапорщиков и утверждение офицерским штабом.',
    authority: 'Право приема зачетов у рядового и сержантского состава.',
  },
  {
    id: 'rank-09',
    order: '09',
    code: 'П-09',
    title: 'Курсант (Офицерское училище)',
    albanianTitle: 'Kursant i Shkollës së Oficerëve',
    category: 'warrant',
    categoryLabel: 'Прапорщики и курсанты',
    branch: 'Офицерское училище НСРА',
    clearance: 'Уровень III · Кандидат в офицеры',
    insignia: { bars: 0, stars: 0, stripe: 'cadet' },
    duties: 'Прохождение офицерской академии: тактическое планирование, управление взводом и штабная работа.',
    requirements: 'Зачисление в офицерское училище после прохождения корпуса прапорщиков.',
    authority: 'Стажировка на командных должностях под контролем действующих офицеров.',
  },
  {
    id: 'rank-10',
    order: '10',
    code: 'О-10',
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
    id: 'rank-11',
    order: '11',
    code: 'О-11',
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
    id: 'rank-12',
    order: '12',
    code: 'О-12',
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
    id: 'rank-13',
    order: '13',
    code: 'О-13',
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
    id: 'rank-14',
    order: '14',
    code: 'О-14',
    title: 'Майор',
    albanianTitle: 'Major',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Старший офицерский состав',
    clearance: 'Уровень IV · Сов. секретно',
    insignia: { bars: 0, stars: 1, stripe: 'double' },
    duties: 'Командование батальоном, разработка планов обороны и контроль работы младших офицеров.',
    requirements: 'Выдающиеся заслуги перед фракцией и утверждение штабом.',
    authority: 'Право внесения предложений в регламенты и руководство операциями.',
  },
  {
    id: 'rank-15',
    order: '15',
    code: 'О-15',
    title: 'Подполковник',
    albanianTitle: 'Nënkolonel',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Старший офицерский состав',
    clearance: 'Уровень IV · Сов. секретно',
    insignia: { bars: 0, stars: 2, stripe: 'double' },
    duties: 'Заместитель командира полка или саб-фракции, координация взаимодействия АНА, ВМФ и контингента.',
    requirements: 'Длительное командование батальоном и одобрение Генерального штаба.',
    authority: 'Кадровая аттестация офицеров и руководство крупными развертываниями.',
  },
  {
    id: 'rank-16',
    order: '16',
    code: 'О-16',
    title: 'Полковник',
    albanianTitle: 'Kolonel',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Старший офицерский состав · Генштаб',
    clearance: 'Уровень IV · Сов. секретно',
    insignia: { bars: 0, stars: 3, stripe: 'double' },
    duties: 'Командование полком или крупным ведомственным направлением, согласование стратегических планов.',
    requirements: 'Прямое назначение Высшим командованием НСРА.',
    authority: 'Издание ведомственных приказов и кадровые назначения офицеров.',
  },
  {
    id: 'rank-17',
    order: '17',
    code: 'Г-17',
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
    id: 'rank-18',
    order: '18',
    code: 'Г-18',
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
    id: 'rank-19',
    order: '19',
    code: 'Г-19',
    title: 'Генерал-полковник',
    albanianTitle: 'Gjeneralkolonel',
    category: 'command',
    categoryLabel: 'Генералитет',
    branch: 'Высшее командование вооруженных сил',
    clearance: 'Уровень V · Особая папка',
    insignia: { bars: 0, stars: 3, stripe: 'wreath' },
    duties: 'Высшее воинское звание вооруженных сил НСРА: общее командование армией и утверждение доктрины.',
    requirements: 'Присваивается исключительно высшему военному руководству фракции.',
    authority: 'Высшая военная власть в пределах вооруженных сил и саб-фракций НСРА.',
  },
];

export const INITIAL_HIGH_COMMAND_CARDS: HighCommandCard[] = [
  {
    id: 'hc-01',
    cardNumber: 'Карта № ЦК-01',
    office: 'Первый секретарь ЦК / Глава фракции',
    department: 'Центральный комитет НСРА',
    holderName: '',
    rankTitle: 'Назначается позже',
    status: 'vacant',
    clearance: 'Особая папка',
    responsibilities: 'Общее политическое и стратегическое руководство фракцией, утверждение устава и внешней линии.',
    notes: 'Карточка подготовлена для внесения данных высшего чина.',
  },
  {
    id: 'hc-02',
    cardNumber: 'Карта № ЦК-02',
    office: 'Министр народной обороны',
    department: 'Министерство обороны НСРА',
    holderName: '',
    rankTitle: 'Назначается позже',
    status: 'vacant',
    clearance: 'Особая папка',
    responsibilities: 'Руководство вооруженными силами, утверждение планов развертываний и кадровой политики.',
    notes: 'Зарезервировано под заполнение личного дела.',
  },
  {
    id: 'hc-03',
    cardNumber: 'Карта № ЦК-03',
    office: 'Начальник Генерального штаба',
    department: 'Генеральный штаб АНА',
    holderName: '',
    rankTitle: 'Назначается позже',
    status: 'vacant',
    clearance: 'Особая папка',
    responsibilities: 'Оперативное планирование битв, координация АНА, Советского контингента и ВМФ.',
    notes: 'Зарезервировано под заполнение личного дела.',
  },
  {
    id: 'hc-04',
    cardNumber: 'Карта № ЦК-04',
    office: 'Член Центрального комитета',
    department: 'Политический совет ЦК',
    holderName: '',
    rankTitle: 'Назначается позже',
    status: 'vacant',
    clearance: 'Совершенно секретно',
    responsibilities: 'Участие в принятии высших решений фракции, контроль устава, дипломатии и архивов.',
    notes: 'Можно дублировать карточки кнопкой «Добавить должность» для каждого члена ЦК.',
  },
  {
    id: 'hc-05',
    cardNumber: 'Карта № ЦК-05',
    office: 'Командующий Советским контингентом',
    department: 'Саб-фракция · Советский контингент',
    holderName: '',
    rankTitle: 'Назначается позже',
    status: 'vacant',
    clearance: 'Совершенно секретно',
    responsibilities: 'Руководство личным составом Советского контингента и его взаимодействие с Генштабом НСРА.',
    notes: 'Зарезервировано под заполнение личного дела.',
  },
  {
    id: 'hc-06',
    cardNumber: 'Карта № ЦК-06',
    office: 'Командующий ВМФ НСРА',
    department: 'Саб-фракция · Военно-морской флот',
    holderName: '',
    rankTitle: 'Назначается позже',
    status: 'vacant',
    clearance: 'Совершенно секретно',
    responsibilities: 'Командование военно-морскими силами, береговой обороной и морскими развертываниями.',
    notes: 'Зарезервировано под заполнение личного дела.',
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
  unitKind: 'main',
  image: peoplesArmyImg,
  imageCaption: 'Снимок № 14 · Горная застава и боевой пост Албанской народной армии, 1979',
  summary:
    'АНА не является саб-фракцией — это фундамент и главная регулярная боевая единица НСРА, объединяющая пехоту, гарнизоны и полевые части на всех развертываниях.',
  description:
    'Албанская народная армия составляет основную ударную и оборонительную силу Народной Социалистической Республики Албания. Через Учебный центр и линейные части АНА проходят все бойцы фракции: именно армия удерживает ключевые рубежи, проводит общевойсковые операции и составляет костяк всех фракционных сражений в Албании.',
  tasks: [
    'Обеспечение базовой подготовки новобранцев в Учебном центре и строевой выучки.',
    'Удержание стратегических высот, пограничных застав и укрепрайонов в Албании.',
    'Проведение основных полевых операций и фракционных битв совместно с приданными саб-фракциями.',
  ],
  subordination: 'Министерство народной обороны · Генеральный штаб НСРА',
  entryNotes: 'Основной состав фракции — зачисление происходит сразу при вступлении в НСРА.',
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
    unitKind: 'subfaction',
    draftNotice: 'Детальное описание саб-фракции будет дополнено командованием позже.',
    image: sovietContingentImg,
    imageCaption: 'Снимок № 21 · Колонна бронетехники на горном перевале в зоне развертывания',
    summary:
      'Отдельная саб-фракция в структуре НСРА, действующая во взаимодействии с Албанской народной армией. Подробный устав и задачи готовятся к публикации.',
    description:
      'Советский контингент — специализированная саб-фракция в составе НСРА. Данная карточка подготовлена в рамках макета архива: детальная структура, требования отбора, снаряжение и боевые протоколы подразделения будут дополнены и уточнены командованием на следующем этапе наполнения сайта.',
    tasks: [
      'Усиление ключевых направлений и поддержка частей АНА во время развертываний.',
      'Выполнение специализированных боевых и оперативных задач по приказу командования.',
      'Подробный перечень задач и регламент саб-фракции находится на стадии уточнения.',
    ],
    subordination: 'Командование Советского контингента · Генеральный штаб НСРА',
    entryNotes: 'Порядок отбора и критерии перевода будут прописаны командованием дополнительно.',
    headquarters: 'Сектор уточняется · Полевое управление контингента',
  },
  {
    id: 'vmf',
    fileNumber: 'Дело № ВМФ-02',
    code: 'ВМФ',
    name: 'Военно-морской флот (ВМФ)',
    albanianName: 'Flota Luftarake Detare',
    classification: 'Секретно',
    roleLabel: 'Саб-фракция',
    unitKind: 'subfaction',
    draftNotice: 'Детальное описание саб-фракции будет дополнено командованием позже.',
    image: navalFleetImg,
    imageCaption: 'Снимок № 28 · База ВМФ и скальное укрытие кораблей на Адриатическом побережье',
    summary:
      'Морская саб-фракция НСРА, отвечающая за прибрежную зону, акваторию и флотские операции. Детальное описание и регламент находятся на этапе наполнения.',
    description:
      'Военно-морской флот (ВМФ) — вторая официальная саб-фракция НСРА, действующая на морских и прибрежных рубежах республики. На текущем этапе макета заведена базовая архивная карточка; подробное описание флотских подразделений, кораблей, береговой охраны и правил вступления будет добавлено позже.',
    tasks: [
      'Охрана морских подступов, прибрежных баз и акватории республики.',
      'Проведение морских патрулей, десантной поддержки и взаимодействия с береговыми постами АНА.',
      'Детальный устав и состав флотских соединений находятся на стадии дополнения.',
    ],
    subordination: 'Командование ВМФ · Министерство народной обороны НСРА',
    entryNotes: 'Порядок перевода и морской подготовки будет опубликован командованием позже.',
    headquarters: 'Влёра · База Паша-Лиман (уточняется)',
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
    units: ['АНА', 'ВМФ'],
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
    title: 'Сводка № 03 — Совместные учения и боевые маневры (Шаблон)',
    type: 'exercise',
    location: 'Албания · Полигон / Гарнизон',
    units: ['АНА', 'Советский контингент', 'ВМФ'],
    outcome: 'Ожидает заполнения',
    status: 'template',
    summary:
      'Заготовка для фиксации крупных учений, проверок боеготовности и тренировочных сборов фракции.',
    report: '',
  },
];

export const INITIAL_LORE_FILES: LoreFile[] = [
  {
    id: 'lore-01',
    fileNumber: 'Дело № 01-76',
    year: '1976',
    title: 'Провозглашение НСРА и политический курс республики',
    classification: 'Секретно',
    category: 'Основание и политика',
    status: 'pending',
    outlinePrompts: [
      'Конституция и исторический контекст становления НСРА в сеттинге Cold War.',
      'Внутренняя структура власти и роль Центрального комитета.',
      'Ключевые предпосылки формирования фракции.',
    ],
    content: '',
  },
  {
    id: 'lore-02',
    fileNumber: 'Дело № 02-77',
    year: '1977—1980',
    title: 'Фортификация Албании и оборонная доктрина АНА',
    classification: 'Совершенно секретно',
    category: 'Оборона и инженерия',
    status: 'pending',
    outlinePrompts: [
      'Строительство укреплений, горных застав и береговых баз.',
      'Роль Албанской народной армии, Советского контингента и ВМФ в обороне.',
      'Ключевые географические точки лора.',
    ],
    content: '',
  },
  {
    id: 'lore-03',
    fileNumber: 'Дело № 03-79',
    year: '1979—1982',
    title: 'Дипломатические директивы и внешние отношения',
    classification: 'Особая папка',
    category: 'Внешняя политика',
    status: 'pending',
    outlinePrompts: [
      'Союзники, противники и нейтральные фракции в игре Cold War.',
      'Протоколы переговоров, пактов и объявления военного положения.',
      'Архив официальных нот и заявлений.',
    ],
    content: '',
  },
  {
    id: 'lore-04',
    fileNumber: 'Дело № 04-83',
    year: '1983',
    title: 'Внутренний устав, присяга и протоколы секретности',
    classification: 'Для служебного пользования',
    category: 'Нормативные акты',
    status: 'pending',
    outlinePrompts: [
      'Полный текст присяги бойца НСРА.',
      'Правила поведения в строю, радиообмена и ношения формы.',
      'Система наград и дисциплинарных взысканий.',
    ],
    content: '',
  },
  {
    id: 'lore-05',
    fileNumber: 'Дело № 05-85',
    year: '1985',
    title: 'Особые архивные материалы и закрытые дела',
    classification: 'Совершенно секретно',
    category: 'Особый фонд',
    status: 'pending',
    outlinePrompts: [
      'Засекреченные эпизоды истории фракции и нераскрытые документы.',
      'Свободный раздел для будущих сюжетных арок сообщества.',
    ],
    content: '',
  },
];
