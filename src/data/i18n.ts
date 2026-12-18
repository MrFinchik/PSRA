export type Language = 'ru' | 'en' | 'ua';
export type UiStyle = 'archive' | 'windows' | 'modern';

export interface Translations {
  nav: {
    about: string;
    ranks: string;
    subfactions: string;
    battalions: string;
    battles: string;
    warMap: string;
    settingsBtn: string;
    menuLabel: string;
  };
  settings: {
    title: string;
    languageLabel: string;
    themeLabel: string;
    themeAuto: string;
    themeLight: string;
    themeDark: string;
    styleLabel: string;
    styleArchive: string;
    styleWindows: string;
    styleModern: string;
    closeBtn: string;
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
    expandBtn: string;
    collapseBtn: string;
    collapsedHint: string;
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
    holderLabel: string;
    vacantSlot: string;
    rankLabel: string;
    respLabel: string;
    statusAssigned: string;
    statusVacant: string;
    ccStamp: string;
    ccCountLabel: string;
    ccTitle: string;
    ccPurpose: string;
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
    highlightsHeading: string;
  };
  battalions: {
    kicker: string;
    title: string;
    shownLabel: (shown: number, total: number) => string;
    commanderLabel: string;
    primaryTaskLabel: string;
    tasksHeading: string;
    categories: Record<'all' | 'combat' | 'special' | 'training_penal', string>;
  };
  battles: {
    kicker: string;
    title: string;
    logKicker: string;
    logHeading: string;
    logText: string;
    totalLabel: string;
    sectorSummaryLabel: string;
    filterAll: string;
    filterDefense: string;
    filterOffensive: string;
    filterJoint: string;
    searchPlaceholder: string;
    unitsLabel: string;
    outcomeLabel: string;
    openReportBtn: string;
    closeBtn: string;
    copyBtn: string;
    copiedBtn: string;
    locationLabel: string;
    forcesLabel: string;
    resultLabel: string;
    emptyText: string;
    showAllBtn: string;
  };
  warMap: {
    kicker: string;
    title: string;
    fw2Tab: string;
    fw3Tab: string;
    zoomIn: string;
    zoomOut: string;
    resetView: string;
    fullscreen: string;
    exitFullscreen: string;
    showMarkers: string;
    hideMarkers: string;
    focusAll: string;
    focusBalkans: string;
    focusCentral: string;
    dragHint: string;
    legendTitle: string;
    fw2Subtitle: string;
    fw3Subtitle: string;
    fw3NoticeTitle: string;
    fw3NoticeText: string;
    sectorLabel: string;
    statusLabel: string;
    forcesLabel: string;
    closeDossier: string;
    coordsLabel: string;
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
      battles: 'Ключевые битвы',
      warMap: 'Карта войн',
      settingsBtn: 'Настройки сайта',
      menuLabel: 'Открыть меню разделов',
    },
    settings: {
      title: 'Настройки сайта',
      languageLabel: 'Язык интерфейса',
      themeLabel: 'Оформление темы',
      themeAuto: 'Авто',
      themeLight: 'Светлая',
      themeDark: 'Тёмная',
      styleLabel: 'Стиль интерфейса',
      styleArchive: 'Архив СССР',
      styleWindows: 'Windows 95/98',
      styleModern: 'Современный',
      closeBtn: 'Закрыть настройки',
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
      expandBtn: 'Развернуть звания',
      collapseBtn: 'Свернуть звания',
      collapsedHint: 'Список званий АНА (21) и ВМФ АНА (17) свёрнут для компактности',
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
      holderLabel: 'Позывной / Ник',
      vacantSlot: 'Вакантный пост',
      rankLabel: 'Статус / Пост',
      respLabel: 'Полномочия',
      statusAssigned: 'Назначено',
      statusVacant: 'Вакантно',
      ccStamp: 'Высший коллегиальный орган',
      ccCountLabel: 'Членов ЦК',
      ccTitle: 'Центральный комитет НСРА (ЦК)',
      ccPurpose:
        'Основное назначение ЦК: принятие решений для фракции, определение стратегического курса, кадровых назначений и поправок в Конституцию.',
    },
    subfactions: {
      kicker: 'Раздел 04 · Основная армия и приданные саб-фракции',
      title: '04. Вооруженные силы и саб-фракции',
      countLabel: '01 основная сила · 02 саб-фракции',
      mainUnitHeading: 'Основная боевая единица фракции',
      mainUnitSub: 'Не является саб-фракцией · Базовый состав НСРА',
      platformLabel: 'Игровая площадка',
      hqLabel: 'Штаб / Дислокация',
      openAnaDossier: 'Досье АНА',
      subfactionsHeading: 'Официальные саб-фракции НСРА',
      subfactionsSub: 'Союзные и флотские формирования в составе НСРА',
      openDossier: 'Открыть досье',
      closeDossier: 'Закрыть досье',
      tasksHeading: 'Основные задачи',
      subordinationLabel: 'Линия подчинения',
      archiveNotePrefix: 'Основная задача:',
      highlightsHeading: 'Особенности и боевой состав',
    },
    battalions: {
      kicker: 'Раздел 05 · Боевые батальоны, спецподразделения, корпус и гауптвахта',
      title: '05. Батальоны и спецподразделения',
      shownLabel: (shown, total) => `Показано ${shown} из ${total} подразделений`,
      commanderLabel: 'Командир подразделения:',
      primaryTaskLabel: 'Ключевой профиль:',
      tasksHeading: 'Основные задачи и порядок службы',
      categories: {
        all: 'Все части (6)',
        combat: 'Боевые батальоны',
        special: 'Спецподразделения и корпус',
        training_penal: 'Учебные и гауптвахта',
      },
    },
    battles: {
      kicker: 'Раздел 06 · Военно-историческая сводка Балканского фронта',
      title: '06. Ключевые битвы Албании',
      logKicker: 'Боевая хроника · Балканский театр',
      logHeading: 'Сводка ключевых сражений НСРА',
      logText:
        'Официальная хроника важнейших оборонительных операций, прорывов и совместных сражений Албанской Народной Армии, Советского Контингента (2-й гв. мсд) и ВМФ.',
      totalLabel: 'Ключевых битв в сводке',
      sectorSummaryLabel: 'Театр: Албания / Балканы / Адриатика',
      filterAll: 'Все битвы',
      filterDefense: 'Оборона',
      filterOffensive: 'Наступление и прорыв',
      filterJoint: 'Совместные операции',
      searchPlaceholder: 'Поиск по названию битвы или сектору...',
      unitsLabel: 'Задействованные силы:',
      outcomeLabel: 'Итог:',
      openReportBtn: 'Читать сводку',
      closeBtn: 'Закрыть сводку',
      copyBtn: 'Скопировать сводку',
      copiedBtn: 'Скопировано',
      locationLabel: 'Сектор / Направление',
      forcesLabel: 'Участвовавшие части',
      resultLabel: 'Результат операции',
      emptyText: 'Подходящих записей не найдено.',
      showAllBtn: 'Показать все битвы',
    },
    warMap: {
      kicker: 'Раздел 07 · Стратегические карты европейского ТВД',
      title: '07. Интерактивная карта фракционных войн',
      fw2Tab: 'Вторая фракционная война (ФВ-2)',
      fw3Tab: 'Третья фракционная война (ФВ-3 · Пустая)',
      zoomIn: 'Приблизить',
      zoomOut: 'Отдалить',
      resetView: 'Сброс вида',
      fullscreen: 'На весь экран',
      exitFullscreen: 'Выйти',
      showMarkers: 'Показать метки',
      hideMarkers: 'Скрыть метки',
      focusAll: 'Вся Европа',
      focusBalkans: 'Албания и Балканы',
      focusCentral: 'Центральный фронт',
      dragHint: 'Перетаскивайте карту мышью или используйте кнопки масштаба · Нажмите на метку сектора для деталей',
      legendTitle: 'Обозначения на карте',
      fw2Subtitle: 'Линия фронтов и контроль блоков по итогам Второй фракционной войны',
      fw3Subtitle: 'Чистая базовая карта территорий, подготовленная к Третьей фракционной войне',
      fw3NoticeTitle: 'Готово к Третьей фракционной войне (ФВ-3)',
      fw3NoticeText:
        'Эта карта оставлена незакрашенной и предназначена для фиксации границ, наступательных направлений и контроля территорий в грядущей Третьей фракционной войне.',
      sectorLabel: 'Сектор ТВД',
      statusLabel: 'Статус направления',
      forcesLabel: 'Ключевые силы',
      closeDossier: 'Закрыть',
      coordsLabel: 'Сектор',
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
      battles: 'Key Battles',
      warMap: 'War Map',
      settingsBtn: 'Site Settings',
      menuLabel: 'Toggle navigation menu',
    },
    settings: {
      title: 'Site Settings',
      languageLabel: 'Interface Language',
      themeLabel: 'Color Theme',
      themeAuto: 'Auto',
      themeLight: 'Light',
      themeDark: 'Dark',
      styleLabel: 'Visual Style',
      styleArchive: 'Soviet Archive',
      styleWindows: 'Windows 95/98',
      styleModern: 'Modern',
      closeBtn: 'Close settings',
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
      expandBtn: 'Expand Ranks',
      collapseBtn: 'Collapse Ranks',
      collapsedHint: 'ANA Ground (21) and VMF Navy (17) rank tables collapsed',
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
      holderLabel: 'Callsign / Username',
      vacantSlot: 'Vacant post',
      rankLabel: 'Status / Office',
      respLabel: 'Responsibilities',
      statusAssigned: 'Assigned',
      statusVacant: 'Vacant',
      ccStamp: 'Supreme Collective Body',
      ccCountLabel: 'CC Members',
      ccTitle: 'Central Committee of PSRA (CC)',
      ccPurpose:
        'Core purpose of the Central Committee: making key faction decisions, setting strategic direction, handling high appointments, and amending the Constitution.',
    },
    subfactions: {
      kicker: 'Section 04 · Main Armed Forces & Sub-factions',
      title: '04. Armed Forces & Sub-factions',
      countLabel: '01 Main Force · 02 Sub-factions',
      mainUnitHeading: 'Primary Combat Unit of the Faction',
      mainUnitSub: 'Not a sub-faction · Core force of PSRA',
      platformLabel: 'Game Platform',
      hqLabel: 'Headquarters / Base',
      openAnaDossier: 'ANA Dossier',
      subfactionsHeading: 'Official PSRA Sub-factions',
      subfactionsSub: 'Allied and naval formations within PSRA',
      openDossier: 'Open Dossier',
      closeDossier: 'Close Dossier',
      tasksHeading: 'Core Missions',
      subordinationLabel: 'Chain of Command',
      archiveNotePrefix: 'Primary role:',
      highlightsHeading: 'Notable Facts & Order of Battle',
    },
    battalions: {
      kicker: 'Section 05 · Combat Battalions, Special Units, Support Corps & Guardhouse',
      title: '05. Battalions & Special Units',
      shownLabel: (shown, total) => `Showing ${shown} of ${total} units`,
      commanderLabel: 'Unit Commander:',
      primaryTaskLabel: 'Primary Role:',
      tasksHeading: 'Primary Duties & Enlistment',
      categories: {
        all: 'All Units (6)',
        combat: 'Combat Battalions',
        special: 'Special & Support Corps',
        training_penal: 'Training & Guardhouse',
      },
    },
    battles: {
      kicker: 'Section 06 · Balkan Front Military Chronicle',
      title: '06. Key Battles of Albania',
      logKicker: 'Combat Chronicle · Balkan Theater',
      logHeading: 'Summary of Key PSRA Battles',
      logText:
        'Official operational record of decisive defensive actions, breakthroughs, and joint engagements involving ANA, the Soviet Contingent (2nd Guards Taman Division), and the Navy.',
      totalLabel: 'Key battles logged',
      sectorSummaryLabel: 'Theater: Albania / Balkans / Adriatic',
      filterAll: 'All Battles',
      filterDefense: 'Defense',
      filterOffensive: 'Offensive & Push',
      filterJoint: 'Joint Operations',
      searchPlaceholder: 'Search battle or sector...',
      unitsLabel: 'Forces:',
      outcomeLabel: 'Outcome:',
      openReportBtn: 'Read Summary',
      closeBtn: 'Close',
      copyBtn: 'Copy Summary',
      copiedBtn: 'Copied',
      locationLabel: 'Sector / Axis',
      forcesLabel: 'Participating Units',
      resultLabel: 'Operational Result',
      emptyText: 'No matching battles found.',
      showAllBtn: 'Show all battles',
    },
    warMap: {
      kicker: 'Section 07 · Strategic Theater Maps',
      title: '07. Interactive Faction War Map',
      fw2Tab: 'Second Faction War (FW-2)',
      fw3Tab: 'Third Faction War (FW-3 · Blank)',
      zoomIn: 'Zoom In',
      zoomOut: 'Zoom Out',
      resetView: 'Reset View',
      fullscreen: 'Fullscreen',
      exitFullscreen: 'Exit',
      showMarkers: 'Show Pins',
      hideMarkers: 'Hide Pins',
      focusAll: 'All Europe',
      focusBalkans: 'Albania & Balkans',
      focusCentral: 'Central Front',
      dragHint: 'Drag map to pan or use zoom buttons · Click sector pins for tactical intel',
      legendTitle: 'Map Legend',
      fw2Subtitle: 'Frontlines and faction bloc control during the Second Faction War',
      fw3Subtitle: 'Unclaimed base strategic map prepared for the Third Faction War',
      fw3NoticeTitle: 'Ready for the Third Faction War (FW-3)',
      fw3NoticeText:
        'This base map is intentionally kept blank to track future borders, frontlines, and territorial shifts once the Third Faction War begins.',
      sectorLabel: 'Theater Sector',
      statusLabel: 'Sector Status',
      forcesLabel: 'Key Forces',
      closeDossier: 'Close',
      coordsLabel: 'Sector',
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
      battles: 'Ключові битви',
      warMap: 'Карта війн',
      settingsBtn: 'Налаштування сайту',
      menuLabel: 'Відкрити меню розділів',
    },
    settings: {
      title: 'Налаштування сайту',
      languageLabel: 'Мова інтерфейсу',
      themeLabel: 'Оформлення теми',
      themeAuto: 'Авто',
      themeLight: 'Світла',
      themeDark: 'Темна',
      styleLabel: 'Стиль інтерфейсу',
      styleArchive: 'Архів СРСР',
      styleWindows: 'Windows 95/98',
      styleModern: 'Сучасний',
      closeBtn: 'Закрити налаштування',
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
      expandBtn: 'Розгорнути звання',
      collapseBtn: 'Згорнути звання',
      collapsedHint: 'Списки звань АНА (21) та ВМФ АНА (17) згорнуті для компактності',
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
      holderLabel: 'Позивний / Нік',
      vacantSlot: 'Вакантна посада',
      rankLabel: 'Статус / Посада',
      respLabel: 'Повноваження',
      statusAssigned: 'Призначено',
      statusVacant: 'Вакантно',
      ccStamp: 'Вищий колегіальний орган',
      ccCountLabel: 'Членів ЦК',
      ccTitle: 'Центральний комітет НСРА (ЦК)',
      ccPurpose:
        'Основне призначення ЦК: ухвалення рішень для фракції, визначення стратегічного курсу, кадрових призначень і поправок до Конституції.',
    },
    subfactions: {
      kicker: 'Розділ 04 · Основна армія та придані саб-фракції',
      title: '04. Збройні сили та саб-фракції',
      countLabel: '01 основна сила · 02 саб-фракції',
      mainUnitHeading: 'Основна бойова одиниця фракції',
      mainUnitSub: 'Не є саб-фракцією · Базовий склад НСРА',
      platformLabel: 'Ігровий майданчик',
      hqLabel: 'Штаб / Дислокація',
      openAnaDossier: 'Досьє АНА',
      subfactionsHeading: 'Офіційні саб-фракції НСРА',
      subfactionsSub: 'Союзні та флотські формування у складі НСРА',
      openDossier: 'Відкрити досьє',
      closeDossier: 'Закрити досьє',
      tasksHeading: 'Основні завдання',
      subordinationLabel: 'Лінія підпорядкування',
      archiveNotePrefix: 'Основне завдання:',
      highlightsHeading: 'Особливості та бойовий склад',
    },
    battalions: {
      kicker: 'Розділ 05 · Бойові батальйони, спецпідрозділи, корпус та гауптвахта',
      title: '05. Батальйони та спецпідрозділи',
      shownLabel: (shown, total) => `Показано ${shown} із ${total} підрозділів`,
      commanderLabel: 'Командир підрозділу:',
      primaryTaskLabel: 'Ключовий профіль:',
      tasksHeading: 'Основні завдання та порядок служби',
      categories: {
        all: 'Усі частини (6)',
        combat: 'Бойові батальйони',
        special: 'Спецпідрозділи та корпус',
        training_penal: 'Навчальні та гауптвахта',
      },
    },
    battles: {
      kicker: 'Розділ 06 · Військово-історичне зведення Балканського фронту',
      title: '06. Ключові битви Албанії',
      logKicker: 'Бойова хроніка · Балканський театр',
      logHeading: 'Зведення ключових битв НСРА',
      logText:
        'Офіційна хроніка найважливіших оборонних операцій, проривів і спільних битв Албанської Народної Армії, Радянського Контингенту (2-ї гв. мсд) та ВМФ.',
      totalLabel: 'Ключових битв у зведенні',
      sectorSummaryLabel: 'Театр: Албанія / Балкани / Адріатика',
      filterAll: 'Усі битви',
      filterDefense: 'Оборона',
      filterOffensive: 'Наступ і прорив',
      filterJoint: 'Спільні операції',
      searchPlaceholder: 'Пошук за назвою битви або сектором...',
      unitsLabel: 'Задіяні сили:',
      outcomeLabel: 'Підсумок:',
      openReportBtn: 'Читати зведення',
      closeBtn: 'Закрити зведення',
      copyBtn: 'Скопіювати зведення',
      copiedBtn: 'Скопійовано',
      locationLabel: 'Сектор / Напрямок',
      forcesLabel: 'Задіяні частини',
      resultLabel: 'Результат операції',
      emptyText: 'Відповідних записів не знайдено.',
      showAllBtn: 'Показати всі битви',
    },
    warMap: {
      kicker: 'Розділ 07 · Стратегічні карти європейського ТВД',
      title: '07. Інтерактивна карта фракційних війн',
      fw2Tab: 'Друга фракційна війна (ФВ-2)',
      fw3Tab: 'Третя фракційна війна (ФВ-3 · Порожня)',
      zoomIn: 'Наблизити',
      zoomOut: 'Віддалити',
      resetView: 'Скинути вигляд',
      fullscreen: 'На весь екран',
      exitFullscreen: 'Вийти',
      showMarkers: 'Показати мітки',
      hideMarkers: 'Сховати мітки',
      focusAll: 'Уся Європа',
      focusBalkans: 'Албанія та Балкани',
      focusCentral: 'Центральний фронт',
      dragHint: 'Перетягуйте карту мишею або використовуйте кнопки масштабу · Натисніть на мітку сектору',
      legendTitle: 'Позначення на карті',
      fw2Subtitle: 'Лінія фронтів і контроль блоків за підсумками Другої фракційної війни',
      fw3Subtitle: 'Чиста базова карта територій, підготовлена до Третьої фракційної війни',
      fw3NoticeTitle: 'Готово до Третьої фракційної війни (ФВ-3)',
      fw3NoticeText:
        'Ця карта залишена незафарбованою та призначена для фіксації кордонів, напрямків наступів і контролю територій у майбутній Третій фракційній війні.',
      sectorLabel: 'Сектор ТВД',
      statusLabel: 'Статус напрямку',
      forcesLabel: 'Ключові сили',
      closeDossier: 'Закрити',
      coordsLabel: 'Сектор',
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
