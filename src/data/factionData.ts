import heroBunkersImg from '../assets/images/hero_albanian_bunkers_1797098804480.jpg';
import peoplesArmyImg from '../assets/images/subfaction_peoples_army_1797098808795.jpg';
import sigurimiArchiveImg from '../assets/images/subfaction_sigurimi_archive_1797098806907.jpg';
import bunkerGarrisonImg from '../assets/images/subfaction_bunker_garrison_1797098807885.jpg';
import partyCommissariatImg from '../assets/images/subfaction_party_commissariat_1797098808337.jpg';

export type RankCategory = 'all' | 'enlisted' | 'nco' | 'officer' | 'command';

export interface RankInsignia {
  bars: number;
  stars: number;
  stripe: 'none' | 'thin' | 'double' | 'wreath';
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

export interface SubfactionDossier {
  id: string;
  fileNumber: string;
  code: string;
  name: string;
  albanianName: string;
  classification: string;
  roleLabel: string;
  image: string;
  imageCaption: string;
  summary: string;
  description: string;
  tasks: string[];
  subordination: string;
  entryNotes: string;
  headquarters: string;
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

export const ABOUT_METADATA = [
  { label: 'Полное наименование', value: 'Народная Социалистическая Республика Албания' },
  { label: 'Индекс фонда', value: 'Фонд № 1976 / Тирана' },
  { label: 'Игровая площадка', value: 'Roblox · Cold War' },
  { label: 'Доктрина', value: 'Опора на собственные силы и круговая оборона' },
  { label: 'Языки документооборота', value: 'Русский · Албанский (Shqip)' },
  { label: 'Статус архива', value: 'Макет фракции · Готов к наполнению' },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Единоначалие и устав',
    text: 'Каждый участник фракции действует в строгой вертикали подчинения — от постового в гарнизоне до офицера Центрального штаба.',
  },
  {
    index: '02',
    title: 'Крепость без союзников',
    text: 'Исторический курс НСРА строится на автономности, плотной сети укреплений и недоверии к внешним блокам Холодной войны.',
  },
  {
    index: '03',
    title: 'Режим секретности',
    text: 'Оперативные сводки, маршруты патрулей и внутренняя переписка подразделений ведутся в закрытом архивном контуре.',
  },
];

export const RANK_CATEGORY_LABELS: Record<RankCategory, string> = {
  all: 'Все звания',
  enlisted: 'Рядовой состав',
  nco: 'Сержанты',
  officer: 'Офицеры',
  command: 'Командование',
};

export const FACTION_RANKS: FactionRank[] = [
  {
    id: 'rank-01',
    order: '01',
    code: 'Р-01',
    title: 'Курсант',
    albanianTitle: 'Kandidat',
    category: 'enlisted',
    categoryLabel: 'Рядовой состав',
    branch: 'Учебный батальон',
    clearance: 'Уровень I · Базовый',
    insignia: { bars: 0, stars: 0, stripe: 'none' },
    duties: 'Изучение базового устава НСРА, строевых команд и правил несения караульной службы.',
    requirements: 'Первичное зачисление во фракцию и прохождение вводного инструктажа.',
    authority: 'Исполнение приказов старших по званию, участие в учебных построениях.',
  },
  {
    id: 'rank-02',
    order: '02',
    code: 'Р-02',
    title: 'Рядовой',
    albanianTitle: 'Ushtar',
    category: 'enlisted',
    categoryLabel: 'Рядовой состав',
    branch: 'Линейные части АНА',
    clearance: 'Уровень I · Базовый',
    insignia: { bars: 1, stars: 0, stripe: 'none' },
    duties: 'Несение дежурства на КПП, охрана береговых и горных бункеров, участие в общих вылазках.',
    requirements: 'Сдача зачета по уставу и участие в двух тренировочных сборах.',
    authority: 'Самостоятельное несение постовой службы в закрепленном секторе.',
  },
  {
    id: 'rank-03',
    order: '03',
    code: 'Р-03',
    title: 'Ефрейтор',
    albanianTitle: 'Ushtar i Parë',
    category: 'enlisted',
    categoryLabel: 'Рядовой состав',
    branch: 'Линейные части АНА',
    clearance: 'Уровень I · Базовый',
    insignia: { bars: 2, stars: 0, stripe: 'none' },
    duties: 'Помощь командиру отделения, наставничество над курсантами, контроль порядка на постах.',
    requirements: 'Стабильная активность на сервере и рекомендация сержанта.',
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
    requirements: 'Успешная сдача полевого экзамена и право выбора основной саб-фракции.',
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
    requirements: 'Подтвержденное руководство минимум тремя операциями и аттестация офицера.',
    authority: 'Вынесение дисциплинарных замечаний и организация учебных стрельб.',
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
    duties: 'Контроль тылового обеспечения, учета личного состава и взаимодействия сержантов роты.',
    requirements: 'Безупречная служба в сержантском корпусе и допуск от командования подразделения.',
    authority: 'Координация всех отделений гарнизона при отсутствии офицеров.',
  },
  {
    id: 'rank-07',
    order: '07',
    code: 'О-07',
    title: 'Младший лейтенант',
    albanianTitle: 'Nëntoger',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Офицерский корпус',
    clearance: 'Уровень III · Секретно',
    insignia: { bars: 0, stars: 1, stripe: 'thin' },
    duties: 'Командование взводом, планирование локальных маневров и аттестация кандидатов в сержанты.',
    requirements: 'Окончание офицерской подготовки и одобрение штаба саб-фракции.',
    authority: 'Доступ к закрытым сводкам и утверждение составов патрульных групп.',
  },
  {
    id: 'rank-08',
    order: '08',
    code: 'О-08',
    title: 'Лейтенант',
    albanianTitle: 'Toger',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Офицерский корпус',
    clearance: 'Уровень III · Секретно',
    insignia: { bars: 0, stars: 2, stripe: 'thin' },
    duties: 'Управление боевыми сменами, проведение тактических учений и контроль исполнения директив.',
    requirements: 'Служба в офицерском корпусе и положительная характеристика командования.',
    authority: 'Назначение нарядов, рекомендации к повышению рядовых и сержантов.',
  },
  {
    id: 'rank-09',
    order: '09',
    code: 'О-09',
    title: 'Капитан',
    albanianTitle: 'Kapiten',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Офицерский корпус',
    clearance: 'Уровень III · Секретно',
    insignia: { bars: 0, stars: 3, stripe: 'thin' },
    duties: 'Командование ротой или профильным отделом саб-фракции, ведение оперативной документации.',
    requirements: 'Назначение приказом старшего офицерского состава по итогам кампаний.',
    authority: 'Полное тактическое управление ротой и право подачи представлений на награды.',
  },
  {
    id: 'rank-10',
    order: '10',
    code: 'О-10',
    title: 'Майор',
    albanianTitle: 'Major',
    category: 'officer',
    categoryLabel: 'Офицеры',
    branch: 'Старший офицерский состав',
    clearance: 'Уровень IV · Сов. секретно',
    insignia: { bars: 0, stars: 1, stripe: 'double' },
    duties: 'Курирование саб-фракций, разработка планов обороны секторов и контроль дисциплины офицеров.',
    requirements: 'Выдающиеся заслуги перед фракцией и утверждение Советом обороны.',
    authority: 'Право внесения изменений в внутренние регламенты вверенного направления.',
  },
  {
    id: 'rank-11',
    order: '11',
    code: 'К-11',
    title: 'Полковник',
    albanianTitle: 'Kolonel',
    category: 'command',
    categoryLabel: 'Командование',
    branch: 'Генеральный штаб',
    clearance: 'Уровень IV · Сов. секретно',
    insignia: { bars: 0, stars: 3, stripe: 'double' },
    duties: 'Руководство крупным родом войск или ведомством НСРА, согласование межведомственных операций.',
    requirements: 'Прямое назначение Верховным командованием фракции.',
    authority: 'Издание ведомственных приказов и кадровые назначения офицеров.',
  },
  {
    id: 'rank-12',
    order: '12',
    code: 'К-12',
    title: 'Генерал-майор / Член ЦК',
    albanianTitle: 'Gjeneralmajor',
    category: 'command',
    categoryLabel: 'Командование',
    branch: 'Высший совет обороны НСРА',
    clearance: 'Уровень V · Особая папка',
    insignia: { bars: 0, stars: 2, stripe: 'wreath' },
    duties: 'Стратегическое управление всей фракцией, внешняя политика, утверждение устава и лора.',
    requirements: 'Руководство фракции и члены Верховного штаба НСРА.',
    authority: 'Высшая исполнительная и командная власть в пределах фракции.',
  },
];

export const SUBFACTIONS: SubfactionDossier[] = [
  {
    id: 'ana',
    fileNumber: 'Дело № АНА-01',
    code: 'АНА',
    name: 'Албанская народная армия',
    albanianName: 'Ushtria Popullore Shqiptare',
    classification: 'Секретно',
    roleLabel: 'Основные вооруженные силы',
    image: peoplesArmyImg,
    imageCaption: 'Снимок № 14 · Горная пограничная застава северного сектора, 1979',
    summary: 'Костяк полевых подразделений НСРА: пехотные отделения, горные стрелки и пограничные заставы.',
    description:
      'Албанская народная армия составляет основную ударную и оборонительную силу фракции на картах Cold War. Подразделение отвечает за удержание стратегических высот, организацию линейных патрулей, отражение прорывов противника и проведение общевойсковых операций.',
    tasks: [
      'Несение постоянной службы на ключевых рубежах и пограничных постах.',
      'Проведение полевых маневров, штурмовых учений и тактической подготовки новобранцев.',
      'Взаимодействие с бункерными гарнизонами при отражении масштабных атак.',
    ],
    subordination: 'Министерство народной обороны НСРА · Генеральный штаб',
    entryNotes: 'Доступно для всех бойцов со звания «Рядовой» после сдачи базового устава.',
    headquarters: 'Тирана · Гарнизонный округ № 1',
  },
  {
    id: 'sigurimi',
    fileNumber: 'Дело № СГ-02',
    code: 'СИГУРИМИ',
    name: 'Управление госбезопасности «Сигурими»',
    albanianName: 'Drejtoria e Sigurimit të Shtetit',
    classification: 'Совершенно секретно',
    roleLabel: 'Разведка и контрразведка',
    image: sigurimiArchiveImg,
    imageCaption: 'Снимок № 27 · Канцелярия особого отдела и картотека дел, Тирана',
    summary: 'Закрытый аппарат внутренней безопасности, контрразведки, допросов и контроля надежности кадров.',
    description:
      'Сигурими охраняет внутренний контур НСРА от диверсантов, шпионажа и нарушений устава. Сотрудники управления ведут скрытое наблюдение, проверяют кандидатов при допуске к закрытым документам и обеспечивают безопасность высшего руководства республики.',
    tasks: [
      'Выявление шпионажа, саботажа и нарушений режима секретности внутри фракции.',
      'Сбор разведывательных сводок по внешним фракциям и потенциальным угрозам.',
      'Сопровождение и охрана членов Высшего совета обороны во время переговоров.',
    ],
    subordination: 'Министерство внутренних дел · Особый отдел ЦК',
    entryNotes: 'Закрытый отбор по приглашению офицеров управления (от звания «Младший сержант»).',
    headquarters: 'Тирана · Объект «Дом листьев»',
  },
  {
    id: 'bunker-garrison',
    fileNumber: 'Дело № ГБУ-03',
    code: 'ГБУ',
    name: 'Гарнизон бункерных укреплений',
    albanianName: 'Garnizoni i Bunkerëve dhe Fortifikimeve',
    classification: 'Секретно',
    roleLabel: 'Фортификация и стационарная оборона',
    image: bunkerGarrisonImg,
    imageCaption: 'Снимок № 32 · Вход в подземный командный тоннель, горный массив Дайти',
    summary: 'Инженерно-оборонительные расчеты бетонных дотов, подземных убежищ и береговых батарей.',
    description:
      'Символ оборонной доктрины НСРА — эшелонированная сеть бетонных бункеров и подземных командных центров. Гарнизон отвечает за инженерное оборудование позиций, контроль шлюзов, связь между узлами обороны и стойкое удержание объектов в условиях осады.',
    tasks: [
      'Охрана и эксплуатация подземных командных пунктов и береговых дотов.',
      'Инженерная подготовка секторов огня, заграждений и путей скрытого отхода.',
      'Обеспечение бесперебойной связи и снабжения оборонительных рубежей.',
    ],
    subordination: 'Инженерное управление Генерального штаба НСРА',
    entryNotes: 'Перевод после прохождения экзамена по тактике обороны и дисциплинарной проверки.',
    headquarters: 'Сектор Влёра — Дайти · Узел «Объект 0774»',
  },
  {
    id: 'commissariat',
    fileNumber: 'Дело № ПК-04',
    code: 'ЦК АПТ',
    name: 'Политический комиссариат и архив',
    albanianName: 'Komisariati Politik i PPSH',
    classification: 'Особая папка',
    roleLabel: 'Идеология, устав и летопись',
    image: partyCommissariatImg,
    imageCaption: 'Снимок № 41 · Зал заседаний идеологического актива, 1981',
    summary: 'Партийный аппарат, кураторы дисциплины, хранители официального архива и хроники НСРА.',
    description:
      'Политический комиссариат отвечает за единство идеологической линии, поддержание боевого духа, ведение официальной летописи фракции и подготовку директив. Комиссары присутствуют в каждом крупном соединении, контролируя соблюдение духа и буквы устава.',
    tasks: [
      'Ведение официальных архивов, приказов, хроники кампаний и наградных листов.',
      'Проведение политинструктажей, агитационных построений и разборов дисциплины.',
      'Подготовка и оформление дипломатических заявлений от имени НСРА.',
    ],
    subordination: 'Центральный комитет Албанской партии труда',
    entryNotes: 'Назначение по рекомендации старшего офицерского состава за безупречное знание устава.',
    headquarters: 'Тирана · Дом Центрального комитета',
  },
];

export const INITIAL_LORE_FILES: LoreFile[] = [
  {
    id: 'lore-01',
    fileNumber: 'Дело № 01-76',
    year: '1976',
    title: 'Провозглашение НСРА и курс на полную автономию',
    classification: 'Секретно',
    category: 'Основание и политика',
    status: 'pending',
    outlinePrompts: [
      'Конституция 1976 года и официальное переименование республики.',
      'Причины идеологического разрыва с внешними блоками в сеттинге Cold War.',
      'Роль руководства фракции в становлении независимой линии обороны.',
    ],
    content: '',
  },
  {
    id: 'lore-02',
    fileNumber: 'Дело № 02-77',
    year: '1977—1980',
    title: 'Программа тотальной бункеризации',
    classification: 'Совершенно секретно',
    category: 'Оборона и инженерия',
    status: 'pending',
    outlinePrompts: [
      'Строительство сети береговых и горных укреплений на ключевых направлениях.',
      'Секретные подземные штабы и система оповещения гарнизонов.',
      'Значение фортификаций в игровой тактике фракции.',
    ],
    content: '',
  },
  {
    id: 'lore-03',
    fileNumber: 'Дело № 03-79',
    year: '1979—1982',
    title: 'Хроника операций и пограничных инцидентов Cold War',
    classification: 'Секретно',
    category: 'Боевые сводки',
    status: 'pending',
    outlinePrompts: [
      'Ключевые сражения, рейды и оборонительные кампании фракции в Roblox Cold War.',
      'Отличившиеся подразделения, офицеры и памятные даты.',
      'Итоги и уроки проведенных операций.',
    ],
    content: '',
  },
  {
    id: 'lore-04',
    fileNumber: 'Дело № 04-81',
    year: '1981',
    title: 'Дипломатические директивы и внешние отношения',
    classification: 'Особая папка',
    category: 'Внешняя политика',
    status: 'pending',
    outlinePrompts: [
      'Отношение НСРА к странам ОВД, НАТО и неприсоединившимся фракциям.',
      'Протоколы ведения переговоров, пактов и объявления тревоги.',
      'Список закрытых нот и официальных заявлений.',
    ],
    content: '',
  },
  {
    id: 'lore-05',
    fileNumber: 'Дело № 05-83',
    year: '1983',
    title: 'Внутренний устав, присяга и протоколы секретности',
    classification: 'Для служебного пользования',
    category: 'Нормативные акты',
    status: 'pending',
    outlinePrompts: [
      'Полный текст воинской и партийной присяги бойца НСРА.',
      'Правила обращения в строю, радиообмена и ношения формы.',
      'Система поощрений, наград и дисциплинарных взысканий.',
    ],
    content: '',
  },
  {
    id: 'lore-06',
    fileNumber: 'Дело № 06-85',
    year: '1985',
    title: 'Особые архивные материалы и незавершенные дела',
    classification: 'Совершенно секретно',
    category: 'Особый фонд',
    status: 'pending',
    outlinePrompts: [
      'Засекреченные эпизоды истории фракции и нераскрытые досье.',
      'Записи Сигурими и специальные приложения для будущих сюжетных арок.',
      'Свободный раздел для расширения лора по мере развития сообщества.',
    ],
    content: '',
  },
];
