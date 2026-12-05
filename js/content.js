/* All site text lives here, separate from markup and styles.
   Every language must have exactly the same keys (checked by tests/i18n.test.mjs). */
window.CONTENT = {
  en: {
    meta: {
      title: "Rassul Kerimzhanov — Backend Engineer",
      description: "Rassul Kerimzhanov: backend engineer and Information Systems student at KBTU, Almaty."
    },
    ui: {
      skip: "Skip to content",
      status: "Building in Almaty",
      langLabel: "Language",
      menu: "Menu",
      tags: "Tags",
      theme: "Dark theme",
      terminal: "Open terminal",
      terminalShort: "terminal",
      teaser: "psst… try typing sudo here"
    },
    nav: {
      about: "About", education: "Education", learning: "Learning", work: "Work", projects: "Projects",
      achievements: "Achievements", interests: "Interests", plans: "Plans", contact: "Contact"
    },
    hero: {
      kicker: "Backend engineer · KBTU student · Almaty",
      lead: "I build backend systems and AI agents for a consumer product with millions of paying users — and study Information Systems at KBTU.",
      cta1: "See my work",
      hint: "↻ Drag the globe",
      cta2: "Get in touch"
    },
    stats: [
      { n: "2M+", l: "paying users on the product I work on" },
      { n: "$200→$50", l: "daily LLM spend after my email classifier" },
      { n: "~70%", l: "support tickets now handled by AI agents" },
      { n: "4.2→4.6", l: "app store rating, with A/B-tested changes" }
    ],
    about: {
      title: "About",
      p1: "I'm a product-minded backend engineer. I like owning a feature end to end: architecture, LLM integration, rollout, and the A/B data that tells us whether it was worth building.",
      p2: "By day I work at Zimran on SubPilot, a FinTech subscription app. I study at KBTU, compete in algorithmic programming, and keep shipping small products of my own."
    },
    education: [
      {
        period: "2024 — 2028",
        title: "Kazakh-British Technical University (KBTU)",
        detail: "BSc in Information Systems · expected graduation 2028 · Almaty"
      },
      {
        period: "— 2024",
        title: "Secondary school",
        detail: "General secondary education, where I started with olympiad-style programming."
      }
    ],
    learning: {
      title: "Learning portfolio",
      intro: "Selected KBTU courses and what I actually built in them."
    },
    courses: [
      { code: "SE", name: "Software Engineering", text: "Requirements, UML, agile planning, testing and code review. This website is my TSIS #01 project for the course." },
      { code: "DEV", name: "DevOps", text: "Containers, CI/CD pipelines and deploying a small API service end to end." },
      { code: "SEC", name: "Cybersecurity Essentials", text: "Threats, network defence, cryptography basics and secure configuration." },
      { code: "PA", name: "Product Analytics", text: "Metrics, funnels, cohorts and experiment design — the same toolkit I use at work in Amplitude." },
      { code: "BIS", name: "Business Information Systems", text: "Modelling business processes and building a ticket booking system as a course project." }
    ],
    work: [
      {
        period: "2026 — now", role: "Software Engineer", org: "Zimran",
        tag: "FinTech · SubPilot, Finelo, Coursiv",
        points: [
          "Built the core product feature from scratch: AI agents that cancel users' subscriptions online and by phone.",
          "Replaced a paid email vendor with our own integration and passed Google's CASA security audit.",
          "Cut daily LLM spend from $200 to $50 with an ML classifier that filters emails before the LLM.",
          "Built a CRM that let our in-house support team replace an outsourced vendor; ~70% of tickets are handled by AI agents.",
          "Built consent and data-deletion flows for SOC 2, GDPR and CCPA compliance across 10 repositories."
        ]
      },
      {
        period: "2025", role: "Full-Stack Engineer", org: "AlmaValley",
        tag: "EdTech · Remote",
        points: [
          "Built document-driven admin workflows for two university platforms (dormitories, academic records).",
          "Turned a monolithic move-out module into a configurable workflow: 40% fewer manual steps, zero-downtime PostgreSQL migration."
        ]
      },
      {
        period: "2024", role: "Backend Engineer", org: "Dapmeet",
        tag: "Meeting transcription · Almaty",
        points: [
          "Built the audio pipeline: a browser extension streaming audio to an async backend with self-hosted Whisper and speaker diarization.",
          "Built an admin panel so the business team could manage accounts, usage and costs without engineers."
        ]
      },
      {
        period: "2023", role: "Software Engineer", org: "Independent projects",
        tag: "Contract work · Remote",
        points: [
          "AI English proficiency test with LLM scoring of writing and speech: 90% less manual review for teachers.",
          "Telegram commerce bots (50K+ users) with 6 payment providers, idempotent orders, refunds and reconciliation."
        ]
      }
    ],
    flow: {
      title: "What SubPilot does, in plain words",
      caption: "People forget about paid subscriptions and keep paying for apps they no longer use. SubPilot finds those subscriptions and cancels them for the person. This is the system I built for it:",
      nodes: [
        { t: "You connect your email", d: "The app sees receipts and letters from services you pay for" },
        { t: "Sorting the mail", d: "A small fast model throws out irrelevant letters, so the expensive AI is used 4× less" },
        { t: "AI agent figures it out", d: "Understands which subscription it is and how to cancel it" },
        { t: "Cancellation", d: "The agent cancels it on the website or calls the company by phone" },
        { t: "Done", d: "About 70% of cases need no human; tricky ones go to the support team" }
      ]
    },
    projects: [
      { name: "battlestack.ai", year: "2025", text: "Real-time 1v1 competitive programming platform built at nFactorial Incubator: SSE, Judge0, rating-based matchmaking.", tags: ["SSE", "Judge0", "Matchmaking"] },
      { name: "Telegram game bot", year: "2024—", text: "My own game with an in-game economy. Grew it to 3,000+ users and about 500 paying users per month.", tags: ["Python", "Payments", "Growth"] },
      { name: "Subscription-cancel agents", year: "2026", text: "AI agents that cancel subscriptions for users online and by phone — the core feature of SubPilot.", tags: ["LLM agents", "Voice", "FastAPI"] },
      { name: "Whisper audio pipeline", year: "2024", text: "Streaming Google Meet audio into a self-hosted transcription backend that survives long recordings under load.", tags: ["Whisper", "asyncio", "Diarization"] },
      { name: "AI English test", year: "2023", text: "Four-skill proficiency test with LLM scoring and automated proctoring.", tags: ["LLM", "Speech", "Proctoring"] },
      { name: "This website", year: "2026", text: "Three-language personal site built through a documented AI-assisted engineering process.", tags: ["HTML", "CSS", "i18n"] }
    ],
    achievements: {
      title: "Achievements & activities",
      sub1: "Achievements",
      sub2: "Extracurricular"
    },
    achList: [
      { when: "Oct 2025", text: "ICPC Quarterfinalist" },
      { when: "Summer 2025", text: "nFactorial Incubator graduate — shipped battlestack.ai" },
      { when: "2026", text: "Passed Google's CASA security audit for an email integration I built" },
      { when: "2026", text: "Helped raise the app store rating from 4.2 to 4.6" }
    ],
    extraList: [
      { when: "Ongoing", text: "Competitive programming training in C++ for ICPC" },
      { when: "2025", text: "nFactorial Incubator: 10-week product build programme" },
      { when: "Ongoing", text: "Building and running my own Telegram products" }
    ],
    interests: { title: "Off the keyboard" },
    interestList: [
      { icon: "{ }", name: "Competitive programming", text: "Algorithms, contests, and the joy of an accepted verdict." },
      { icon: "↑↑", name: "Sport", text: "Gym and football keep my head clear." },
      { icon: "¶", name: "Books", text: "Engineering, business and a bit of fiction." },
      { icon: "♪", name: "Music", text: "Always on while I code." },
      { icon: "✈", name: "Travel", text: "New cities, new food, new perspectives." }
    ],
    plans: { title: "What's next" },
    planList: [
      { when: "2026—2028", text: "Finish my BSc in Information Systems at KBTU." },
      { when: "Next", text: "Go deeper into distributed systems and infrastructure for AI products." },
      { when: "Long term", text: "Build a product of my own that solves a real problem for people in Kazakhstan and beyond." }
    ],
    contact: {
      title: "Contact",
      lead: "Have an interesting problem? Write to me.",
      email: "Email ↗"
    },
    privacy: {
      title: "Privacy",
      text: "This site uses no cookies, analytics or trackers. Only your language choice is saved in your browser. I publish no phone number, home address, grades or documents here."
    },
    term: {
      title: "rassul@almaty: ~",
      close: "Close terminal",
      placeholder: "type help",
      welcome: "Welcome. This terminal is a tiny shell over this website.",
      hint: "Type help and press Enter. Tab completes, ↑ ↓ history, Esc closes.",
      help: [
        "whoami        who I am",
        "about         short bio",
        "education     where I study",
        "work          experience",
        "projects      things I built",
        "skills        tech stack",
        "contact       how to reach me",
        "goto <id>     scroll to a section (ls lists them)",
        "lang kk|ru|en switch language",
        "theme         toggle dark theme",
        "date          time in Almaty",
        "clear · exit"
      ],
      unknown: "command not found: {cmd}. Try help.",
      langUsage: "usage: lang kk | ru | en",
      langSet: "language set to",
      themeSet: "theme:",
      gotoUsage: "usage: goto",
      sudo: "Nice try. This incident will be reported to the ICPC jury."
    },
    footer: {
      built: "AI-assisted, hand-reviewed",
      terminal: "Open terminal",
      top: "Back to top ↑"
    }
  },

  ru: {
    meta: {
      title: "Расул Керимжанов — бэкенд-инженер",
      description: "Расул Керимжанов: бэкенд-инженер и студент КБТУ по направлению «Информационные системы», Алматы."
    },
    ui: {
      skip: "Перейти к содержимому",
      status: "Работаю в Алматы",
      langLabel: "Язык",
      menu: "Меню",
      tags: "Теги",
      theme: "Тёмная тема",
      terminal: "Открыть терминал",
      terminalShort: "терминал",
      teaser: "псс… попробуйте написать здесь sudo"
    },
    nav: {
      about: "Обо мне", education: "Образование", learning: "Учёба", work: "Работа", projects: "Проекты",
      achievements: "Достижения", interests: "Интересы", plans: "Планы", contact: "Контакты"
    },
    hero: {
      kicker: "Бэкенд-инженер · студент КБТУ · Алматы",
      lead: "Строю бэкенд и ИИ-агентов для продукта с миллионами платящих пользователей — и учусь на «Информационных системах» в КБТУ.",
      cta1: "Мои работы",
      hint: "↻ Покрутите глобус",
      cta2: "Связаться"
    },
    stats: [
      { n: "2M+", l: "платящих пользователей у продукта, над которым я работаю" },
      { n: "$200→$50", l: "дневные расходы на LLM после моего классификатора писем" },
      { n: "~70%", l: "обращений в поддержку теперь закрывают ИИ-агенты" },
      { n: "4.2→4.6", l: "рейтинг в сторе после изменений, проверенных A/B-тестами" }
    ],
    about: {
      title: "Обо мне",
      p1: "Я бэкенд-инженер с продуктовым мышлением. Люблю вести фичу от начала до конца: архитектура, интеграция LLM, раскатка и A/B-данные, которые показывают, стоило ли это делать.",
      p2: "Днём работаю в Zimran над SubPilot — финтех-приложением для управления подписками. Учусь в КБТУ, участвую в олимпиадах по программированию и запускаю свои небольшие продукты."
    },
    education: [
      {
        period: "2024 — 2028",
        title: "Казахстанско-Британский технический университет (КБТУ)",
        detail: "Бакалавриат, «Информационные системы» · выпуск в 2028 · Алматы"
      },
      {
        period: "— 2024",
        title: "Средняя школа",
        detail: "Общее среднее образование; там я начал с олимпиадного программирования."
      }
    ],
    learning: {
      title: "Учебное портфолио",
      intro: "Избранные курсы КБТУ и то, что я в них реально сделал."
    },
    courses: [
      { code: "SE", name: "Программная инженерия", text: "Требования, UML, agile-планирование, тестирование и код-ревью. Этот сайт — мой проект TSIS #01 по курсу." },
      { code: "DEV", name: "DevOps", text: "Контейнеры, CI/CD-пайплайны и деплой небольшого API-сервиса от начала до конца." },
      { code: "SEC", name: "Основы кибербезопасности", text: "Угрозы, защита сетей, основы криптографии и безопасная настройка систем." },
      { code: "PA", name: "Продуктовая аналитика", text: "Метрики, воронки, когорты и дизайн экспериментов — тот же набор, что я использую на работе в Amplitude." },
      { code: "BIS", name: "Бизнес-информационные системы", text: "Моделирование бизнес-процессов и система бронирования билетов как курсовой проект." }
    ],
    work: [
      {
        period: "2026 — сейчас", role: "Software Engineer", org: "Zimran",
        tag: "Финтех · SubPilot, Finelo, Coursiv",
        points: [
          "С нуля построил ключевую фичу продукта: ИИ-агентов, которые отменяют подписки пользователей онлайн и по телефону.",
          "Заменил платного почтового провайдера собственной интеграцией и прошёл аудит безопасности Google CASA.",
          "Снизил дневные расходы на LLM с $200 до $50 с помощью ML-классификатора, который фильтрует письма до LLM.",
          "Построил CRM, благодаря которой своя команда поддержки заменила аутсорс-подрядчика; ~70% обращений закрывают ИИ-агенты.",
          "Сделал потоки согласий и удаления данных для соответствия SOC 2, GDPR и CCPA в 10 репозиториях."
        ]
      },
      {
        period: "2025", role: "Full-Stack Engineer", org: "AlmaValley",
        tag: "EdTech · удалённо",
        points: [
          "Построил админ-процессы на основе документооборота для двух университетских платформ (общежития, академические записи).",
          "Превратил монолитный модуль выселения в настраиваемый процесс: на 40% меньше ручных шагов, миграция PostgreSQL без простоя."
        ]
      },
      {
        period: "2024", role: "Backend Engineer", org: "Dapmeet",
        tag: "Транскрибация встреч · Алматы",
        points: [
          "Построил аудиопайплайн: браузерное расширение стримит звук в асинхронный бэкенд с self-hosted Whisper и разделением по спикерам.",
          "Сделал админ-панель, чтобы бизнес-команда управляла аккаунтами, использованием и затратами без инженеров."
        ]
      },
      {
        period: "2023", role: "Software Engineer", org: "Независимые проекты",
        tag: "Контрактная работа · удалённо",
        points: [
          "ИИ-тест уровня английского с оценкой письма и речи через LLM: на 90% меньше ручной проверки для преподавателей.",
          "Telegram-боты для торговли (50K+ пользователей) с 6 платёжными провайдерами, идемпотентными заказами, возвратами и сверкой."
        ]
      }
    ],
    flow: {
      title: "Что делает SubPilot — простыми словами",
      caption: "Люди забывают про платные подписки и месяцами платят за сервисы, которыми не пользуются. SubPilot находит такие подписки и отменяет их за человека. Вот система, которую я для этого построил:",
      nodes: [
        { t: "Вы подключаете почту", d: "Приложение видит чеки и письма от сервисов, за которые вы платите" },
        { t: "Отбор писем", d: "Небольшая быстрая модель отсеивает лишнее, поэтому дорогой ИИ нужен в 4 раза реже" },
        { t: "ИИ-агент разбирается", d: "Понимает, что это за подписка и как её отменить" },
        { t: "Отмена", d: "Агент сам отменяет её на сайте или звонит в компанию по телефону" },
        { t: "Готово", d: "Около 70% случаев — без участия человека, сложные передаются поддержке" }
      ]
    },
    projects: [
      { name: "battlestack.ai", year: "2025", text: "Платформа для дуэлей 1 на 1 по спортивному программированию в реальном времени, сделанная в nFactorial Incubator: SSE, Judge0, подбор соперников по рейтингу.", tags: ["SSE", "Judge0", "Matchmaking"] },
      { name: "Игровой Telegram-бот", year: "2024—", text: "Моя собственная игра с внутриигровой экономикой. Вырастил её до 3000+ пользователей и около 500 платящих в месяц.", tags: ["Python", "Платежи", "Рост"] },
      { name: "Агенты отмены подписок", year: "2026", text: "ИИ-агенты, которые отменяют подписки за пользователя онлайн и по телефону — ключевая фича SubPilot.", tags: ["LLM-агенты", "Голос", "FastAPI"] },
      { name: "Аудиопайплайн на Whisper", year: "2024", text: "Стриминг звука из Google Meet в self-hosted бэкенд транскрибации, который выдерживает длинные записи под нагрузкой.", tags: ["Whisper", "asyncio", "Диаризация"] },
      { name: "ИИ-тест по английскому", year: "2023", text: "Тест по четырём навыкам с оценкой через LLM и автоматическим прокторингом.", tags: ["LLM", "Речь", "Прокторинг"] },
      { name: "Этот сайт", year: "2026", text: "Личный сайт на трёх языках, сделанный по задокументированному инженерному процессу с ИИ-ассистентом.", tags: ["HTML", "CSS", "i18n"] }
    ],
    achievements: {
      title: "Достижения и активности",
      sub1: "Достижения",
      sub2: "Внеучебная деятельность"
    },
    achList: [
      { when: "Окт 2025", text: "Четвертьфиналист ICPC" },
      { when: "Лето 2025", text: "Выпускник nFactorial Incubator — запустил battlestack.ai" },
      { when: "2026", text: "Прошёл аудит безопасности Google CASA для своей почтовой интеграции" },
      { when: "2026", text: "Помог поднять рейтинг приложения в сторе с 4.2 до 4.6" }
    ],
    extraList: [
      { when: "Постоянно", text: "Тренировки по спортивному программированию на C++ для ICPC" },
      { when: "2025", text: "nFactorial Incubator: 10-недельная программа по созданию продукта" },
      { when: "Постоянно", text: "Создаю и веду собственные Telegram-продукты" }
    ],
    interests: { title: "Вне клавиатуры" },
    interestList: [
      { icon: "{ }", name: "Спортивное программирование", text: "Алгоритмы, контесты и радость от вердикта Accepted." },
      { icon: "↑↑", name: "Спорт", text: "Зал и футбол помогают держать голову ясной." },
      { icon: "¶", name: "Книги", text: "Инженерия, бизнес и немного художественной литературы." },
      { icon: "♪", name: "Музыка", text: "Всегда играет, пока я пишу код." },
      { icon: "✈", name: "Путешествия", text: "Новые города, новая еда, новые взгляды." }
    ],
    plans: { title: "Что дальше" },
    planList: [
      { when: "2026—2028", text: "Окончить бакалавриат по «Информационным системам» в КБТУ." },
      { when: "Дальше", text: "Углубиться в распределённые системы и инфраструктуру для ИИ-продуктов." },
      { when: "В перспективе", text: "Создать свой продукт, который решает реальную проблему людей в Казахстане и за его пределами." }
    ],
    contact: {
      title: "Контакты",
      lead: "Есть интересная задача? Напишите мне.",
      email: "Почта ↗"
    },
    privacy: {
      title: "Конфиденциальность",
      text: "Сайт не использует cookies, аналитику и трекеры. В браузере сохраняется только выбранный язык. Я не публикую здесь телефон, домашний адрес, оценки и документы."
    },
    term: {
      title: "rassul@almaty: ~",
      close: "Закрыть терминал",
      placeholder: "введите help",
      welcome: "Добро пожаловать. Это маленький терминал поверх сайта.",
      hint: "Введите help и нажмите Enter. Tab — автодополнение, ↑ ↓ — история, Esc — закрыть.",
      help: [
        "whoami        кто я",
        "about         коротко обо мне",
        "education     где учусь",
        "work          опыт работы",
        "projects      что я построил",
        "skills        стек технологий",
        "contact       как со мной связаться",
        "goto <id>     перейти к разделу (ls — список)",
        "lang kk|ru|en сменить язык",
        "theme         переключить тёмную тему",
        "date          время в Алматы",
        "clear · exit"
      ],
      unknown: "команда не найдена: {cmd}. Попробуйте help.",
      langUsage: "использование: lang kk | ru | en",
      langSet: "язык переключён на",
      themeSet: "тема:",
      gotoUsage: "использование: goto",
      sudo: "Хорошая попытка. Об инциденте будет сообщено жюри ICPC."
    },
    footer: {
      built: "Сделано с ИИ, проверено вручную",
      terminal: "Открыть терминал",
      top: "Наверх ↑"
    }
  },

  kk: {
    meta: {
      title: "Расул Керімжанов — бэкенд-инженер",
      description: "Расул Керімжанов: бэкенд-инженер, ҚБТУ-дың «Ақпараттық жүйелер» мамандығының студенті, Алматы."
    },
    ui: {
      skip: "Негізгі мазмұнға өту",
      status: "Алматыда жұмыс істеймін",
      langLabel: "Тіл",
      menu: "Мәзір",
      tags: "Тегтер",
      theme: "Қараңғы тақырып",
      terminal: "Терминалды ашу",
      terminalShort: "терминал",
      teaser: "сс… мұнда sudo деп жазып көріңіз"
    },
    nav: {
      about: "Мен туралы", education: "Білім", learning: "Оқу", work: "Жұмыс", projects: "Жобалар",
      achievements: "Жетістіктер", interests: "Қызығушылықтар", plans: "Жоспарлар", contact: "Байланыс"
    },
    hero: {
      kicker: "Бэкенд-инженер · ҚБТУ студенті · Алматы",
      lead: "Миллиондаған ақылы пайдаланушысы бар өнімге бэкенд пен ЖИ-агенттер жасаймын, әрі ҚБТУ-да «Ақпараттық жүйелер» мамандығында оқимын.",
      cta1: "Жұмыстарым",
      hint: "↻ Глобусты айналдырыңыз",
      cta2: "Байланысу"
    },
    stats: [
      { n: "2M+", l: "мен жұмыс істейтін өнімнің ақылы пайдаланушылары" },
      { n: "$200→$50", l: "менің электрондық хат классификаторымнан кейінгі LLM-ге күндізгі шығын" },
      { n: "~70%", l: "қолдау қызметіне түскен өтініштерді енді ЖИ-агенттер шешеді" },
      { n: "4.2→4.6", l: "A/B-тестпен тексерілген өзгерістерден кейінгі дүкендегі рейтинг" }
    ],
    about: {
      title: "Мен туралы",
      p1: "Мен өнімдік ойлауы бар бэкенд-инженермін. Функцияны басынан аяғына дейін жүргізгенді ұнатамын: архитектура, LLM интеграциясы, іске қосу және оны жасауға тұрарлық па екенін көрсететін A/B деректері.",
      p2: "Күндіз Zimran компаниясында SubPilot қаржы-технологиялық жазылым қосымшасы бойынша жұмыс істеймін. ҚБТУ-да оқимын, бағдарламалау олимпиадаларына қатысамын және өз шағын өнімдерімді шығарамын."
    },
    education: [
      {
        period: "2024 — 2028",
        title: "Қазақстан-Британ техникалық университеті (ҚБТУ)",
        detail: "Бакалавриат, «Ақпараттық жүйелер» · 2028 жылы бітіремін · Алматы"
      },
      {
        period: "— 2024",
        title: "Орта мектеп",
        detail: "Жалпы орта білім; олимпиадалық бағдарламалауды сол жерде бастадым."
      }
    ],
    learning: {
      title: "Оқу портфолиосы",
      intro: "ҚБТУ-дағы таңдаулы курстар және оларда нақты не істегенім."
    },
    courses: [
      { code: "SE", name: "Бағдарламалық инженерия", text: "Талаптар, UML, agile-жоспарлау, тестілеу және код-ревью. Бұл сайт — осы курс бойынша TSIS #01 жобам." },
      { code: "DEV", name: "DevOps", text: "Контейнерлер, CI/CD-пайплайндар және шағын API-сервисті басынан аяғына дейін жариялау." },
      { code: "SEC", name: "Киберқауіпсіздік негіздері", text: "Қауіптер, желіні қорғау, криптография негіздері және жүйелерді қауіпсіз баптау." },
      { code: "PA", name: "Өнімдік аналитика", text: "Метрикалар, воронкалар, когорттар және эксперимент дизайны — жұмыста Amplitude-та қолданатын құралдарым." },
      { code: "BIS", name: "Бизнес-ақпараттық жүйелер", text: "Бизнес-процестерді модельдеу және курстық жоба ретінде билет брондау жүйесі." }
    ],
    work: [
      {
        period: "2026 — қазір", role: "Software Engineer", org: "Zimran",
        tag: "Финтех · SubPilot, Finelo, Coursiv",
        points: [
          "Өнімнің негізгі функциясын нөлден жасадым: пайдаланушылардың жазылымдарын онлайн және телефон арқылы тоқтататын ЖИ-агенттер.",
          "Ақылы пошта провайдерін өз интеграциямызбен алмастырып, Google CASA қауіпсіздік аудитінен өттім.",
          "Хаттарды LLM-ге дейін сүзетін ML-классификатор арқылы LLM-ге күндізгі шығынды $200-ден $50-ге дейін азайттым.",
          "CRM жүйесін жасадым: соның арқасында ішкі қолдау командасы аутсорс мердігерін алмастырды; өтініштердің ~70%-ын ЖИ-агенттер шешеді.",
          "10 репозиторийде SOC 2, GDPR және CCPA талаптарына сай келісім беру және деректерді жою процестерін жасадым."
        ]
      },
      {
        period: "2025", role: "Full-Stack Engineer", org: "AlmaValley",
        tag: "EdTech · қашықтан",
        points: [
          "Екі университет платформасына (жатақханалар, академиялық жазбалар) құжатқа негізделген әкімшілік процестерді жасадым.",
          "Жатақханадан шығудың монолитті модулін бапталатын процеске айналдырдым: қолмен орындалатын қадамдар 40%-ға азайды, PostgreSQL миграциясы тоқтаусыз өтті."
        ]
      },
      {
        period: "2024", role: "Backend Engineer", org: "Dapmeet",
        tag: "Кездесулерді транскрипциялау · Алматы",
        points: [
          "Аудио пайплайн жасадым: браузер кеңейтімі дыбысты self-hosted Whisper және спикерлерді бөлу бар асинхронды бэкендке жібереді.",
          "Бизнес командасы аккаунттарды, пайдалануды және шығындарды инженерлерсіз басқаруы үшін әкімші панелін жасадым."
        ]
      },
      {
        period: "2023", role: "Software Engineer", org: "Тәуелсіз жобалар",
        tag: "Келісімшарттық жұмыс · қашықтан",
        points: [
          "Жазу мен сөйлеуді LLM арқылы бағалайтын ағылшын тілі деңгейінің ЖИ-тесті: мұғалімдердің қолмен тексеруі 90%-ға азайды.",
          "6 төлем провайдері, идемпотентті тапсырыстар, қайтарымдар мен салыстыру бар сауда Telegram-боттары (50K+ пайдаланушы)."
        ]
      }
    ],
    flow: {
      title: "SubPilot не істейді — қарапайым тілмен",
      caption: "Адамдар ақылы жазылымдарды ұмытып, қолданбайтын сервистер үшін айлап төлей береді. SubPilot осындай жазылымдарды тауып, адамның орнына тоқтатады. Ол үшін мен жасаған жүйе:",
      nodes: [
        { t: "Поштаңызды қосасыз", d: "Қосымша сіз төлейтін сервистерден келген чектер мен хаттарды көреді" },
        { t: "Хаттарды іріктеу", d: "Шағын жылдам модель қажетсізін алып тастайды, сондықтан қымбат ЖИ 4 есе сирек қажет" },
        { t: "ЖИ-агент анықтайды", d: "Бұл қандай жазылым екенін және оны қалай тоқтату керегін түсінеді" },
        { t: "Тоқтату", d: "Агент оны сайтта өзі тоқтатады немесе компанияға телефон соғады" },
        { t: "Дайын", d: "Жағдайлардың шамамен 70%-ы адамсыз шешіледі, күрделілері қолдау қызметіне беріледі" }
      ]
    },
    projects: [
      { name: "battlestack.ai", year: "2025", text: "nFactorial Incubator-да жасалған нақты уақыттағы 1v1 спорттық бағдарламалау платформасы: SSE, Judge0, рейтинг бойынша қарсылас таңдау.", tags: ["SSE", "Judge0", "Matchmaking"] },
      { name: "Ойын Telegram-боты", year: "2024—", text: "Ішкі экономикасы бар өз ойыным. Оны 3000+ пайдаланушыға және айына шамамен 500 ақылы пайдаланушыға дейін өсірдім.", tags: ["Python", "Төлемдер", "Өсу"] },
      { name: "Жазылымды тоқтату агенттері", year: "2026", text: "Пайдаланушы үшін жазылымдарды онлайн және телефон арқылы тоқтататын ЖИ-агенттер — SubPilot-тың негізгі функциясы.", tags: ["LLM-агенттер", "Дауыс", "FastAPI"] },
      { name: "Whisper аудио пайплайны", year: "2024", text: "Google Meet дыбысын ұзақ жазбаларды жүктеме кезінде де көтеретін self-hosted транскрипция бэкендіне жіберу.", tags: ["Whisper", "asyncio", "Диаризация"] },
      { name: "Ағылшын тілінің ЖИ-тесті", year: "2023", text: "LLM арқылы бағалау және автоматты прокторинг бар төрт дағды бойынша тест.", tags: ["LLM", "Сөйлеу", "Прокторинг"] },
      { name: "Осы сайт", year: "2026", text: "ЖИ-көмекшімен құжатталған инженерлік процесс арқылы жасалған үш тілді жеке сайт.", tags: ["HTML", "CSS", "i18n"] }
    ],
    achievements: {
      title: "Жетістіктер мен белсенділік",
      sub1: "Жетістіктер",
      sub2: "Сабақтан тыс іс-әрекет"
    },
    achList: [
      { when: "Қаз 2025", text: "ICPC ширек финалисі" },
      { when: "2025 жаз", text: "nFactorial Incubator түлегі — battlestack.ai-ды іске қостым" },
      { when: "2026", text: "Өзім жасаған пошта интеграциясы үшін Google CASA қауіпсіздік аудитінен өттім" },
      { when: "2026", text: "Қосымшаның дүкендегі рейтингін 4.2-ден 4.6-ға көтеруге көмектестім" }
    ],
    extraList: [
      { when: "Тұрақты", text: "ICPC үшін C++ тілінде спорттық бағдарламалау жаттығулары" },
      { when: "2025", text: "nFactorial Incubator: өнім жасаудың 10 апталық бағдарламасы" },
      { when: "Тұрақты", text: "Өз Telegram-өнімдерімді жасап, жүргіземін" }
    ],
    interests: { title: "Пернетақтадан тыс" },
    interestList: [
      { icon: "{ }", name: "Спорттық бағдарламалау", text: "Алгоритмдер, контесттер және Accepted вердиктінің қуанышы." },
      { icon: "↑↑", name: "Спорт", text: "Спортзал мен футбол ойымды сергек ұстайды." },
      { icon: "¶", name: "Кітаптар", text: "Инженерия, бизнес және аздап көркем әдебиет." },
      { icon: "♪", name: "Музыка", text: "Код жазғанда үнемі ойнап тұрады." },
      { icon: "✈", name: "Саяхат", text: "Жаңа қалалар, жаңа тағамдар, жаңа көзқарастар." }
    ],
    plans: { title: "Алдағы жоспарлар" },
    planList: [
      { when: "2026—2028", text: "ҚБТУ-да «Ақпараттық жүйелер» бакалавриатын бітіру." },
      { when: "Келесі", text: "Таратылған жүйелер мен ЖИ-өнімдерге арналған инфрақұрылымды тереңірек меңгеру." },
      { when: "Болашақта", text: "Қазақстандағы және одан тыс жерлердегі адамдардың нақты мәселесін шешетін өз өнімімді жасау." }
    ],
    contact: {
      title: "Байланыс",
      lead: "Қызықты міндетіңіз бар ма? Маған жазыңыз.",
      email: "Пошта ↗"
    },
    privacy: {
      title: "Құпиялылық",
      text: "Сайт cookie файлдарын, аналитиканы немесе трекерлерді қолданбайды. Браузерде тек таңдалған тіл сақталады. Мұнда телефон нөмірін, үй мекенжайын, бағаларды немесе құжаттарды жарияламаймын."
    },
    term: {
      title: "rassul@almaty: ~",
      close: "Терминалды жабу",
      placeholder: "help деп жазыңыз",
      welcome: "Қош келдіңіз. Бұл — сайттың үстіндегі шағын терминал.",
      hint: "help деп жазып, Enter басыңыз. Tab — толықтыру, ↑ ↓ — тарих, Esc — жабу.",
      help: [
        "whoami        мен кіммін",
        "about         мен туралы қысқаша",
        "education     қайда оқимын",
        "work          жұмыс тәжірибесі",
        "projects      не жасадым",
        "skills        технологиялар",
        "contact       байланыс",
        "goto <id>     бөлімге өту (тізімі — ls)",
        "lang kk|ru|en тілді ауыстыру",
        "theme         қараңғы тақырыпты қосу",
        "date          Алматыдағы уақыт",
        "clear · exit"
      ],
      unknown: "команда табылмады: {cmd}. help деп көріңіз.",
      langUsage: "қолдану: lang kk | ru | en",
      langSet: "тіл ауыстырылды:",
      themeSet: "тақырып:",
      gotoUsage: "қолдану: goto",
      sudo: "Жақсы талпыныс. Бұл оқиға туралы ICPC қазылар алқасына хабарланады."
    },
    footer: {
      built: "ЖИ көмегімен жасалып, қолмен тексерілді",
      terminal: "Терминалды ашу",
      top: "Жоғарыға ↑"
    }
  }
};
if (typeof module !== "undefined") module.exports = window.CONTENT;
