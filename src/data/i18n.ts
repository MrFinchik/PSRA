export type Language = 'ru' | 'en' | 'ua';

export interface Translations {
  nav: {
    about: string;
    ranks: string;
    subfactions: string;
    battalions: string;
    deployment: string;
    lightTheme: string;
    darkTheme: string;
    menuLabel: string;
  };
  hero: {
    title: string;
    description: string;
    constitutionBtn: string;
    discordBtn: string;
    photoCaption: string;
    emblemHint: string;
    emblemRevealCaption: string;
    emblemCountdownUnit: string;
    settingsLabel: string;
    languageLabel: string;
    themeLabel: string;
    themeAuto: string;
    themeLight: string;
    themeDark: string;
  };
  about: {
    kicker: string;
    title: string;
    subtitle: string;
    body: string;
    motto: string;
    guideHeading: string;
    guideSubheading: string;
    guideSteps: {
      number: string;
      title: string;
      text: string;
    }[];
    linksHeading: string;
    linksSubheading: string;
    discordMainTag: string;
    discordMainTitle: string;
    discordSubTag: string;
    discordSovietTitle: string;
    discordNavyTag: string;
    discordNavyTitle: string;
    constitutionTag: string;
    constitutionTitle: string;
    goToDiscord: string;
    openDocument: string;
  };
  ranks: {
    kicker: string;
    title: string;
    toCommandLink: string;
    armyTab: string;
    navyTab: string;
    sortAsc: string;
    sortDesc: string;
    searchArmyPlaceholder: string;
    searchNavyPlaceholder: string;
    colEpaulette: string;
    colRank: string;
    colNavyRank: string;
    colShort: string;
    colArmyEq: string;
    navyBanner: string;
    navyPlatform: string;
    emptyText: string;
    resetFilter: string;
    armyCategories: Record<'all' | 'enlisted' | 'nco' | 'warrant' | 'officer' | 'command', string>;
    navyGroups: Record<'all' | 'enlisted' | 'warrant' | 'junior' | 'senior' | 'flag', string>;
  };
  command: {
    kicker: string;
    title: string;
    assignedCounter: (assigned: number, total: number) => string;
    addOffice: string;
    holderLabel: string;
    vacantSlot: string;
    rankLabel: string;
    respLabel: string;
    statusAssigned: string;
    statusVacant: string;
    editBtn: string;
    fillBtn: string;
    ccStamp: string;
    ccCountLabel: string;
    ccTitle: string;
    ccPurpose: string;
    ccPlaceholder: string;
    ccAddBtn: string;
    ccEmptyTitle: string;
    ccEmptyText: string;
    modalTitle: string;
    saveBtn: string;
    cancelBtn: string;
    resetBtn: string;
    deleteBtn: string;
  };
  subfactions: {
    kicker: string;
    title: string;
    countLabel: string;
    mainUnitHeading: string;
    mainUnitSub: string;
    platformLabel: string;
    hqLabel: string;
    openAnaDossier: string;
    subfactionsHeading: string;
    subfactionsSub: string;
    openDossier: string;
    closeDossier: string;
    tasksHeading: string;
    subordinationLabel: string;
    archiveNotePrefix: string;
  };
  battalions: {
    kicker: string;
    title: string;
    shownLabel: (shown: number, total: number) => string;
    commanderLabel: string;
    tasksHeading: string;
    categories: Record<'all' | 'combat' | 'special' | 'training_penal', string>;
  };
  deployment: {
    kicker: string;
    title: string;
    addBtn: string;
    logKicker: string;
    logHeading: string;
    logText: string;
    totalLabel: string;
    publishedLabel: string;
    templatesLabel: string;
    filterAll: string;
    filterBattle: string;
    filterDeployment: string;
    filterExercise: string;
    searchPlaceholder: string;
    unitsLabel: string;
    outcomeLabel: string;
    statusPublished: string;
    statusTemplate: string;
    openReportBtn: string;
    emptyText: string;
    showAllBtn: string;
  };
  footer: {
    brandTitle: string;
    motto: string;
    backToTop: string;
    constitutionBtn: string;
    discordNsra: string;
    discordSoviet: string;
    discordNavy: string;
  };
  constitution: {
    kicker: string;
    title: string;
    allChapters: string;
    chapterShort: string;
    searchPlaceholder: string;
    tocTitle: string;
    backToToc: string;
    closeBtn: string;
    emptyPrefix: string;
    showAllBtn: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ru: {
    nav: {
      about: 'О фракции',
      ranks: 'Звания и ЦК',
      subfactions: 'Саб-фракции',
      battalions: 'Батальоны',
      deployment: 'Army Deployment',
      lightTheme: 'Светлая тема',
      darkTheme: 'Тёмная тема',
      menuLabel: 'Открыть меню разделов',
    },
    hero: {
      title: 'Народная Социалистическая Республика Албания',
      description:
        'Официальный сайт фракции НСРА, созданный для хранения информации о ней. Здесь также будут размещаться сводки о прошедших событиях.',
      constitutionBtn: 'Конституция НСРА',
      discordBtn: 'Discord НСРА',
      photoCaption: 'Фотоархив № 01 · Построение личного состава НСРА',
      emblemHint: 'Нажмите на герб НСРА',
      emblemRevealCaption: 'Секретный снимок · Возврат через',
      emblemCountdownUnit: 'с',
      settingsLabel: 'Настройки сайта',
      languageLabel: 'Язык интерфейса',
      themeLabel: 'Оформление темы',
      themeAuto: 'Авто',
      themeLight: 'Светлая',
      themeDark: 'Тёмная',
    },
    about: {
      kicker: 'Раздел 01 · Информация и гид для новобранцев',
      title: '01. О фракции',
      subtitle: 'ПАКТ · Балканский фронт',
      body: 'Народная Социалистическая Республика Албания — ПАКТ фракция по роблокс плейсу Cold War. Фракция принимает как новичков, так и опытных игроков и является ключевой боевой единицей балканского фронта. Наша фракция является дружным коллективом и проводит регулярные ивенты.',
      motto: '«Там, где чёрт сломает ногу — Албания найдёт дорогу!»',
      guideHeading: 'Гид для новичков',
      guideSubheading: 'Пошаговый порядок вступления и прохождения КМБ',
      guideSteps: [
        {
          number: 'Раздел 1',
          title: 'Вступление во фракцию',
          text: 'Как только вы попадете на дискорд сервер нашей фракции, вы сможете подать заявку в отведенном для этого тикете. Минимальные требования: 13+ лет, 7+ лвл, 0.5+ кд.',
        },
        {
          number: 'Раздел 2',
          title: 'Курс молодого бойца (КМБ)',
          text: 'После принятия в армию вы обязаны пройти КМБ — Курс Молодого Бойца. Мы советуем вам стараться, ибо от ваших стараний зависит ваша последующая судьба.',
        },
        {
          number: 'Раздел 3',
          title: 'После КМБ',
          text: 'В зависимости от того, какие качества вы покажете во время КМБ, у вас либо: будет выбор на любой батальон; будет выбор на любой батальон + Ефрейтор; вас отправят в 8 батальон на обучение командной игре.',
        },
      ],
      linksHeading: 'Официальные серверы и Конституция НСРА',
      linksSubheading: 'Прямые ссылки на Discord и свод правил',
      discordMainTag: 'Discord · Основной',
      discordMainTitle: 'Сервер НСРА',
      discordSubTag: 'Discord · Саб-фракция',
      discordSovietTitle: 'Советский Контингент',
      discordNavyTag: 'Discord · Dead Ahead',
      discordNavyTitle: 'Сервер ВМФ',
      constitutionTag: 'Документ · 7 глав',
      constitutionTitle: 'Конституция НСРА',
      goToDiscord: 'Перейти в Discord',
      openDocument: 'Открыть текст',
    },
    ranks: {
      kicker: 'Раздел 02 · Сухопутные силы АНА и Звания Флота (ВМФ АНА)',
      title: '02. Звания фракции',
      toCommandLink: 'К высшим чинам и ЦК',
      armyTab: 'Сухопутные силы (АНА)',
      navyTab: 'Звания Флота (ВМФ АНА)',
      sortAsc: 'От низших к высшим',
      sortDesc: 'От высших к низшим',
      searchArmyPlaceholder: 'Поиск звания АНА...',
      searchNavyPlaceholder: 'Поиск звания ВМФ или аналога...',
      colEpaulette: 'Погон',
      colRank: 'Звание',
      colNavyRank: 'Звание ВМФ',
      colShort: 'Сокращение',
      colArmyEq: 'Соответствие АНА',
      navyBanner: 'Звания ВМФ АНА — сопоставление с сухопутными силами и сокращения',
      navyPlatform: 'Игровая площадка: Dead Ahead',
      emptyText: 'По запросу звания не найдены.',
      resetFilter: 'Сбросить фильтр',
      armyCategories: {
        all: 'Все звания',
        enlisted: 'Учебный и рядовой',
        nco: 'Сержанты',
        warrant: 'Прапорщики и курсанты',
        officer: 'Офицеры',
        command: 'Генералитет',
      },
      navyGroups: {
        all: 'Все звания ВМФ',
        enlisted: 'Рядовой состав',
        warrant: 'Мичманский и старшинский',
        junior: 'Младший офицерский',
        senior: 'Старший офицерский',
        flag: 'Высший офицерский',
      },
    },
    command: {
      kicker: 'Раздел 03 · Высшее руководство, министерства и Центральный комитет',
      title: '03. Высшие чины и ЦК',
      assignedCounter: (assigned, total) => `Назначено ${assigned} из ${total} постов`,
      addOffice: 'Добавить должность',
      holderLabel: 'Позывной / Ник',
      vacantSlot: 'Зарезервировано под заполнение',
      rankLabel: 'Статус / Пост',
      respLabel: 'Полномочия',
      statusAssigned: 'Назначено',
      statusVacant: 'Ожидает данных',
      editBtn: 'Изменить',
      fillBtn: 'Заполнить',
      ccStamp: 'Высший коллегиальный орган',
      ccCountLabel: 'Членов ЦК',
      ccTitle: 'Центральный комитет НСРА (ЦК)',
      ccPurpose:
        'Основное назначение ЦК: принятие решений для фракции, определение стратегического курса, кадровых назначений и поправок в Конституцию.',
      ccPlaceholder: 'Ник / позывной члена ЦК...',
      ccAddBtn: 'Добавить в ЦК',
      ccEmptyTitle: 'Список членов ЦК пуст',
      ccEmptyText: 'Добавьте ники членов Центрального комитета через форму выше.',
      modalTitle: 'Карточка высшего чина',
      saveBtn: 'Сохранить карточку',
      cancelBtn: 'Отмена',
      resetBtn: 'Сбросить',
      deleteBtn: 'Удалить',
    },
    subfactions: {
      kicker: 'Раздел 04 · Основная армия и приданные саб-фракции',
      title: '04. Вооруженные силы и саб-фракции',
      countLabel: '01 основная сила · 02 саб-фракции',
      mainUnitHeading: 'Основная боевая единица фракции',
      mainUnitSub: 'Не является саб-фракцией · Базовый состав НСРА',
      platformLabel: 'Игровая площадка',
      hqLabel: 'Штаб',
      openAnaDossier: 'Досье АНА',
      subfactionsHeading: 'Официальные саб-фракции НСРА',
      subfactionsSub: 'Подробные описания будут дополнены позже',
      openDossier: 'Открыть досье',
      closeDossier: 'Закрыть досье',
      tasksHeading: 'Основные задачи',
      subordinationLabel: 'Линия подчинения',
      archiveNotePrefix: 'Пометка архива:',
    },
    battalions: {
      kicker: 'Раздел 05 · Боевые части, спецотряд МВД, учебные и исправительные учреждения',
      title: '05. Батальоны и спецподразделения',
      shownLabel: (shown, total) => `Показано ${shown} из ${total} подразделений`,
      commanderLabel: 'Командир подразделения:',
      tasksHeading: 'Основные задачи',
      categories: {
        all: 'Все части (5)',
        combat: 'Боевые батальоны',
        special: 'Спецотряд МВД',
        training_penal: 'Учебные и исправительные',
      },
    },
    deployment: {
      kicker: 'Раздел 06 · Хроника операций и фракционных битв в Албании',
      title: '06. Army Deployment',
      addBtn: 'Добавить сводку',
      logKicker: 'Журнал боевых действий · Албанский театр',
      logHeading: 'Архив прошедших событий и развертываний',
      logText:
        'В этом разделе публикуются официальные сводки о прошедших в Албании фракционных битвах, оборонительных развертываниях и крупных маневрах АНА, Советского контингента и ВМФ.',
      totalLabel: 'Всего записей',
      publishedLabel: 'Заполнено',
      templatesLabel: 'Шаблонов',
      filterAll: 'Все сводки',
      filterBattle: 'Фракционная битва',
      filterDeployment: 'Развертывание',
      filterExercise: 'Учения и патруль',
      searchPlaceholder: 'Поиск по сводкам и сектору...',
      unitsLabel: 'Силы:',
      outcomeLabel: 'Итог:',
      statusPublished: 'Отчет заполнен',
      statusTemplate: 'Шаблон сводки',
      openReportBtn: 'Открыть сводку',
      emptyText: 'Подходящих сводок не найдено.',
      showAllBtn: 'Показать все',
    },
    footer: {
      brandTitle: 'НСРА · Народная Социалистическая Республика Албания',
      motto: 'Там, где чёрт сломает ногу — Албания найдёт дорогу!',
      backToTop: 'Наверх',
      constitutionBtn: 'Конституция НСРА',
      discordNsra: 'Discord НСРА',
      discordSoviet: 'Discord Советского Контингента',
      discordNavy: 'Discord ВМФ',
    },
    constitution: {
      kicker: 'Официальный свод правил · 7 глав',
      title: 'Конституция Народной Социалистической Республики Албания',
      allChapters: 'Все главы',
      chapterShort: 'Гл.',
      searchPlaceholder: 'Поиск по статьям (напр. 7.1.5)...',
      tocTitle: 'Оглавление',
      backToToc: 'К оглавлению',
      closeBtn: 'Закрыть',
      emptyPrefix: 'По запросу статей не найдено.',
      showAllBtn: 'Показать всю Конституцию',
    },
  },

  en: {
    nav: {
      about: 'About',
      ranks: 'Ranks & CC',
      subfactions: 'Sub-factions',
      battalions: 'Battalions',
      deployment: 'Army Deployment',
      lightTheme: 'Light theme',
      darkTheme: 'Dark theme',
      menuLabel: 'Toggle navigation menu',
    },
    hero: {
      title: "People's Socialist Republic of Albania",
      description:
        'Official portal of the PSRA faction created to store faction records and structure. Summaries of past events and battles will also be published here.',
      constitutionBtn: 'PSRA Constitution',
      discordBtn: 'PSRA Discord',
      photoCaption: 'Photo Archive No. 01 · PSRA Personnel Formation',
      emblemHint: 'Click PSRA coat of arms',
      emblemRevealCaption: 'Hidden portrait · Returning in',
      emblemCountdownUnit: 's',
      settingsLabel: 'Site Settings',
      languageLabel: 'Interface Language',
      themeLabel: 'Theme Appearance',
      themeAuto: 'Auto',
      themeLight: 'Light',
      themeDark: 'Dark',
    },
    about: {
      kicker: 'Section 01 · Overview & Newcomer Guide',
      title: '01. About the Faction',
      subtitle: 'PACT · Balkan Front',
      body: "People's Socialist Republic of Albania (PSRA) is a PACT faction in the Roblox game Cold War. The faction welcomes both newcomers and experienced players and serves as a key combat force on the Balkan front. We maintain a friendly community and host regular events.",
      motto: '"Where the devil breaks a leg — Albania finds a road!"',
      guideHeading: 'Newcomer Guide',
      guideSubheading: 'Step-by-step enlistment and Basic Military Training (BMT)',
      guideSteps: [
        {
          number: 'Part 1',
          title: 'Joining the Faction',
          text: 'Once you join our faction Discord server, you can submit an application in the designated ticket channel. Minimum requirements: 13+ years old, level 7+, 0.5+ K/D.',
        },
        {
          number: 'Part 2',
          title: 'Basic Military Training (BMT)',
          text: 'After acceptance into the army, you must complete BMT (Basic Military Training). We advise giving your best effort, as your performance determines your future path.',
        },
        {
          number: 'Part 3',
          title: 'After BMT',
          text: 'Depending on the qualities you demonstrate during BMT, you will either: receive a free choice of any battalion; receive a choice of any battalion + Private First Class (Yefreitor); or be assigned to the 8th Battalion for teamplay training.',
        },
      ],
      linksHeading: 'Official Servers & PSRA Constitution',
      linksSubheading: 'Direct links to Discord servers and official regulations',
      discordMainTag: 'Discord · Main',
      discordMainTitle: 'PSRA Main Server',
      discordSubTag: 'Discord · Sub-faction',
      discordSovietTitle: 'Soviet Contingent',
      discordNavyTag: 'Discord · Dead Ahead',
      discordNavyTitle: 'Navy (VMF) Server',
      constitutionTag: 'Document · 7 Chapters',
      constitutionTitle: 'PSRA Constitution',
      goToDiscord: 'Open Discord',
      openDocument: 'Read Document',
    },
    ranks: {
      kicker: 'Section 02 · Ground Forces (ANA) & Naval Ranks (VMF ANA)',
      title: '02. Faction Ranks',
      toCommandLink: 'High Command & CC',
      armyTab: 'Ground Forces (ANA)',
      navyTab: 'Naval Ranks (VMF)',
      sortAsc: 'Lowest to Highest',
      sortDesc: 'Highest to Lowest',
      searchArmyPlaceholder: 'Search ANA rank...',
      searchNavyPlaceholder: 'Search Navy rank or equivalent...',
      colEpaulette: 'Insignia',
      colRank: 'Rank',
      colNavyRank: 'Naval Rank',
      colShort: 'Abbreviation',
      colArmyEq: 'Army Equivalent',
      navyBanner: 'VMF ANA Naval Ranks — Ground Force Equivalents & Abbreviations',
      navyPlatform: 'Game Platform: Dead Ahead',
      emptyText: 'No matching ranks found.',
      resetFilter: 'Reset filter',
      armyCategories: {
        all: 'All Ranks',
        enlisted: 'Training & Enlisted',
        nco: 'NCOs',
        warrant: 'Warrant & Cadets',
        officer: 'Officers',
        command: 'Generals',
      },
      navyGroups: {
        all: 'All Naval Ranks',
        enlisted: 'Enlisted',
        warrant: 'Warrant & Petty Officers',
        junior: 'Junior Officers',
        senior: 'Senior Officers',
        flag: 'Flag Officers',
      },
    },
    command: {
      kicker: 'Section 03 · High Leadership, Ministries & Central Committee',
      title: '03. High Command & CC',
      assignedCounter: (assigned, total) => `${assigned} of ${total} offices assigned`,
      addOffice: 'Add Office',
      holderLabel: 'Callsign / Username',
      vacantSlot: 'Reserved for assignment',
      rankLabel: 'Status / Office',
      respLabel: 'Responsibilities',
      statusAssigned: 'Assigned',
      statusVacant: 'Pending',
      editBtn: 'Edit',
      fillBtn: 'Assign',
      ccStamp: 'Supreme Collective Body',
      ccCountLabel: 'CC Members',
      ccTitle: 'Central Committee of PSRA (CC)',
      ccPurpose:
        'Core purpose of the Central Committee: making key faction decisions, setting strategic direction, handling high appointments, and amending the Constitution.',
      ccPlaceholder: 'Add CC member username...',
      ccAddBtn: 'Add to CC',
      ccEmptyTitle: 'Central Committee roster is empty',
      ccEmptyText: 'Add Central Committee member usernames using the form above.',
      modalTitle: 'High Command Dossier',
      saveBtn: 'Save Card',
      cancelBtn: 'Cancel',
      resetBtn: 'Reset',
      deleteBtn: 'Delete',
    },
    subfactions: {
      kicker: 'Section 04 · Main Armed Forces & Sub-factions',
      title: '04. Armed Forces & Sub-factions',
      countLabel: '01 Main Force · 02 Sub-factions',
      mainUnitHeading: 'Primary Combat Unit of the Faction',
      mainUnitSub: 'Not a sub-faction · Core force of PSRA',
      platformLabel: 'Game Platform',
      hqLabel: 'Headquarters',
      openAnaDossier: 'ANA Dossier',
      subfactionsHeading: 'Official PSRA Sub-factions',
      subfactionsSub: 'Detailed descriptions will be expanded later',
      openDossier: 'Open Dossier',
      closeDossier: 'Close Dossier',
      tasksHeading: 'Core Missions',
      subordinationLabel: 'Chain of Command',
      archiveNotePrefix: 'Archive note:',
    },
    battalions: {
      kicker: 'Section 05 · Combat Battalions, MVD Special Unit, Training & Penal Units',
      title: '05. Battalions & Special Units',
      shownLabel: (shown, total) => `Showing ${shown} of ${total} units`,
      commanderLabel: 'Unit Commander:',
      tasksHeading: 'Primary Duties',
      categories: {
        all: 'All Units (5)',
        combat: 'Combat Battalions',
        special: 'MVD Special Unit',
        training_penal: 'Training & Penal',
      },
    },
    deployment: {
      kicker: 'Section 06 · Chronicle of Operations & Faction Battles in Albania',
      title: '06. Army Deployment',
      addBtn: 'Add Report',
      logKicker: 'Combat Operations Log · Albanian Theater',
      logHeading: 'Archive of Past Events & Deployments',
      logText:
        'Official after-action summaries of faction battles, defensive deployments, and joint exercises involving ANA, the Soviet Contingent, and the Navy.',
      totalLabel: 'Total logs',
      publishedLabel: 'Published',
      templatesLabel: 'Templates',
      filterAll: 'All Reports',
      filterBattle: 'Faction Battle',
      filterDeployment: 'Deployment',
      filterExercise: 'Exercise / Patrol',
      searchPlaceholder: 'Search reports or sector...',
      unitsLabel: 'Forces:',
      outcomeLabel: 'Outcome:',
      statusPublished: 'Report Logged',
      statusTemplate: 'Template',
      openReportBtn: 'Open Report',
      emptyText: 'No matching deployment reports found.',
      showAllBtn: 'Show all',
    },
    footer: {
      brandTitle: "PSRA · People's Socialist Republic of Albania",
      motto: 'Where the devil breaks a leg — Albania finds a road!',
      backToTop: 'Top',
      constitutionBtn: 'PSRA Constitution',
      discordNsra: 'PSRA Discord',
      discordSoviet: 'Soviet Contingent Discord',
      discordNavy: 'Navy Discord',
    },
    constitution: {
      kicker: 'Official Code of Conduct · 7 Chapters',
      title: "Constitution of the People's Socialist Republic of Albania",
      allChapters: 'All Chapters',
      chapterShort: 'Ch.',
      searchPlaceholder: 'Search articles (e.g. 7.1.5)...',
      tocTitle: 'Table of Contents',
      backToToc: 'Back to Contents',
      closeBtn: 'Close',
      emptyPrefix: 'No matching articles found.',
      showAllBtn: 'Show full Constitution',
    },
  },

  ua: {
    nav: {
      about: 'Про фракцію',
      ranks: 'Звання та ЦК',
      subfactions: 'Саб-фракції',
      battalions: 'Батальйони',
      deployment: 'Army Deployment',
      lightTheme: 'Світла тема',
      darkTheme: 'Темна тема',
      menuLabel: 'Відкрити меню розділів',
    },
    hero: {
      title: 'Народна Соціалістична Республіка Албанія',
      description:
        'Офіційний сайт фракції НСРА, створений для зберігання інформації про неї. Тут також публікуватимуться зведення про минулі події.',
      constitutionBtn: 'Конституція НСРА',
      discordBtn: 'Discord НСРА',
      photoCaption: 'Фотоархів № 01 · Шикування особового складу НСРА',
      emblemHint: 'Натисніть на герб НСРА',
      emblemRevealCaption: 'Секретний знімок · Повернення через',
      emblemCountdownUnit: 'с',
      settingsLabel: 'Налаштування сайту',
      languageLabel: 'Мова інтерфейсу',
      themeLabel: 'Оформлення теми',
      themeAuto: 'Авто',
      themeLight: 'Світла',
      themeDark: 'Темна',
    },
    about: {
      kicker: 'Розділ 01 · Інформація та гід для новачків',
      title: '01. Про фракцію',
      subtitle: 'ПАКТ · Балканський фронт',
      body: 'Народна Соціалістична Республіка Албанія — ПАКТ фракція по роблокс-плейсу Cold War. Фракція приймає як новачків, так і досвідчених гравців та є ключовою бойовою одиницею балканського фронту. Наша фракція — це дружній колектив, що проводить регулярні івенти.',
      motto: '«Там, де чорт зламає ногу — Албанія знайде дорогу!»',
      guideHeading: 'Гід для новачків',
      guideSubheading: 'Покроковий порядок вступу та проходження КМБ',
      guideSteps: [
        {
          number: 'Розділ 1',
          title: 'Вступ до фракції',
          text: 'Щойно ви потрапите на діскорд-сервер нашої фракції, зможете подати заявку у відведеному для цього тікеті. Мінімальні вимоги: 13+ років, 7+ лвл, 0.5+ кд.',
        },
        {
          number: 'Розділ 2',
          title: 'Курс молодого бійця (КМБ)',
          text: 'Після прийняття до армії ви зобов’язані пройти КМБ — Курс Молодого Бійця. Радимо старатися, адже від ваших старань залежить ваша подальша доля.',
        },
        {
          number: 'Розділ 3',
          title: 'Після КМБ',
          text: 'Залежно від того, які якості ви проявите під час КМБ, у вас буде або: вибір будь-якого батальйону; вибір будь-якого батальйону + Єфрейтор; або направлення до 8-го батальйону на навчання командній грі.',
        },
      ],
      linksHeading: 'Офіційні сервери та Конституція НСРА',
      linksSubheading: 'Прямі посилання на Discord та звід правил',
      discordMainTag: 'Discord · Основний',
      discordMainTitle: 'Сервер НСРА',
      discordSubTag: 'Discord · Саб-фракція',
      discordSovietTitle: 'Радянський Контингент',
      discordNavyTag: 'Discord · Dead Ahead',
      discordNavyTitle: 'Сервер ВМФ',
      constitutionTag: 'Документ · 7 глав',
      constitutionTitle: 'Конституція НСРА',
      goToDiscord: 'Перейти в Discord',
      openDocument: 'Відкрити текст',
    },
    ranks: {
      kicker: 'Розділ 02 · Сухопутні сили АНА та Звання Флоту (ВМФ АНА)',
      title: '02. Звання фракції',
      toCommandLink: 'До вищих чинів і ЦК',
      armyTab: 'Сухопутні сили (АНА)',
      navyTab: 'Звання Флоту (ВМФ АНА)',
      sortAsc: 'Від нижчих до вищих',
      sortDesc: 'Від вищих до нижчих',
      searchArmyPlaceholder: 'Пошук звання АНА...',
      searchNavyPlaceholder: 'Пошук звання ВМФ або аналога...',
      colEpaulette: 'Погон',
      colRank: 'Звання',
      colNavyRank: 'Звання ВМФ',
      colShort: 'Скорочення',
      colArmyEq: 'Відповідність АНА',
      navyBanner: 'Звання ВМФ АНА — зіставлення із сухопутними силами та скорочення',
      navyPlatform: 'Ігровий майданчик: Dead Ahead',
      emptyText: 'За запитом звань не знайдено.',
      resetFilter: 'Скинути фільтр',
      armyCategories: {
        all: 'Усі звання',
        enlisted: 'Навчальний і рядовий',
        nco: 'Сержанти',
        warrant: 'Прапорщики і курсанти',
        officer: 'Офіцери',
        command: 'Генералітет',
      },
      navyGroups: {
        all: 'Усі звання ВМФ',
        enlisted: 'Рядовий склад',
        warrant: 'Мічманський і старшинський',
        junior: 'Молодший офіцерський',
        senior: 'Старший офіцерський',
        flag: 'Вищий офіцерський',
      },
    },
    command: {
      kicker: 'Розділ 03 · Вище керівництво, міністерства та Центральний комітет',
      title: '03. Вищі чини та ЦК',
      assignedCounter: (assigned, total) => `Призначено ${assigned} із ${total} посад`,
      addOffice: 'Додати посаду',
      holderLabel: 'Позивний / Нік',
      vacantSlot: 'Зарезервовано під заповнення',
      rankLabel: 'Статус / Посада',
      respLabel: 'Повноваження',
      statusAssigned: 'Призначено',
      statusVacant: 'Очікує даних',
      editBtn: 'Змінити',
      fillBtn: 'Заповнити',
      ccStamp: 'Вищий колегіальний орган',
      ccCountLabel: 'Членів ЦК',
      ccTitle: 'Центральний комітет НСРА (ЦК)',
      ccPurpose:
        'Основне призначення ЦК: ухвалення рішень для фракції, визначення стратегічного курсу, кадрових призначень і поправок до Конституції.',
      ccPlaceholder: 'Нік / позивний члена ЦК...',
      ccAddBtn: 'Додати до ЦК',
      ccEmptyTitle: 'Список членів ЦК порожній',
      ccEmptyText: 'Додайте ніки членів Центрального комітету через форму вище.',
      modalTitle: 'Картка вищого чину',
      saveBtn: 'Зберегти картку',
      cancelBtn: 'Скасувати',
      resetBtn: 'Скинути',
      deleteBtn: 'Видалити',
    },
    subfactions: {
      kicker: 'Розділ 04 · Основна армія та придані саб-фракції',
      title: '04. Збройні сили та саб-фракції',
      countLabel: '01 основна сила · 02 саб-фракції',
      mainUnitHeading: 'Основна бойова одиниця фракції',
      mainUnitSub: 'Не є саб-фракцією · Базовий склад НСРА',
      platformLabel: 'Ігровий майданчик',
      hqLabel: 'Штаб',
      openAnaDossier: 'Досьє АНА',
      subfactionsHeading: 'Офіційні саб-фракції НСРА',
      subfactionsSub: 'Детальні описи будуть доповнені пізніше',
      openDossier: 'Відкрити досьє',
      closeDossier: 'Закрити досьє',
      tasksHeading: 'Основні завдання',
      subordinationLabel: 'Лінія підпорядкування',
      archiveNotePrefix: 'Позначка архіву:',
    },
    battalions: {
      kicker: 'Розділ 05 · Бойові частини, спецзагін МВС, навчальні та виправні установи',
      title: '05. Батальйони та спецпідрозділи',
      shownLabel: (shown, total) => `Показано ${shown} із ${total} підрозділів`,
      commanderLabel: 'Командир підрозділу:',
      tasksHeading: 'Основні завдання',
      categories: {
        all: 'Усі частини (5)',
        combat: 'Бойові батальйони',
        special: 'Спецзагін МВС',
        training_penal: 'Навчальні та виправні',
      },
    },
    deployment: {
      kicker: 'Розділ 06 · Хроніка операцій та фракційних битв в Албанії',
      title: '06. Army Deployment',
      addBtn: 'Додати зведення',
      logKicker: 'Журнал бойових дій · Албанський театр',
      logHeading: 'Архів минулих подій і розгортань',
      logText:
        'У цьому розділі публікуються офіційні зведення про минулі в Албанії фракційні битви, оборонні розгортання та спільні маневри АНА, Радянського контингенту і ВМФ.',
      totalLabel: 'Усього записів',
      publishedLabel: 'Заповнено',
      templatesLabel: 'Шаблонів',
      filterAll: 'Усі зведення',
      filterBattle: 'Фракційна битва',
      filterDeployment: 'Розгортання',
      filterExercise: 'Навчання та патруль',
      searchPlaceholder: 'Пошук за зведеннями та сектором...',
      unitsLabel: 'Сили:',
      outcomeLabel: 'Підсумок:',
      statusPublished: 'Звіт заповнено',
      statusTemplate: 'Шаблон зведення',
      openReportBtn: 'Відкрити зведення',
      emptyText: 'Відповідних зведень не знайдено.',
      showAllBtn: 'Показати всі',
    },
    footer: {
      brandTitle: 'НСРА · Народна Соціалістична Республіка Албанія',
      motto: 'Там, де чорт зламає ногу — Албанія знайде дорогу!',
      backToTop: 'Догори',
      constitutionBtn: 'Конституція НСРА',
      discordNsra: 'Discord НСРА',
      discordSoviet: 'Discord Радянського Контингенту',
      discordNavy: 'Discord ВМФ',
    },
    constitution: {
      kicker: 'Офіційний звід правил · 7 глав',
      title: 'Конституція Народної Соціалістичної Республіки Албанія',
      allChapters: 'Усі глави',
      chapterShort: 'Гл.',
      searchPlaceholder: 'Пошук за статтями (напр. 7.1.5)...',
      tocTitle: 'Зміст',
      backToToc: 'До змісту',
      closeBtn: 'Закрити',
      emptyPrefix: 'За запитом статей не знайдено.',
      showAllBtn: 'Показати всю Конституцію',
    },
  },
};
