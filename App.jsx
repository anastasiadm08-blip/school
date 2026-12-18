import React, { useState } from 'react';
import {
  Terminal,
  Code2,
  Play,
  CheckCircle2,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Clock,
  Users,
  FileText,
  Video,
  Trophy,
  Layers,
  ShieldCheck,
  Send,
  Phone,
  MessageCircle,
  Sparkles,
  UserCheck,
  AlertCircle,
  ExternalLink,
  Check,
  FolderGit2,
  Braces,
  GraduationCap,
  Sliders,
  FastForward,
  Target,
  Cpu,
  Copy
} from 'lucide-react';

// Единая константа названия школы — динамически подставляется во все секции, документы и подвал
const BRAND_NAME = "CodeTrack";

// Прямая ссылка на Telegram школы
const TELEGRAM_CONTACT_URL = "https://t.me/codetrack_school";

// Адрес вашей CRM на Amvera для приема заявок с сайта
const CRM_LEAD_API_URL = "https://srm-anastasiadm08.msk1.amvera.tech/api/lead";

// Реквизиты Исполнителя и Оператора персональных данных (плательщик НПД / самозанятая)
const LEGAL_ENTITY_FULL_NAME = "Грызунова Анастасия Дмитриевна";
const LEGAL_ENTITY_INN = "504792529408";
const LEGAL_CONTACT_EMAIL = ""; // При желании впишите сюда контактный e-mail для обращений по 152-ФЗ

// Исходный код для кнопки копирования в интерактивном окне IDE
const IDE_RAW_SNIPPETS = {
  'bot.py': `from aiogram import Router, types
from aiogram.filters import Command
import aiosqlite

router = Router()

@router.message(Command("deadlines"))
async def cmd_deadlines(message: types.Message) -> None:
    async with aiosqlite.connect("school.db") as db:
        cursor = await db.execute(
            "SELECT subject, due_date FROM tasks "
            "WHERE user_id = ? AND done = 0 ORDER BY due_date LIMIT 5",
            (message.from_user.id,),
        )
        rows = await cursor.fetchall()

    if not rows:
        await message.answer("Активных дедлайнов нет — все задачи закрыты.")
        return

    lines = [f"• {subj} — до {due}" for subj, due in rows]
    await message.answer("Ближайшие сдачи:\\n" + "\\n".join(lines))`,

  'olymp.py': `import sys

def can_place(coords: list[int], k: int, min_dist: int) -> bool:
    placed, last = 1, coords[0]
    for x in coords[1:]:
        if x - last >= min_dist:
            placed += 1
            last = x
            if placed >= k:
                return True
    return False

def solve() -> None:
    data = list(map(int, sys.stdin.read().split()))
    n, k, coords = data[0], data[1], sorted(data[2:])
    lo, hi = 0, coords[-1] - coords[0] + 1
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if can_place(coords, k, mid):
            lo = mid
        else:
            hi = mid
    print(lo)

if __name__ == "__main__":
    solve()`,

  'kege_27.py': `K = 89

def solve_file(path: str) -> int:
    with open(path) as f:
        n = int(f.readline())
        min_pref: list[int | None] = [None] * K
        min_pref[0] = 0
        pref, best_sum = 0, 0

        for _ in range(n):
            pref += int(f.readline())
            rem = pref % K
            if min_pref[rem] is not None:
                best_sum = max(best_sum, pref - min_pref[rem])
            else:
                min_pref[rem] = pref
    return best_sum

print(solve_file("27_A.txt"), solve_file("27_B.txt"))`
};

// 4 сценария «Конструктора точки старта» (#track)
const START_SCENARIOS = [
  {
    id: 'age_9_10_zero',
    badge: 'Сценарий 01 • Мягкий старт',
    title: '9–10 лет, совсем с нуля',
    skipTag: 'МЯГКИЙ ВХОД → PYTHON',
    skipHighlight: false,
    route: 'Короткий старт со Scratch → плавный переход в текстовый код на Python',
    description:
      'Короткий старт со Scratch для понимания циклов, условий и координат без страха перед клавиатурой и синтаксическими опечатками, затем плавный переход в настоящий Python.',
    formDirection: 'Программирование с нуля (9–17 лет)',
    suggestedAge: '10'
  },
  {
    id: 'age_11_17_or_scratch',
    badge: 'Сценарий 02 • Без детских блоков',
    title: '11–17 лет с нуля (или уже знаком со Scratch)',
    skipTag: '✓ SCRATCH ПОЛНОСТЬЮ ПРОПУСКАЕМ!',
    skipHighlight: true,
    route: 'Начинаем с 1-го урока со взрослого текстового кода на Python и алгоритмической логики',
    description:
      'Scratch полностью пропускаем! Сразу настраиваем взрослую IDE, изучаем структуры данных, условия, циклы, функции и учимся самостоятельно проектировать алгоритмы.',
    formDirection: 'Программирование с нуля (9–17 лет)',
    suggestedAge: '13'
  },
  {
    id: 'knows_python_base',
    badge: 'Сценарий 03 • Для продолжающих',
    title: 'Уже знает базу Python',
    skipTag: '✓ SCRATCH И БАЗОВЫЕ ТЕМЫ ПРОПУСКАЕМ!',
    skipHighlight: true,
    route: 'Сразу углубленный Python, прикладные IT-проекты (боты, веб, БД, Git) или олимпиадный трек',
    description:
      'Scratch и базовые темы пропускаем! Входная диагностика определяет ученика сразу на его реальный уровень: создание сервисов для портфолио на GitHub или спортивные алгоритмы.',
    formDirection: 'Для продолжающих (пропускаем Scratch / базу)',
    suggestedAge: '14'
  },
  {
    id: 'exam_prep_target',
    badge: 'Сценарий 04 • Целевой экзамен',
    title: 'Нужна подготовка к ОГЭ или ЕГЭ',
    skipTag: '✓ ОТДЕЛЬНЫЙ ЭКЗАМЕНАЦИОННЫЙ КУРС',
    skipHighlight: true,
    route: 'Без лишних общих модулей: входной срез по кодификатору ФИПИ и работа строго на целевой балл',
    description:
      'Самостоятельный курс для 8–9 или 10–11 классов. Определяем текущий балл на диагностике, закрываем пробелы в Python и системно отрабатываем все задания экзамена.',
    formDirection: 'Отдельный курс ЕГЭ / КЕГЭ по информатике (10–11 кл.)',
    suggestedAge: '16'
  }
];

// Карточки проектов и результатов учеников (#projects)
const STUDENT_PROJECTS = [
  {
    id: 1,
    category: 'dev',
    categoryLabel: 'Промышленная разработка',
    title: 'Асинхронный Telegram-бот планировщик',
    age: '13–17 лет',
    stack: ['Python 3.12', 'aiogram 3', 'aiosqlite', 'FSM', 'Linux VPS'],
    learned:
      'Учится работать с асинхронностью (async/await), реляционными базами данных и SQL-запросами, машиной состояний FSM и деплоем бота на удаленный VPS-сервер.',
    terminalPreview: [
      { type: 'cmd', text: '$ python3 -m bot.app' },
      { type: 'info', text: 'INFO:aiogram.dispatcher:Start polling @planner_school_bot' },
      { type: 'info', text: 'SQLite FSM state updated • user_id=481920 (1.8 ms)' },
      { type: 'ok', text: '[200 OK] Уведомления о дедлайнах доставлены' }
    ]
  },
  {
    id: 2,
    category: 'dev',
    categoryLabel: 'Промышленная разработка',
    title: 'Многостраничный веб-сервис с API',
    age: '12–17 лет',
    stack: ['HTML/CSS', 'JS', 'FastAPI', 'REST API', 'GitHub'],
    learned:
      'Учится клиент-серверной архитектуре, проектированию эндпоинтов, асинхронным HTTP-запросам fetch, адаптивной верстке и командной культуре работы с ветками в Git.',
    terminalPreview: [
      { type: 'cmd', text: '$ uvicorn main:app --host 0.0.0.0 --port 8000' },
      { type: 'info', text: 'GET /api/v1/projects HTTP/1.1 -> 200 OK (11 ms)' },
      { type: 'info', text: 'git push origin main -> GitHub Actions CI passed' },
      { type: 'ok', text: 'Production deploy ready • Репозиторий в портфолио' }
    ]
  },
  {
    id: 3,
    category: 'olymp',
    categoryLabel: 'Олимпиады',
    title: 'Решение олимпиадных контестов на время',
    age: '11–17 лет',
    stack: ['Python', 'Алгоритмы', 'Бинпоиск', 'ДП', 'Графы'],
    learned:
      'Учится строго оценивать асимптотическую сложность по времени и памяти O(N log N), находить краевые случаи и проходить жесткие стресс-тесты в системах автопроверки.',
    terminalPreview: [
      { type: 'cmd', text: 'Submitting problem D (Binary Search + Greedy)...' },
      { type: 'info', text: 'Limits: N = 100_000 • Time: 1.0s • Memory: 256 MB' },
      { type: 'info', text: 'Running test #1 ... #14 ... #48' },
      { type: 'ok', text: 'Verdict: OK • 46 ms / 11.2 MB • Score: 100 / 100' }
    ]
  },
  {
    id: 4,
    category: 'exams',
    categoryLabel: 'ОГЭ / ЕГЭ',
    title: 'Задачи №24–27 КЕГЭ и №15.2 ОГЭ на полный балл',
    age: '14–17 лет (8–11 кл.)',
    stack: ['Python', 'Потоковое чтение файлов', 'Префиксные суммы', 'Сортировки'],
    learned:
      'Учится писать безошибочный алгоритмический код без переполнения памяти на файлах в 2.5 миллиона строк и перепроверять ответы аналитическим и программным способом.',
    terminalPreview: [
      { type: 'cmd', text: '$ python3 kege_27.py' },
      { type: 'info', text: '27_A.txt (N = 950) -> 184408 | Verification: OK' },
      { type: 'info', text: '27_B.txt (N = 2_500_000) -> 49182735491 (0.64 sec)' },
      { type: 'ok', text: 'Итог по критериям ФИПИ: 2/2 первичных балла' }
    ]
  },
  {
    id: 5,
    category: 'games',
    categoryLabel: '2D-игры',
    title: 'Аркадная 2D-игра с физикой и коллизиями',
    age: '9–12 лет',
    stack: ['Python', 'Pygame', 'ООП', '60 FPS Loop'],
    learned:
      'Учится проектировать классы и объекты (ООП), управлять игровым циклом 60 FPS, рассчитывать физику столкновений, векторы движения и сохранять таблицу рекордов.',
    terminalPreview: [
      { type: 'cmd', text: '$ python3 game_engine.py' },
      { type: 'info', text: 'Pygame Window 1280x720 • 60 FPS locked' },
      { type: 'info', text: 'Entities spawned: 24 • AABB Collisions active' },
      { type: 'ok', text: 'Level completed • Highscore saved to state.json' }
    ]
  }
];

// Тарифы обучения (#pricing)
const PRICING_PLANS = [
  {
    id: 'group',
    name: 'Мини-группа (3–5 чел.)',
    badge: 'Оптимальный старт',
    popular: false,
    basePrice: 6800,
    description:
      'Живые занятия в малой группе строго одного уровня: для основного трека Python или отдельного курса ОГЭ / ЕГЭ.',
    features: [
      '4 занятия в месяц по 100 минут (90 мин урок + 10 мин перерыв)',
      'Подбор мини-группы 3–5 человек строго по уровню и возрасту',
      'Проверка ДЗ с ручным ревью кода и разбором ошибок',
      'Закрытый чат с преподавателем для вопросов между уроками',
      'Подробный ежемесячный отчет родителю в мессенджер',
      'Записи всех занятий и мини-разбор при пропуске по болезни'
    ]
  },
  {
    id: 'hybrid',
    name: 'Гибрид: Группа + Ментор',
    badge: 'Хит выбора',
    popular: true,
    basePrice: 10500,
    description:
      'Командная динамика мини-группы + регулярные личные созвоны 1-на-1 для сложных задач и своего проекта.',
    features: [
      'Всё, что входит в тариф «Мини-группа (3–5 чел.)»',
      '+ 2 индивидуальных урока по 45 минут с ментором каждый месяц',
      'Докрутка архитектуры личного проекта для портфолио на GitHub',
      'Персональный разбор сложных задач КЕГЭ (№24–27) или олимпиад',
      'Гибкая корректировка сложности под растущий темп ученика'
    ]
  },
  {
    id: 'individual',
    name: 'Индивидуально 1-на-1',
    badge: 'Персональный трек',
    popular: false,
    basePrice: 13600,
    description:
      'Полностью персональная программа, гибкое расписание и 100% внимания преподавателя под конкретную цель.',
    features: [
      'Индивидуальные занятия 1-на-1 по персональной траектории',
      'Старт ровно с вашей точки — пропускаем все знакомые темы',
      'Гибкое расписание с учетом школы, секций и смен',
      'Целевой фокус: интенсив к ЕГЭ/ОГЭ, перечневые олимпиады или проект',
      'Прямой контакт преподавателя с родителем и личный трекер прогресса'
    ]
  }
];

// Вопросы и ответы FAQ (#faq — 6 вопросов)
const FAQ_ITEMS = [
  {
    q: 'Подойдет ли обучение с нуля, а если ребенок уже программировал — придется ли начинать сначала?',
    a: 'Обучение выстроено для школьников 9–17 лет как с полного нуля, так и для продолжающих. Никакой уравниловки нет: для ребят 9–10 лет с нуля предусмотрен мягкий старт со Scratch и плавным переходом в Python. Если ученику 11–17 лет ИЛИ он уже знаком со Scratch — мы полностью пропускаем Scratch и сразу пишем текстовый код на Python. А продолжающих тестируем на бесплатной диагностике и берем сразу на их реальный уровень: углубленный Python, создание IT-проектов или алгоритмический трек.'
  },
  {
    q: 'Можно ли записаться отдельно только на курс подготовки к ОГЭ или ЕГЭ по информатике?',
    a: 'Да, это полностью самостоятельные целевые курсы для 8–9 классов (ОГЭ) и 10–11 классов (КЕГЭ). Проходить перед ними базовые общеразвивающие модули школы с первого года не нужно: на диагностике мы проводим стартовый срез по кодификатору ФИПИ и выстраиваем личный маршрут строго под высокий экзаменационный балл.'
  },
  {
    q: 'Какой компьютер или ноутбук нужен для занятий?',
    a: 'Подойдет любой исправный домашний ноутбук или стационарный компьютер на Windows 10/11, macOS или Linux со стабильным интернетом, микрофоном и наушниками. Мощная игровая видеокарта не нужна: Python 3.12, VS Code / PyCharm и тренажеры КЕГЭ быстро работают даже на обычных учебных ноутбуках. С установкой программ бесплатно помогаем перед стартом.'
  },
  {
    q: 'Что делать, если ребенок пропустит групповое занятие по болезни?',
    a: 'Знания и тема не теряются. После каждого урока сохраняется HD-запись и весь написанный код, а перед следующим занятием группы преподаватель проводит с учеником короткий индивидуальный мини-разбор темы, чтобы он спокойно выполнил практику и уверенно продолжил работу вместе со всеми.'
  },
  {
    q: 'Как выбрать между олимпиадным треком, промышленной разработкой и курсом ОГЭ/ЕГЭ?',
    a: 'Выбирать вслепую заранее не нужно. На бесплатном 45-минутном уроке-диагностике мы смотрим, как школьник рассуждает на реальных задачах, и обсуждаем цели семьи. Если впереди 9 или 11 класс — фокусируемся на ОГЭ/КЕГЭ или перечневых олимпиадах (дающих шанс на БВИ в топ-вузы). Если ученик в 5–8 классе или хочет создавать работающие сервисы — идем в Python и промышленную разработку с портфолио на GitHub.'
  },
  {
    q: 'Как производится оплата и выдаются ли чеки?',
    a: 'Работаем официально на территории РФ по прозрачному публичному договору-оферте — без банковских рассрочек и кредитов на годы вперед. Оплата производится безналичным путем (картой или через СБП) помесячно либо за модуль из 3 месяцев со скидкой 10%, а после оплаты вам направляется официальный электронный чек ФНС из системы «Мой налог».'
  }
];

// Встроенное портретное фото основателя (Data URI — работает сразу без отдельных папок и файлов)
const FOUNDER_PHOTO_SRC = "data:image/jpeg;base64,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";

export default function App() {
  // Мобильное бургер-меню
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Состояние интерактивного окна IDE в Hero-секции
  const [activeIdeTab, setActiveIdeTab] = useState('bot.py'); // 'bot.py' | 'olymp.py' | 'kege_27.py'
  const [terminalVisible, setTerminalVisible] = useState(true);
  const [isRunningCode, setIsRunningCode] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [runCounter, setRunCounter] = useState(1);

  // Состояние «Конструктора точки старта» (#track)
  const [activeScenarioId, setActiveScenarioId] = useState('age_11_17_or_scratch');

  // Состояние фильтра этапов Дорожной карты (#track)
  const [roadmapStage, setRoadmapStage] = useState('all'); // 'all' | 'year1' | 'year2' | 'exams'

  // Состояние фильтра проектов учеников (#projects)
  const [projectCategory, setProjectCategory] = useState('all');

  // Переключатель периода оплаты в тарифах (#pricing)
  const [billingCycle, setBillingCycle] = useState('module3'); // 'monthly' | 'module3'

  // Открытый вопрос в аккордеоне FAQ (#faq)
  const [openFaq, setOpenFaq] = useState(0);

  // Модальные окна для юридических документов ('privacy' | 'offer' | null)
  const [activeLegalModal, setActiveLegalModal] = useState(null);

  // Состояние полей формы заявки (#lead-form)
  const [formState, setFormState] = useState({
    parentName: '',
    contact: '',
    childAge: '13 лет',
    direction: 'Подобрать программу на диагностике',
    contactMethod: 'Telegram',
    selectedPlanBadge: ''
  });

  // СТРОГО ПО 152-ФЗ РФ: чекбокс согласия по умолчанию НЕ отмечен
  const [consentChecked, setConsentChecked] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Внешние запросы к Google Fonts отключены (используются локальные системные шрифты без передачи IP за рубеж)

  // Плавный переход к секции и предзаполнение направления/тарифа в форме заявки
  const navigateTo = (sectionId, preset = {}) => {
    setMobileMenuOpen(false);

    if (preset.direction || preset.planName || preset.age) {
      setIsSuccess(false);
      setFormState((prev) => ({
        ...prev,
        ...(preset.direction ? { direction: preset.direction } : {}),
        ...(preset.age ? { childAge: `${preset.age} лет` } : {}),
        ...(preset.planName
          ? {
              selectedPlanBadge: `${preset.planName} (${
                billingCycle === 'module3' ? 'Модуль 3 мес −10%' : 'Помесячно'
              })`
            }
          : {})
      }));
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Кнопка «Запустить» в окне IDE
  const handleRunCode = () => {
    setTerminalVisible(true);
    setIsRunningCode(true);
    setTimeout(() => {
      setIsRunningCode(false);
      setRunCounter((c) => c + 1);
    }, 340);
  };

  // Копирование кода активной вкладки IDE
  const handleCopyCode = async () => {
    const raw = IDE_RAW_SNIPPETS[activeIdeTab];
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(raw);
      }
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    }
  };

  // Форматирование цен с неразрывными тысячами (6 800)
  const formatRub = (value) => value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  // Активный сценарий конструктора точки старта
  const currentScenario =
    START_SCENARIOS.find((item) => item.id === activeScenarioId) || START_SCENARIOS[1];

  // Отфильтрованные проекты учеников
  const visibleProjects =
    projectCategory === 'all'
      ? STUDENT_PROJECTS
      : STUDENT_PROJECTS.filter((p) => p.category === projectCategory);

  // Валидация полей формы и обязательного чекбокса 152-ФЗ
  const validateLeadForm = () => {
    const nextErrors = {};

    if (!formState.parentName.trim() || formState.parentName.trim().length < 2) {
      nextErrors.parentName = 'Укажите имя родителя (минимум 2 символа)';
    }

    const cleanContact = formState.contact.trim();
    const isTelegramHandle = /^@[a-zA-Z0-9_]{3,32}$/.test(cleanContact) || /^[a-zA-Z][a-zA-Z0-9_]{3,32}$/.test(cleanContact);
    const digitsCount = cleanContact.replace(/\D/g, '').length;
    if (!cleanContact || (!isTelegramHandle && digitsCount < 10)) {
      nextErrors.contact = 'Введите корректный телефон (+7...) или @username в Telegram';
    }

    if (!consentChecked) {
      nextErrors.consent =
        'Для отправки заявки необходимо отметить согласие на обработку персональных данных и условия Публичной оферты (152-ФЗ РФ)';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  // Отправка заявки напрямую в CRM школы на Amvera
  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateLeadForm()) return;

    setIsSending(true);
    const payload = {
      brand: BRAND_NAME,
      parentName: formState.parentName.trim(),
      contact: formState.contact.trim(),
      childAge: formState.childAge,
      direction: formState.direction,
      preferredChannel: formState.contactMethod,
      selectedPlan: formState.selectedPlanBadge || 'Не выбран (определим на диагностике)',
      consent152FZ: true,
      timestamp: new Date().toISOString()
    };

    try {
      const res = await fetch(CRM_LEAD_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setIsSuccess(true);
    } catch {
      setSubmitError(
        'Не удалось отправить заявку на сервер CRM. Проверьте интернет или напишите нам напрямую в Telegram.'
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-indigo-600 selection:text-white"
      style={{
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
      }}
    >
      <style>{`
        .font-mono {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
        }
        .ide-dots {
          background-image: radial-gradient(rgba(148, 163, 184, 0.11) 1px, transparent 1px);
          background-size: 18px 18px;
        }
      `}</style>

      {/* =====================================================================
          1) STICKY HEADER (ШАПКА)
      ===================================================================== */}
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-3">
          {/* Логотип с BRAND_NAME + бейдж 9–17 лет */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-950 text-white flex items-center justify-center shadow-xs group-hover:bg-indigo-600 transition-colors">
              <Terminal className="w-4 h-4 text-emerald-400 group-hover:text-white transition-colors" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight text-slate-950">
                {BRAND_NAME}
              </span>
              <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                9–17 лет
              </span>
            </div>
          </button>

          {/* Десктопная навигация */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => navigateTo('track')}
              className="hover:text-slate-950 transition-colors cursor-pointer"
            >
              Трек обучения
            </button>
            <button
              type="button"
              onClick={() => navigateTo('exams')}
              className="inline-flex items-center gap-1.5 text-slate-900 hover:text-indigo-600 font-semibold transition-colors cursor-pointer"
            >
              <span>ОГЭ и ЕГЭ</span>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                8–11 кл
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('format')}
              className="hover:text-slate-950 transition-colors cursor-pointer"
            >
              Как проходят уроки
            </button>
            <button
              type="button"
              onClick={() => navigateTo('pricing')}
              className="hover:text-slate-950 transition-colors cursor-pointer"
            >
              Тарифы
            </button>
            <button
              type="button"
              onClick={() => navigateTo('teacher')}
              className="hover:text-slate-950 transition-colors cursor-pointer"
            >
              О преподавателе
            </button>
            <button
              type="button"
              onClick={() => navigateTo('faq')}
              className="hover:text-slate-950 transition-colors cursor-pointer"
            >
              FAQ
            </button>
          </nav>

          {/* CTA + кнопка мобильного меню */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigateTo('lead-form')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-indigo-600 text-white text-sm font-semibold transition-all shadow-xs cursor-pointer"
            >
              <span>Бесплатная диагностика</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Меню навигации"
              className="xl:hidden p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Раскрывающееся мобильное бургер-меню */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-5 space-y-1.5 shadow-xl">
            <button
              type="button"
              onClick={() => navigateTo('track')}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Трек обучения
            </button>
            <button
              type="button"
              onClick={() => navigateTo('exams')}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-indigo-700 bg-indigo-50/70 hover:bg-indigo-100/70 flex items-center justify-between"
            >
              <span>ОГЭ и ЕГЭ по информатике</span>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white border border-indigo-200">
                8–11 кл.
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('format')}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Как проходят уроки
            </button>
            <button
              type="button"
              onClick={() => navigateTo('pricing')}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Тарифы
            </button>
            <button
              type="button"
              onClick={() => navigateTo('teacher')}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              О преподавателе
            </button>
            <button
              type="button"
              onClick={() => navigateTo('faq')}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              FAQ
            </button>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigateTo('lead-form')}
                className="w-full py-3 px-4 rounded-xl bg-indigo-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Бесплатная диагностика</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          2) HERO-СЕКЦИЯ (ПЕРВЫЙ ЭКРАН + НАСТОЯЩЕЕ ИНТЕРАКТИВНОЕ ОКНО IDE)
      ===================================================================== */}
      <section className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24 border-b border-slate-200 bg-gradient-to-b from-white via-slate-50 to-slate-100/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-1/4 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-8 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Левая часть: тексты и CTA */}
            <div className="lg:col-span-6 space-y-5">
              {/* Бейдж над заголовком */}
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[11px] sm:text-xs font-medium text-slate-700">
                  Индивидуальный подбор программы • Для новичков и продолжающих • Курсы ОГЭ и КЕГЭ
                </span>
              </div>

              {/* Главный заголовок */}
              <h1 className="text-2xl sm:text-4xl lg:text-[38px] font-extrabold tracking-tight text-slate-950 leading-[1.16]">
                Онлайн-школа программирования для школьников 9–17 лет:{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-emerald-600">
                  от базы Python до реальных IT-проектов, олимпиад и высоких баллов на ОГЭ / ЕГЭ
                </span>
              </h1>

              {/* Подзаголовок */}
              <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed">
                Живые занятия в мини-группах по 3–5 человек по уровню или 1-на-1. Программа
                подбирается индивидуально: если ребенок уже знаком с базой или старше 10–11 лет —{' '}
                <strong className="text-slate-900 font-semibold underline decoration-indigo-500/70 decoration-2 underline-offset-3">
                  Scratch пропускаем
                </strong>{' '}
                и сразу переходим к настоящему коду и алгоритмам.
              </p>

              {/* Тезисы-буллеты под подзаголовком */}
              <div className="space-y-2.5 pt-1">
                <div className="flex items-start gap-3 bg-white/90 border border-slate-200 rounded-2xl p-3.5">
                  <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <FastForward className="w-4 h-4" />
                  </div>
                  <p className="text-sm text-slate-700 leading-snug">
                    <strong className="text-slate-950">Никакой уравниловки:</strong> стартуем с
                    реального уровня ученика без повтора знакомых тем.
                  </p>
                </div>

                <div className="flex items-start gap-3 bg-white/90 border border-slate-200 rounded-2xl p-3.5">
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <p className="text-sm text-slate-700 leading-snug">
                    <strong className="text-slate-950">Отдельные целевые курсы</strong> подготовки к
                    ОГЭ (8–9 кл.) и КЕГЭ (10–11 кл.) по информатике.
                  </p>
                </div>
              </div>

              {/* Главная кнопка CTA + микро-подпись */}
              <div className="pt-2 space-y-3">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigateTo('lead-form')}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm sm:text-base shadow-lg shadow-indigo-600/20 transition-all active:scale-[0.99] cursor-pointer"
                  >
                    <span>Записаться на бесплатный урок-диагностику</span>
                    <ArrowRight className="w-5 h-5 shrink-0" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('exams')}
                    className="inline-flex items-center justify-center gap-2 px-4 py-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <span>Курсы ОГЭ и ЕГЭ</span>
                  </button>
                </div>

                <p className="font-mono text-xs text-slate-500 leading-relaxed">
                  45 минут онлайн • Проверим уровень, пропустим лишнее и составим личный план •{' '}
                  <span className="text-emerald-700 font-semibold">Бесплатно</span>
                </p>
              </div>
            </div>

            {/* Правая часть: НАСТОЯЩЕЕ ИНТЕРАКТИВНОЕ ОКНО IDE (VS Code / PyCharm #0D1117) */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#0D1117] border border-slate-800 shadow-2xl overflow-hidden text-slate-200">
                {/* Верхняя панель вкладок IDE + кнопки Копировать и Запустить */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 bg-[#161B22] border-b border-slate-800">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <div className="hidden sm:flex items-center gap-1.5 mr-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>

                    {/* Вкладка 1: bot.py */}
                    <button
                      type="button"
                      onClick={() => setActiveIdeTab('bot.py')}
                      className={`font-mono text-[11px] sm:text-xs px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                        activeIdeTab === 'bot.py'
                          ? 'bg-[#0D1117] text-white border border-slate-700 shadow-2xs'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                      }`}
                    >
                      <Code2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span>bot.py</span>
                    </button>

                    {/* Вкладка 2: olymp.py */}
                    <button
                      type="button"
                      onClick={() => setActiveIdeTab('olymp.py')}
                      className={`font-mono text-[11px] sm:text-xs px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                        activeIdeTab === 'olymp.py'
                          ? 'bg-[#0D1117] text-white border border-slate-700 shadow-2xs'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                      }`}
                    >
                      <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>olymp.py</span>
                    </button>

                    {/* Вкладка 3: kege_27.py */}
                    <button
                      type="button"
                      onClick={() => setActiveIdeTab('kege_27.py')}
                      className={`font-mono text-[11px] sm:text-xs px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                        activeIdeTab === 'kege_27.py'
                          ? 'bg-[#0D1117] text-white border border-slate-700 shadow-2xs'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                      }`}
                    >
                      <GraduationCap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>kege_27.py</span>
                    </button>
                  </div>

                  {/* Действия IDE: Копировать + Запустить */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      title="Скопировать код"
                      className="font-mono text-[11px] px-2.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-300 border border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Скопировано</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-400" />
                          <span className="hidden sm:inline">Копировать</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleRunCode}
                      className="font-mono text-xs px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />
                      <span>{isRunningCode ? 'Запуск...' : 'Запустить'}</span>
                    </button>
                  </div>
                </div>

                {/* Подпись трека активного файла */}
                <div className="px-4 py-1.5 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
                  <span>
                    {activeIdeTab === 'bot.py' &&
                      'Промышленная разработка • aiogram 3 + aiosqlite (SQLite)'}
                    {activeIdeTab === 'olymp.py' &&
                      'Олимпиадный трек • Бинарный поиск по ответу за O(N log X)'}
                    {activeIdeTab === 'kege_27.py' &&
                      'КЕГЭ №27 Файл B • Префиксные суммы по модулю K=89 за O(N)'}
                  </span>
                  <span className="text-slate-500">Python 3.12 • UTF-8</span>
                </div>

                {/* Область кода с номерами строк и подсветкой синтаксиса */}
                <div className="p-3.5 sm:p-4 overflow-x-auto font-mono text-[11.5px] sm:text-[12.2px] leading-[1.55] ide-dots">
                  {activeIdeTab === 'bot.py' && (
                    <div className="min-w-[475px] space-y-0.5">
                      <div className="flex"><span className="w-7 text-slate-600 select-none">01</span><span><span className="text-purple-400">from</span> <span className="text-sky-300">aiogram</span> <span className="text-purple-400">import</span> Router, types</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">02</span><span><span className="text-purple-400">from</span> <span className="text-sky-300">aiogram.filters</span> <span className="text-purple-400">import</span> Command</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">03</span><span><span className="text-purple-400">import</span> <span className="text-sky-300">aiosqlite</span></span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">04</span><span>&nbsp;</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">05</span><span>router = <span className="text-amber-300">Router</span>()</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">06</span><span>&nbsp;</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">07</span><span className="text-amber-300">@router.message(Command(&quot;deadlines&quot;))</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">08</span><span><span className="text-purple-400">async def</span> <span className="text-sky-400">cmd_deadlines</span>(message: types.Message) -&gt; <span className="text-purple-400">None</span>:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">09</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">async with</span> aiosqlite.connect(<span className="text-emerald-300">&quot;school.db&quot;</span>) <span className="text-purple-400">as</span> db:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">10</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;cursor = <span className="text-purple-400">await</span> db.execute(</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">11</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-300">&quot;SELECT subject, due_date FROM tasks &quot;</span></span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">12</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-300">&quot;WHERE user_id = ? AND done = 0 ORDER BY due_date LIMIT 5&quot;</span>,</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">13</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(message.from_user.id,),</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">14</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">15</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;rows = <span className="text-purple-400">await</span> cursor.fetchall()</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">16</span><span>&nbsp;</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">17</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">if not</span> rows:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">18</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">await</span> message.answer(<span className="text-emerald-300">&quot;Активных дедлайнов нет — все задачи закрыты.&quot;</span>)</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">19</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">return</span></span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">20</span><span>&nbsp;</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">21</span><span>&nbsp;&nbsp;&nbsp;&nbsp;lines = [<span className="text-emerald-300">f&quot;• &#123;subj&#125; — до &#123;due&#125;&quot;</span> <span className="text-purple-400">for</span> subj, due <span className="text-purple-400">in</span> rows]</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">22</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">await</span> message.answer(<span className="text-emerald-300">&quot;Ближайшие сдачи:\n&quot;</span> + <span className="text-emerald-300">&quot;\n&quot;</span>.join(lines))</span></div>
                    </div>
                  )}

                  {activeIdeTab === 'olymp.py' && (
                    <div className="min-w-[475px] space-y-0.5">
                      <div className="flex"><span className="w-7 text-slate-600 select-none">01</span><span><span className="text-purple-400">import</span> <span className="text-sky-300">sys</span></span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">02</span><span>&nbsp;</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">03</span><span><span className="text-purple-400">def</span> <span className="text-sky-400">can_place</span>(coords: list[int], k: int, min_dist: int) -&gt; bool:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">04</span><span>&nbsp;&nbsp;&nbsp;&nbsp;placed, last = <span className="text-amber-300">1</span>, coords[<span className="text-amber-300">0</span>]</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">05</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">for</span> x <span className="text-purple-400">in</span> coords[<span className="text-amber-300">1</span>:]:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">06</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">if</span> x - last &gt;= min_dist:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">07</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;placed += <span className="text-amber-300">1</span></span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">08</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;last = x</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">09</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">if</span> placed &gt;= k:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">10</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">return True</span></span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">11</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">return False</span></span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">12</span><span>&nbsp;</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">13</span><span><span className="text-purple-400">def</span> <span className="text-sky-400">solve</span>() -&gt; <span className="text-purple-400">None</span>:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">14</span><span>&nbsp;&nbsp;&nbsp;&nbsp;data = <span className="text-amber-200">list</span>(<span className="text-amber-200">map</span>(int, sys.stdin.read().split()))</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">15</span><span>&nbsp;&nbsp;&nbsp;&nbsp;n, k, coords = data[<span className="text-amber-300">0</span>], data[<span className="text-amber-300">1</span>], <span className="text-amber-200">sorted</span>(data[<span className="text-amber-300">2</span>:])</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">16</span><span>&nbsp;&nbsp;&nbsp;&nbsp;lo, hi = <span className="text-amber-300">0</span>, coords[-<span className="text-amber-300">1</span>] - coords[<span className="text-amber-300">0</span>] + <span className="text-amber-300">1</span></span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">17</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">while</span> hi - lo &gt; <span className="text-amber-300">1</span>:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">18</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;mid = (lo + hi) // <span className="text-amber-300">2</span></span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">19</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">if</span> can_place(coords, k, mid):</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">20</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;lo = mid</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">21</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">else</span>:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">22</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;hi = mid</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">23</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-amber-200">print</span>(lo)</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">24</span><span>&nbsp;</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">25</span><span><span className="text-purple-400">if</span> __name__ == <span className="text-emerald-300">&quot;__main__&quot;</span>:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">26</span><span>&nbsp;&nbsp;&nbsp;&nbsp;solve()</span></div>
                    </div>
                  )}

                  {activeIdeTab === 'kege_27.py' && (
                    <div className="min-w-[475px] space-y-0.5">
                      <div className="flex"><span className="w-7 text-slate-600 select-none">01</span><span>K = <span className="text-amber-300">89</span></span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">02</span><span>&nbsp;</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">03</span><span><span className="text-purple-400">def</span> <span className="text-sky-400">solve_file</span>(path: str) -&gt; int:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">04</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">with</span> <span className="text-amber-200">open</span>(path) <span className="text-purple-400">as</span> f:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">05</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;n = <span className="text-amber-200">int</span>(f.readline())</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">06</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;min_pref: list[int | <span className="text-purple-400">None</span>] = [<span className="text-purple-400">None</span>] * K</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">07</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;min_pref[<span className="text-amber-300">0</span>] = <span className="text-amber-300">0</span></span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">08</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;pref, best_sum = <span className="text-amber-300">0</span>, <span className="text-amber-300">0</span></span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">09</span><span>&nbsp;</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">10</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">for</span> _ <span className="text-purple-400">in</span> <span className="text-amber-200">range</span>(n):</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">11</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;pref += <span className="text-amber-200">int</span>(f.readline())</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">12</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;rem = pref % K</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">13</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">if</span> min_pref[rem] <span className="text-purple-400">is not None</span>:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">14</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;best_sum = <span className="text-amber-200">max</span>(best_sum, pref - min_pref[rem])</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">15</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">else</span>:</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">16</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;min_pref[rem] = pref</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">17</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">return</span> best_sum</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">18</span><span>&nbsp;</span></div>
                      <div className="flex"><span className="w-7 text-slate-600 select-none">19</span><span><span className="text-amber-200">print</span>(solve_file(<span className="text-emerald-300">&quot;27_A.txt&quot;</span>), solve_file(<span className="text-emerald-300">&quot;27_B.txt&quot;</span>))</span></div>
                    </div>
                  )}
                </div>

                {/* Нижняя панель терминала с реалистичным stdout и метриками времени/памяти */}
                {terminalVisible && (
                  <div className="bg-[#090D13] border-t border-slate-800 px-4 py-3 font-mono text-xs">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1.5">
                      <span>TERMINAL • python3 {activeIdeTab} (run #{runCounter})</span>
                      <div className="flex items-center gap-3">
                        <span className="text-emerald-400 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          {isRunningCode ? 'running...' : 'exit code 0'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setTerminalVisible(false)}
                          className="text-slate-500 hover:text-slate-300 cursor-pointer"
                          title="Скрыть терминал"
                        >
                          ×
                        </button>
                      </div>
                    </div>

                    {isRunningCode ? (
                      <div className="text-slate-400 py-2 text-[11px]">
                        Выполнение интерпретатором Python 3.12...
                      </div>
                    ) : activeIdeTab === 'bot.py' ? (
                      <div className="space-y-1 text-[11px] leading-relaxed">
                        <div className="text-slate-400">
                          INFO:aiogram.dispatcher:Start polling
                        </div>
                        <div className="text-sky-400">
                          Update: /deadlines from user_id=481920 | SQL query: 1.8 ms
                        </div>
                        <div className="text-emerald-400">
                          Ближайшие сдачи: • Информатика (КЕГЭ №27) — до 18.12 | • Алгоритмы на графах — до 20.12
                        </div>
                      </div>
                    ) : activeIdeTab === 'olymp.py' ? (
                      <div className="space-y-1 text-[11px] leading-relaxed">
                        <div className="text-slate-400">
                          Judge Runner • Binary search on answer O(N log X)
                        </div>
                        <div className="text-emerald-400 font-medium">
                          Test #14 (N = 100_000, K = 24_500): Answer = 38419 | Time: 46 ms | Memory: 11.2 MB | Verdict: OK (100/100)
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-1 text-[11px] leading-relaxed">
                        <div className="text-sky-400">
                          stdout: 184408 49182735491
                        </div>
                        <div className="text-emerald-400 font-medium">
                          27_A.txt (N = 950): 184408 | 27_B.txt (N = 2_500_000): 49182735491 | O(N) single pass • 0.64 sec • 2/2 первичных балла
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3) ИНТЕРАКТИВНАЯ КАРТА ТРЕКА И КОНСТРУКТОР ТОЧКИ СТАРТА (#track)
      ===================================================================== */}
      <section id="track" className="py-16 sm:py-24 bg-white border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-2">
              // Индивидуальная траектория в {BRAND_NAME} • 9–17 лет
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-950">
              Конструктор точки старта и карта трека на 2+ года
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Программа подбирается строго под возраст и текущий опыт ребенка. Выберите сценарий
              ниже, чтобы увидеть, с какого модуля начнется обучение:
            </p>
          </div>

          {/* ИНТЕРАКТИВНЫЙ «КОНСТРУКТОР ТОЧКИ СТАРТА» (4 СЦЕНАРИЯ) */}
          <div className="rounded-3xl bg-slate-950 text-white border border-slate-800 p-5 sm:p-7 mb-12 shadow-xl">
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 mb-4">
              <Sliders className="w-4 h-4" />
              <span>КОНСТРУКТОР ТОЧКИ СТАРТА — ВЫБЕРИТЕ СИТУАЦИЮ УЧЕНИКА:</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
              {START_SCENARIOS.map((item) => {
                const isSelected = item.id === activeScenarioId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveScenarioId(item.id)}
                    className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-600/20'
                        : 'bg-[#0D1117] border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div
                      className={`font-mono text-[11px] font-semibold mb-1.5 ${
                        isSelected ? 'text-indigo-100' : 'text-indigo-400'
                      }`}
                    >
                      {item.badge}
                    </div>
                    <div className="font-bold text-sm leading-snug">{item.title}</div>
                  </button>
                );
              })}
            </div>

            {/* Вывод маршрута по выбранному сценарию */}
            <div className="rounded-2xl bg-[#0D1117] border border-slate-800 p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`font-mono text-[11px] font-bold px-2.5 py-1 rounded-md border ${
                      currentScenario.skipHighlight
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                        : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                    }`}
                  >
                    {currentScenario.skipTag}
                  </span>
                  <span className="font-bold text-sm sm:text-base text-white">
                    {currentScenario.route}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-3xl">
                  {currentScenario.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  navigateTo('lead-form', {
                    direction: currentScenario.formDirection,
                    age: currentScenario.suggestedAge
                  })
                }
                className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <span>Подобрать план на диагностике</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ДОРОЖНАЯ КАРТА (ROADMAP) С ПЕРЕКЛЮЧЕНИЕМ ЭТАПОВ */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
              Дорожная карта обучения (Roadmap)
            </h3>

            <div className="inline-flex flex-wrap p-1.5 rounded-xl bg-slate-100 border border-slate-200 self-start">
              {[
                { id: 'all', label: 'Все этапы' },
                { id: 'year1', label: 'Год 1: Фундамент и Python' },
                { id: 'year2', label: 'Год 2+: Развилка' },
                { id: 'exams', label: 'Отдельные треки ОГЭ / КЕГЭ' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRoadmapStage(tab.id)}
                  className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    roadmapStage === tab.id
                      ? 'bg-white text-slate-950 shadow-2xs border border-slate-200/80'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {/* ГОД 1. Фундамент, логика и Python */}
            {(roadmapStage === 'all' || roadmapStage === 'year1') && (
              <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="font-mono px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold">
                      ГОД 1
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold text-slate-950">
                      Фундамент, логика и Python
                    </h4>
                  </div>
                  <span className="font-mono text-xs text-slate-600 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                    Знакомые темы пропускаем по результатам диагностики
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Карточка Scratch (4 колонки — компактная, с четкой пометкой пропуска) */}
                  <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-4">
                        <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-md bg-amber-50 text-amber-900 border border-amber-300 leading-snug">
                          Опционально для 9–10 лет • Пропускаем, если ребенок старше или уже знаком с базой
                        </span>
                        <Layers className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      </div>
                      <h5 className="text-lg font-bold text-slate-950 mb-2">
                        Вводный модуль Scratch
                      </h5>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Понимание циклов, условий, координат и событий через создание собственных
                        мини-игр без страха перед синтаксисом — только для младших новичков 9–10
                        лет перед переходом к Python.
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-100 font-mono text-[11px] text-emerald-700 font-semibold">
                      → С 11+ лет или с опытом сразу переходим к карточке справа
                    </div>
                  </div>

                  {/* Основная большая карточка База и практика Python (7 колонок) */}
                  <div className="lg:col-span-7 bg-white rounded-2xl border-2 border-indigo-200 p-6 sm:p-7 flex flex-col justify-between shadow-xs">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                          Основной старт для 11–17 лет и ступень после Scratch
                        </span>
                        <Terminal className="w-5 h-5 text-indigo-600 shrink-0" />
                      </div>
                      <h5 className="text-xl font-bold text-slate-950 mb-2.5">
                        База и практика Python
                      </h5>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        Взрослый текстовый код в профессиональной IDE: типы данных, условия, циклы,
                        коллекции (списки, словари, множества, кортежи), функции, работа с файлами,
                        отладка ошибок и первые самостоятельные консольные и графические проекты.
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5 font-mono text-[11px] text-slate-700">
                      <span className="px-2.5 py-1 rounded-md bg-slate-100">Python 3.12</span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-100">Коллекции и функции</span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-100">Файлы и отладка</span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-100">Консольные и GUI-проекты</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ГОД 2+ (или сразу для продолжающих). Развилка по сильным сторонам */}
            {(roadmapStage === 'all' || roadmapStage === 'year2') && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono px-3 py-1 rounded-lg bg-slate-950 text-emerald-400 text-xs font-bold">
                    ГОД 2+ (ИЛИ СРАЗУ ДЛЯ ПРОДОЛЖАЮЩИХ)
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-slate-950">
                    Развилка по сильным сторонам ученика
                  </h4>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Направление 1: Олимпиадное программирование */}
                  <div className="rounded-3xl bg-[#0D1117] text-white border border-slate-800 p-6 sm:p-8 flex flex-col justify-between shadow-lg">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="font-mono text-xs px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">
                          Направление 01 • Алгоритмы и БВИ
                        </span>
                        <Trophy className="w-5 h-5 text-amber-400 shrink-0" />
                      </div>
                      <h5 className="text-xl sm:text-2xl font-bold text-white mb-3">
                        Олимпиадное программирование
                      </h5>
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                        Оценка асимптотики O(), бинарный поиск, метод двух указателей, динамическое
                        программирование, теория графов и структуры данных. Работа с системами
                        автопроверки (Codeforces / Яндекс.Контест) и подготовка к перечневым
                        олимпиадам — реальный шанс поступить в топ-вузы{' '}
                        <span className="text-amber-300 font-semibold">
                          БВИ (без вступительных испытаний)
                        </span>
                        .
                      </p>
                    </div>
                    <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-1.5 font-mono text-[11px] text-slate-300">
                      <span className="px-2.5 py-1 rounded bg-slate-800/90">O(N log N)</span>
                      <span className="px-2.5 py-1 rounded bg-slate-800/90">Бинпоиск и ДП</span>
                      <span className="px-2.5 py-1 rounded bg-slate-800/90">Графы</span>
                      <span className="px-2.5 py-1 rounded bg-slate-800/90">Codeforces / Яндекс.Контест</span>
                    </div>
                  </div>

                  {/* Направление 2: Промышленная разработка */}
                  <div className="rounded-3xl bg-[#0D1117] text-white border border-slate-800 p-6 sm:p-8 flex flex-col justify-between shadow-lg">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="font-mono text-xs px-3 py-1 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
                          Направление 02 • Продукты и GitHub
                        </span>
                        <FolderGit2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      </div>
                      <h5 className="text-xl sm:text-2xl font-bold text-white mb-3">
                        Промышленная разработка
                      </h5>
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                        Создание реальных IT-продуктов: асинхронные Telegram-боты, клиент-серверные
                        веб-приложения, интеграция с внешними REST API, проектирование реляционных
                        баз данных и SQL, работа с системой контроля версий Git и сборка личного
                        портфолио проектов на GitHub.
                      </p>
                    </div>
                    <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-1.5 font-mono text-[11px] text-slate-300">
                      <span className="px-2.5 py-1 rounded bg-slate-800/90">aiogram 3</span>
                      <span className="px-2.5 py-1 rounded bg-slate-800/90">FastAPI / REST</span>
                      <span className="px-2.5 py-1 rounded bg-slate-800/90">SQL и БД</span>
                      <span className="px-2.5 py-1 rounded bg-slate-800/90">Git &amp; GitHub Portfolio</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ОТДЕЛЬНЫЕ ТРЕКИ (8–11 класс). Экзамены ОГЭ и КЕГЭ */}
            {(roadmapStage === 'all' || roadmapStage === 'exams') && (
              <div className="rounded-3xl bg-gradient-to-r from-indigo-50 via-white to-emerald-50/70 border-2 border-indigo-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-3xl">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-indigo-700 bg-indigo-100/80 px-3 py-1 rounded-full">
                    <GraduationCap className="w-4 h-4" />
                    <span>ОТДЕЛЬНЫЕ ТРЕКИ (8–11 КЛАСС) • БЕЗ ЛИШНИХ ОБЩИХ МОДУЛЕЙ</span>
                  </div>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                    Целевые курсы подготовки к ОГЭ и КЕГЭ по информатике
                  </h4>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Самостоятельные экзаменационные потоки: стартуем с диагностического пробника по
                    кодификатору ФИПИ и системно готовим на оценку «5» (ОГЭ) или 85–95+ баллов (ЕГЭ).
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigateTo('exams')}
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-950 hover:bg-indigo-600 text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <span>Перейти к программе ОГЭ и ЕГЭ</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4) ОТДЕЛЬНЫЙ КРУПНЫЙ РАЗДЕЛ: КУРСЫ ОГЭ И ЕГЭ ПО ИНФОРМАТИКЕ (#exams)
      ===================================================================== */}
      <section
        id="exams"
        className="py-16 sm:py-24 bg-slate-950 text-white border-b border-slate-900 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
              <Target className="w-4 h-4" />
              <span>// Самостоятельные экзаменационные курсы {BRAND_NAME}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              Курсы подготовки к ОГЭ и ЕГЭ по информатике
            </h2>
            <p className="text-slate-300 mt-3 text-base sm:text-lg leading-relaxed">
              Можно записаться как на самостоятельный курс — не обязательно проходить базовые модули
              школы с первого года. Строим личный маршрут от текущего пробника до целевого балла.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {/* Карточка 1: ОГЭ по информатике (8–9 класс) */}
            <div className="rounded-3xl bg-[#0D1117] border border-slate-800 p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Цель: уверенная «5» (19–21 балл)
                  </span>
                  <span className="font-mono text-xs text-slate-400">8–9 класс</span>
                </div>

                <h3 className="text-2xl font-extrabold text-white mb-4">
                  ОГЭ по информатике (8–9 класс)
                </h3>

                <ul className="space-y-4 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">
                        Разбор всех заданий актуальной демоверсии ФИПИ:
                      </strong>{' '}
                      математическая логика, графы, системы счисления, алгоритмы, практическая
                      работа с файлами и формулами в электронных таблицах.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">
                        Пишем задание 15.2 на настоящем Python вместо школьного Кумира
                      </strong>{' '}
                      — навык остается с учеником для профильного 10 класса, КЕГЭ и реальных задач.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">
                        Ежемесячные пробники с проверкой второй части
                      </strong>{' '}
                      по критериям экспертов и детальным разбором типичных ловушек на
                      невнимательность.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="font-mono text-xs text-slate-400">
                  Мини-группа по уровню или 1-на-1
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigateTo('lead-form', {
                      direction: 'Отдельный курс ОГЭ по информатике (8–9 кл.)',
                      age: 15
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-colors cursor-pointer"
                >
                  <span>Записаться на диагностику по ОГЭ</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Карточка 2: ЕГЭ (КЕГЭ) по информатике (10–11 класс) */}
            <div className="rounded-3xl bg-gradient-to-b from-[#131B2E] to-[#0D1117] border-2 border-indigo-500/60 p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/25 text-indigo-200 border border-indigo-400/40">
                    Цель: 85–95+ баллов для бюджета в IT-вуз
                  </span>
                  <span className="font-mono text-xs text-indigo-300">10–11 класс</span>
                </div>

                <h3 className="text-2xl font-extrabold text-white mb-4">
                  ЕГЭ (КЕГЭ) по информатике (10–11 класс)
                </h3>

                <ul className="space-y-4 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">
                        Программное и аналитическое решение первой части на Python:
                      </strong>{' '}
                      <code className="font-mono text-xs bg-slate-800 px-1.5 py-0.5 rounded text-indigo-200">
                        itertools
                      </code>
                      , рекурсия с{' '}
                      <code className="font-mono text-xs bg-slate-800 px-1.5 py-0.5 rounded text-indigo-200">
                        @lru_cache
                      </code>
                      , обработка строк, маски IP-сетей (`ipaddress`), теория игр №19–21 — с
                      пониманием сути, а не заучиванием шаблонов, которые ломаются на реальном
                      экзамене.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">
                        Глубокая проработка сложных задач №24, 25, 26 и 27:
                      </strong>{' '}
                      эффективные алгоритмы за O(N) и O(N log N) для обработки больших файлов B на
                      2+ миллиона строк.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">
                        Полноценные компьютерные симуляции КЕГЭ (3 ч 55 мин)
                      </strong>{' '}
                      + личная матрица прогресса ученика по всем 27 номерам экзамена.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="font-mono text-xs text-slate-300">
                  Стартовый срез уровня по ФИПИ — бесплатно
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigateTo('lead-form', {
                      direction: 'Отдельный курс ЕГЭ / КЕГЭ по информатике (10–11 кл.)',
                      age: 16
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  <span>Записаться на диагностику по ЕГЭ</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5) КАК УСТРОЕНЫ ЗАНЯТИЯ (#format — BENTO-СЕТКА ИЗ 5 КАРТОЧЕК)
      ===================================================================== */}
      <section id="format" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-2">
              // Методика и организация уроков
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-950">
              Как проходят занятия в {BRAND_NAME}
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Пять принципов, благодаря которым подростки вовлечены в код, а родители видят
              измеримый прогресс каждый месяц.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {/* Карточка 1: Формат 100 минут с перерывом */}
            <div className="md:col-span-3 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between shadow-2xs">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-950 mb-2">
                  Формат 100 минут с перерывом
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  45 минут разбор новой темы и лайв-кодинг вместе с преподавателем + 10 минут
                  обязательный перерыв для отдыха глаз + 45 минут самостоятельная практика над своим
                  кодом и задачами.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-10 gap-1.5 font-mono text-[11px]">
                <div className="col-span-4 rounded-xl bg-indigo-600 text-white px-2.5 py-2 text-center">
                  <div className="font-bold">45 мин</div>
                  <div className="text-[10px] text-indigo-100 truncate">Теория + Live</div>
                </div>
                <div className="col-span-2 rounded-xl bg-emerald-100 text-emerald-900 border border-emerald-200 px-1.5 py-2 text-center">
                  <div className="font-bold">10 м</div>
                  <div className="text-[10px] truncate">Отдых</div>
                </div>
                <div className="col-span-4 rounded-xl bg-slate-950 text-white px-2.5 py-2 text-center">
                  <div className="font-bold">45 мин</div>
                  <div className="text-[10px] text-slate-300 truncate">Практика кода</div>
                </div>
              </div>
            </div>

            {/* Карточка 2: Мини-группы 3–5 человек по уровню */}
            <div className="md:col-span-3 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between shadow-2xs">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-950 mb-2">
                  Мини-группы 3–5 человек по уровню
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Формируем группы не просто по возрасту в паспорте, а по реальному уровню и темпу
                  мышления. Преподаватель видит экран и код каждого ученика в реальном времени — в
                  отличие от потоковых школ на 12–15 детей.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3">
                  <div className="font-bold text-emerald-950">{BRAND_NAME}: 3–5 чел.</div>
                  <div className="text-[11px] text-emerald-800 mt-1">
                    Ревью кода каждого на уроке
                  </div>
                </div>
                <div className="rounded-xl bg-slate-100 border border-slate-200 p-3">
                  <div className="font-bold text-slate-600">Поток: 12–15 чел.</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Общая лекция по презентации
                  </div>
                </div>
              </div>
            </div>

            {/* Карточка 3: Индивидуальная программа без воды */}
            <div className="md:col-span-2 bg-[#0D1117] text-white rounded-3xl border border-slate-800 p-6 flex flex-col justify-between shadow-sm">
              <div>
                <div className="w-10 h-10 rounded-xl bg-slate-800 text-emerald-400 flex items-center justify-center mb-4">
                  <FastForward className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  Индивидуальная программа без воды
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Знаете Scratch или базу циклов — пропускаем и идем дальше. Никто не ждет отстающих
                  и не топчется на месте полгода ради растягивания курса.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 font-mono text-[11px] text-emerald-400">
                ✓ Старт строго с актуального уровня
              </div>
            </div>

            {/* Карточка 4: Отчеты родителям каждый месяц */}
            <div className="md:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between shadow-2xs">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-950 mb-2">
                  Отчеты родителям каждый месяц
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Понятная обратная связь в мессенджер: какие темы освоили, какой проект собрали в
                  GitHub или на сколько баллов вырос пробник ОГЭ / ЕГЭ.
                </p>
              </div>

              <div className="mt-5 rounded-xl bg-slate-900 text-slate-200 p-3 text-[11px] border border-slate-800">
                <span className="font-mono text-[10px] text-emerald-400 block mb-1">
                  Ежемесячный отчет • {BRAND_NAME}
                </span>
                «Артем освоил SQL + aiogram, задеплоил бота; пробник КЕГЭ: 72 → 84 балла».
              </div>
            </div>

            {/* Карточка 5: Записи уроков и помощь с пропусками */}
            <div className="md:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between shadow-2xs">
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                  <Video className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-950 mb-2">
                  Записи уроков и помощь с пропусками
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Если ребенок заболел, он получает запись занятия и индивидуальный мини-разбор темы
                  с ментором до следующего урока, чтобы не отстать от группы.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between font-mono text-[11px] text-slate-600">
                <span>HD-запись + код урока</span>
                <span className="text-indigo-600 font-semibold">+ мини-разбор</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6) ПРИМЕРЫ ПРОЕКТОВ И РЕЗУЛЬТАТОВ УЧЕНИКОВ (#projects)
      ===================================================================== */}
      <section id="projects" className="py-16 sm:py-24 bg-white border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-2">
                // Реальная практика вместо сухих слайдов
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-950">
                Примеры проектов и результатов учеников
              </h2>
              <p className="text-slate-600 mt-3 text-base">
                Каждый модуль завершается рабочим кодом, решенным контестом или ростом балла в
                экзаменационном бланке.
              </p>
            </div>

            {/* Интерактивный фильтр направлений */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'Все' },
                { id: 'dev', label: 'Промышленная разработка' },
                { id: 'olymp', label: 'Олимпиады' },
                { id: 'exams', label: 'ОГЭ / ЕГЭ' },
                { id: 'games', label: '2D-игры' }
              ].map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setProjectCategory(filter.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                    projectCategory === filter.id
                      ? 'bg-slate-950 text-white border-slate-950 shadow-2xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-3xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-all shadow-2xs"
              >
                {/* Консольный блок-превью проекта */}
                <div className="bg-[#0D1117] px-5 py-4 border-b border-slate-800 font-mono text-xs">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 mb-2.5">
                    <span className="text-slate-200 font-semibold">{project.categoryLabel}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {project.age}
                    </span>
                  </div>
                  <div className="space-y-1 text-[11px] leading-relaxed">
                    {project.terminalPreview.map((row, i) => (
                      <div
                        key={i}
                        className={
                          row.type === 'cmd'
                            ? 'text-sky-300'
                            : row.type === 'ok'
                            ? 'text-emerald-400 font-medium'
                            : 'text-slate-400'
                        }
                      >
                        {row.text}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Описание и стек */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-950 mb-2">{project.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{project.learned}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {project.stack.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7) БЛОК ПРО ОСНОВАТЕЛЯ И ВЕДУЩЕГО ПРЕПОДАВАТЕЛЯ (#teacher)
      ===================================================================== */}
      <section id="teacher" className="py-16 sm:py-24 bg-slate-950 text-white border-b border-slate-900 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Карточка с портретным фото основателя и ведущего преподавателя */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#0D1117] border border-slate-800 p-5 sm:p-7 ide-dots shadow-xl">
                <div className="flex items-center justify-between font-mono text-[11px] text-slate-400 mb-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Braces className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span>LEAD MENTOR &amp; FOUNDER</span>
                  </span>
                  <span className="text-emerald-400">{BRAND_NAME}</span>
                </div>

                <div className="max-w-[300px] sm:max-w-[320px] mx-auto rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-lg">
                  <img
                    src={FOUNDER_PHOTO_SRC}
                    alt={`Анастасия Грызунова — основатель и ведущий преподаватель ${BRAND_NAME}`}
                    width={640}
                    height={926}
                    loading="lazy"
                    className="w-full h-auto block object-cover"
                  />
                </div>

                <div className="text-center mt-4">
                  <div className="font-bold text-base sm:text-lg text-white">
                    Анастасия Грызунова
                  </div>
                  <div className="font-mono text-xs text-emerald-400 mt-0.5">
                    Основатель и ведущий преподаватель {BRAND_NAME}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between font-mono text-xs text-slate-400">
                  <span>Лично проводит диагностику</span>
                  <span className="text-indigo-400">Python • Алгоритмы • ФИПИ</span>
                </div>
              </div>
            </div>

            {/* Цитата и 3 карточки фактов */}
            <div className="lg:col-span-7 space-y-6">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                // О преподавателе
              </div>

              <blockquote className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white leading-snug">
                «Говорим с учениками на одном языке без школьного занудства, но требуем реального
                понимания каждой строчки кода. Если ученик уже знает базу — не тратим его время на
                Scratch и элементарные циклы, а сразу даем задачи, от которых растут мозги».
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="rounded-2xl bg-[#0D1117] border border-slate-800 p-5">
                  <div className="font-mono text-2xl font-extrabold text-emerald-400 mb-1.5">
                    4+ года
                  </div>
                  <div className="text-sm font-semibold text-white leading-snug">
                    опыта индивидуального преподавания и менторства
                  </div>
                </div>

                <div className="rounded-2xl bg-[#0D1117] border border-slate-800 p-5">
                  <div className="font-mono text-2xl font-extrabold text-indigo-400 mb-1.5">
                    2 года
                  </div>
                  <div className="text-sm font-semibold text-white leading-snug">
                    ведения групп в профильных офлайн-школах программирования
                  </div>
                </div>

                <div className="rounded-2xl bg-[#0D1117] border border-slate-800 p-5">
                  <div className="font-mono text-2xl font-extrabold text-amber-400 mb-1.5">
                    ОГЭ / ЕГЭ
                  </div>
                  <div className="text-sm font-semibold text-white leading-snug">
                    целевая подготовка к ОГЭ, КЕГЭ и перечневым олимпиадам школьников
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8) ТАРИФЫ И ФОРМАТЫ (#pricing)
      ===================================================================== */}
      <section id="pricing" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-2">
                // Прозрачная оплата без банковских кредитов
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-950">
                Тарифы и форматы обучения
              </h2>
              <p className="text-slate-600 mt-3 text-base">
                Тарифы действуют как для основных треков программирования и олимпиад, так и для
                отдельных курсов подготовки к ОГЭ и ЕГЭ по информатике.
              </p>
            </div>

            {/* Переключатель Помесячно / Модуль 3 месяца — скидка 10% */}
            <div className="inline-flex p-1.5 rounded-2xl bg-white border border-slate-200 shadow-2xs self-start">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-slate-950 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                Помесячно
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('module3')}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                  billingCycle === 'module3'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                <span>Модуль 3 месяца — скидка 10%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_PLANS.map((plan) => {
              const discountedMonth = Math.round(plan.basePrice * 0.9);
              const activeMonthPrice =
                billingCycle === 'module3' ? discountedMonth : plan.basePrice;
              const moduleTotal = discountedMonth * 3;
              const moduleSavings = (plan.basePrice - discountedMonth) * 3;

              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                    plan.popular
                      ? 'bg-slate-950 text-white border-2 border-indigo-500 shadow-xl'
                      : 'bg-white text-slate-900 border border-slate-200 shadow-2xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`font-mono text-xs font-bold px-3 py-1 rounded-full ${
                          plan.popular
                            ? 'bg-indigo-500 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {plan.badge}
                      </span>
                      {plan.popular && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-400">
                          <Sparkles className="w-3.5 h-3.5" />
                          Максимум результата
                        </span>
                      )}
                    </div>

                    <h3
                      className={`text-xl sm:text-2xl font-extrabold ${
                        plan.popular ? 'text-white' : 'text-slate-950'
                      }`}
                    >
                      {plan.name}
                    </h3>

                    <p
                      className={`text-sm mt-2 leading-relaxed ${
                        plan.popular ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {plan.description}
                    </p>

                    <div
                      className={`my-6 pb-6 border-b ${
                        plan.popular ? 'border-slate-800' : 'border-slate-100'
                      }`}
                    >
                      {billingCycle === 'module3' && (
                        <div className="font-mono text-xs line-through text-slate-400 mb-1">
                          {formatRub(plan.basePrice)} ₽/мес
                        </div>
                      )}

                      <div className="flex items-baseline gap-1.5">
                        <span className="font-mono text-3xl sm:text-4xl font-extrabold tracking-tight">
                          {formatRub(activeMonthPrice)} ₽
                        </span>
                        <span
                          className={`text-sm ${
                            plan.popular ? 'text-slate-400' : 'text-slate-500'
                          }`}
                        >
                          /мес
                        </span>
                      </div>

                      {billingCycle === 'module3' ? (
                        <div
                          className={`font-mono text-xs mt-2 ${
                            plan.popular ? 'text-emerald-400' : 'text-emerald-700 font-medium'
                          }`}
                        >
                          Сумма за модуль: {formatRub(moduleTotal)} ₽ • Выгода{' '}
                          {formatRub(moduleSavings)} ₽
                        </div>
                      ) : (
                        <div
                          className={`font-mono text-xs mt-2 ${
                            plan.popular ? 'text-slate-400' : 'text-slate-500'
                          }`}
                        >
                          Оплата за 4 недели • Официальный чек ФНС
                        </div>
                      )}
                    </div>

                    <ul className="space-y-3 text-sm">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              plan.popular ? 'text-indigo-400' : 'text-indigo-600'
                            }`}
                          />
                          <span className={plan.popular ? 'text-slate-200' : 'text-slate-700'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => navigateTo('lead-form', { planName: plan.name })}
                      className={`w-full py-3.5 px-5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        plan.popular
                          ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25'
                          : 'bg-slate-950 hover:bg-indigo-600 text-white'
                      }`}
                    >
                      <span>Выбрать и записаться на диагностику</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9) КАК ПРОХОДИТ БЕСПЛАТНЫЙ УРОК-ДИАГНОСТИКА (#diagnostics — 45 МИНУТ)
      ===================================================================== */}
      <section
        id="diagnostics"
        className="py-16 sm:py-24 bg-white border-b border-slate-200 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-2">
              // 3 шага по таймингу • Всего 45 минут онлайн
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-950">
              Как проходит бесплатный урок-диагностика
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Никаких навязчивых менеджеров по продажам — встречу ведет преподаватель, чтобы точно
              определить уровень и составить честный план обучения.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Шаг 1 */}
            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-7">
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-lg bg-slate-950 text-white">
                  ШАГ 1
                </span>
                <span className="font-mono text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200">
                  10 минут
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-2">
                Знакомство без стресса
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Узнаем интересы школьника, прошлый опыт в коде и математике (кружки, Scratch,
                самостоятельный Python) или целевой балл на предстоящем ОГЭ / ЕГЭ.
              </p>
            </div>

            {/* Шаг 2 */}
            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-7">
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-lg bg-indigo-600 text-white">
                  ШАГ 2
                </span>
                <span className="font-mono text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200">
                  25 минут
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-2">
                Практика в реальном времени
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Решаем логические задачи или пишем рабочий код на Python (либо мини-срез по ФИПИ для
                ОГЭ/ЕГЭ), чтобы точно определить стартовый уровень и не повторять уже изученное.
              </p>
            </div>

            {/* Шаг 3 */}
            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-7">
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-lg bg-emerald-600 text-white">
                  ШАГ 3
                </span>
                <span className="font-mono text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                  10 минут
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-2">
                Встреча с родителем
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Даем честную оценку знаний, показываем персональный план (с пропуском Scratch и
                базы, если ребенок готов идти дальше) и рекомендуем оптимальную группу или формат.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10) FAQ (#faq — РАСКРЫВАЮЩИЙСЯ АККОРДЕОН НА 6 ВОПРОСОВ)
      ===================================================================== */}
      <section id="faq" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200 scroll-mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-2">
              // Ответы на частые вопросы
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-950">
              FAQ для родителей и учеников
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const expanded = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(expanded ? -1 : idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="font-semibold text-sm sm:text-base text-slate-950">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        expanded ? 'rotate-180 text-indigo-600' : ''
                      }`}
                    />
                  </button>
                  {expanded && (
                    <div className="px-5 sm:px-6 pb-5 pt-3.5 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          11) ФОРМА ЗАПИСИ НА БЕСПЛАТНУЮ ДИАГНОСТИКУ + 152-ФЗ РФ (#lead-form)
      ===================================================================== */}
      <section id="lead-form" className="py-16 sm:py-24 bg-white scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-950 text-white border border-slate-800 overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Левая информационная колонка */}
              <div className="lg:col-span-5 p-6 sm:p-10 bg-gradient-to-br from-slate-950 via-[#0D1117] to-indigo-950/75 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
                    Школьники 9–17 лет • 45 минут • Бесплатно
                  </span>

                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-5">
                    Запишитесь на бесплатный урок-диагностику в {BRAND_NAME}
                  </h2>

                  <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                    Проверим реальный уровень в коде или по кодификатору ФИПИ, пропустим уже
                    знакомые модули (и Scratch для ребят с опытом или 11+ лет) и составим личный
                    маршрут обучения.
                  </p>

                  <div className="mt-8 space-y-3.5 text-sm text-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                        <UserCheck className="w-4 h-4 text-emerald-400" />
                      </div>
                      <span>Точный подбор группы по уровню или 1-на-1</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                        <Cpu className="w-4 h-4 text-indigo-400" />
                      </div>
                      <span>Практика на Python или срез по ОГЭ / КЕГЭ</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-4 h-4 text-sky-400" />
                      </div>
                      <span>Никаких обязательств оплачивать курс сразу</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-800 font-mono text-xs text-slate-400">
                  Ответ в мессенджере в течение 30 минут (10:00–21:00 МСК)
                </div>
              </div>

              {/* Правая колонка: форма заявки */}
              <div className="lg:col-span-7 p-6 sm:p-10 bg-white text-slate-900">
                {isSuccess ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-10 px-3">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-950">
                      Заявка принята!
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base mt-2.5 max-w-md leading-relaxed">
                      Заявка принята! Напишите нам в Telegram или дождитесь сообщения в течение 30
                      минут.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={TELEGRAM_CONTACT_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
                      >
                        <Send className="w-4 h-4" />
                        <span>Написать нам в Telegram</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setIsSuccess(false);
                          setConsentChecked(false);
                          setFormState((prev) => ({
                            ...prev,
                            parentName: '',
                            contact: ''
                          }));
                        }}
                        className="px-4 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium cursor-pointer"
                      >
                        Отправить еще одну заявку
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleLeadSubmit} noValidate className="space-y-4">
                    {/* Бейдж выбранного тарифа с возможностью сбросить */}
                    {formState.selectedPlanBadge && (
                      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs sm:text-sm text-indigo-950">
                        <div className="flex items-center gap-2 font-medium">
                          <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
                          <span>
                            Выбранный тариф: <strong>{formState.selectedPlanBadge}</strong>
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setFormState((prev) => ({ ...prev, selectedPlanBadge: '' }))
                          }
                          className="text-xs font-mono text-indigo-700 hover:text-indigo-950 underline cursor-pointer shrink-0"
                        >
                          Сбросить
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Имя родителя */}
                      <div>
                        <label
                          htmlFor="leadParentName"
                          className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
                        >
                          Имя родителя *
                        </label>
                        <input
                          id="leadParentName"
                          type="text"
                          required
                          value={formState.parentName}
                          onChange={(e) => {
                            setFormState({ ...formState, parentName: e.target.value });
                            if (errors.parentName) {
                              setErrors({ ...errors, parentName: undefined });
                            }
                          }}
                          placeholder="Например, Анна"
                          className={`w-full px-4 py-3 rounded-xl border text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                            errors.parentName
                              ? 'border-rose-400 focus:ring-rose-100'
                              : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
                          }`}
                        />
                        {errors.parentName && (
                          <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.parentName}</span>
                          </p>
                        )}
                      </div>

                      {/* Возраст ребенка — СТРОГО 9–17 ЛЕТ */}
                      <div>
                        <label
                          htmlFor="leadChildAge"
                          className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
                        >
                          Возраст ребенка *
                        </label>
                        <select
                          id="leadChildAge"
                          value={formState.childAge}
                          onChange={(e) =>
                            setFormState({ ...formState, childAge: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
                        >
                          {[
                            '9 лет',
                            '10 лет',
                            '11 лет',
                            '12 лет',
                            '13 лет',
                            '14 лет',
                            '15 лет',
                            '16 лет',
                            '17 лет'
                          ].map((ageLabel) => (
                            <option key={ageLabel} value={ageLabel}>
                              {ageLabel}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Телефон или @username в Telegram */}
                    <div>
                      <label
                        htmlFor="leadContact"
                        className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
                      >
                        Телефон или @username в Telegram *
                      </label>
                      <input
                        id="leadContact"
                        type="text"
                        required
                        value={formState.contact}
                        onChange={(e) => {
                          setFormState({ ...formState, contact: e.target.value });
                          if (errors.contact) {
                            setErrors({ ...errors, contact: undefined });
                          }
                        }}
                        placeholder="+7 (999) 123-45-67 или @username"
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.contact
                            ? 'border-rose-400 focus:ring-rose-100'
                            : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
                        }`}
                      />
                      {errors.contact && (
                        <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.contact}</span>
                        </p>
                      )}
                    </div>

                    {/* Направление / цель */}
                    <div>
                      <label
                        htmlFor="leadDirection"
                        className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
                      >
                        Направление / цель
                      </label>
                      <select
                        id="leadDirection"
                        value={formState.direction}
                        onChange={(e) =>
                          setFormState({ ...formState, direction: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
                      >
                        <option value="Подобрать программу на диагностике">
                          Подобрать программу на диагностике
                        </option>
                        <option value="Программирование с нуля (9–17 лет)">
                          Программирование с нуля (9–17 лет)
                        </option>
                        <option value="Для продолжающих (пропускаем Scratch / базу)">
                          Для продолжающих (пропускаем Scratch / базу)
                        </option>
                        <option value="Отдельный курс ОГЭ по информатике (8–9 кл.)">
                          Отдельный курс ОГЭ по информатике (8–9 кл.)
                        </option>
                        <option value="Отдельный курс ЕГЭ / КЕГЭ по информатике (10–11 кл.)">
                          Отдельный курс ЕГЭ / КЕГЭ по информатике (10–11 кл.)
                        </option>
                        <option value="Олимпиадное программирование">
                          Олимпиадное программирование
                        </option>
                      </select>
                    </div>

                    {/* Предпочтительный способ связи */}
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-2">
                        Предпочтительный способ связи
                      </span>
                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { id: 'Telegram', icon: Send },
                          { id: 'WhatsApp', icon: MessageCircle },
                          { id: 'Позвонить', icon: Phone }
                        ].map((method) => {
                          const Icon = method.icon;
                          const selected = formState.contactMethod === method.id;
                          return (
                            <button
                              key={method.id}
                              type="button"
                              onClick={() =>
                                setFormState({ ...formState, contactMethod: method.id })
                              }
                              className={`py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                                selected
                                  ? 'bg-slate-950 text-white border-slate-950 shadow-2xs'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5 shrink-0" />
                              <span>{method.id}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {submitError && (
                      <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    {/* КНОПКА ОТПРАВКИ ФОРМЫ */}
                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={isSending}
                        className={`w-full py-4 px-6 rounded-2xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
                          consentChecked
                            ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20 active:scale-[0.99]'
                            : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        <span>
                          {isSending
                            ? 'Отправляем...'
                            : 'Записаться на бесплатный урок-диагностику'}
                        </span>
                        {!isSending && <ArrowRight className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* НЕПОСРЕДСТВЕННО ПОД КНОПКОЙ ОТПРАВКИ: ЧЕКБОКС 152-ФЗ (по умолчанию НЕ отмечен) */}
                    <div
                      className={`p-3.5 rounded-2xl border transition-colors ${
                        errors.consent
                          ? 'bg-rose-50/80 border-rose-300'
                          : 'bg-slate-50 border-slate-200/80'
                      }`}
                    >
                      <label className="flex items-start gap-3 cursor-pointer select-none">
                        <span className="relative flex items-center justify-center mt-0.5">
                          <input
                            type="checkbox"
                            checked={consentChecked}
                            onChange={(e) => {
                              setConsentChecked(e.target.checked);
                              if (e.target.checked && errors.consent) {
                                setErrors({ ...errors, consent: undefined });
                              }
                            }}
                            className="sr-only"
                          />
                          <span
                            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                              consentChecked
                                ? 'bg-indigo-600 border-indigo-600 text-white'
                                : errors.consent
                                ? 'bg-white border-rose-500'
                                : 'bg-white border-slate-300 hover:border-indigo-500'
                            }`}
                          >
                            {consentChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </span>
                        </span>

                        <span className="text-xs text-slate-600 leading-relaxed">
                          Я даю согласие на обработку персональных данных и соглашаюсь с{' '}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setActiveLegalModal('privacy');
                            }}
                            className="text-indigo-600 hover:text-indigo-800 underline underline-offset-2 font-semibold cursor-pointer"
                          >
                            Политикой конфиденциальности
                          </button>{' '}
                          и{' '}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setActiveLegalModal('offer');
                            }}
                            className="text-indigo-600 hover:text-indigo-800 underline underline-offset-2 font-semibold cursor-pointer"
                          >
                            Публичной офертой
                          </button>
                          .
                        </span>
                      </label>

                      {errors.consent && (
                        <p className="mt-2 text-xs font-medium text-rose-700 flex items-start gap-1.5 pl-8">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                          <span>{errors.consent}</span>
                        </p>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          12) FOOTER (ПОДВАЛ)
      ===================================================================== */}
      <footer className="bg-[#0D1117] text-slate-400 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-800">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-800 text-emerald-400 flex items-center justify-center">
                  <Terminal className="w-4 h-4" />
                </div>
                <span className="font-extrabold text-lg text-white tracking-tight">
                  {BRAND_NAME}
                </span>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  9–17 лет
                </span>
              </div>
              <p className="text-xs text-slate-400 max-w-md leading-relaxed">
                Онлайн-школа программирования и подготовки к ОГЭ/ЕГЭ по информатике для школьников
                9–17 лет.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm">
              <a
                href={TELEGRAM_CONTACT_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 text-xs sm:text-sm font-medium transition-colors"
              >
                <Send className="w-4 h-4 text-sky-400" />
                <span>Telegram школы</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>

              <button
                type="button"
                onClick={() => setActiveLegalModal('offer')}
                className="text-xs sm:text-sm text-slate-400 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
              >
                Публичная оферта
              </button>

              <button
                type="button"
                onClick={() => setActiveLegalModal('privacy')}
                className="text-xs sm:text-sm text-slate-400 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
              >
                Политика конфиденциальности
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500 font-mono">
            <div>Самозанятая {LEGAL_ENTITY_FULL_NAME} (плательщик НПД), ИНН {LEGAL_ENTITY_INN}</div>
            <div>
              © {new Date().getFullYear()} {BRAND_NAME}. Все права защищены.
            </div>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          МОДАЛЬНЫЕ ОКНА ЮРИДИЧЕСКИХ ДОКУМЕНТОВ (152-ФЗ РФ / ПУБЛИЧНАЯ ОФЕРТА)
      ===================================================================== */}
      {activeLegalModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveLegalModal(null)}
        >
          <div
            className="bg-white text-slate-900 rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50">
              <div>
                <div className="font-mono text-[11px] text-indigo-600 font-semibold">
                  ДОКУМЕНТ • {BRAND_NAME}
                </div>
                <h3 className="text-lg font-bold text-slate-950">
                  {activeLegalModal === 'privacy'
                    ? 'Политика конфиденциальности и обработки персональных данных (152-ФЗ)'
                    : 'Публичная оферта на оказание репетиторских и консультационных услуг'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveLegalModal(null)}
                aria-label="Закрыть модальное окно"
                className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-sm text-slate-600 leading-relaxed">
              {activeLegalModal === 'privacy' ? (
                <>
                  <p>
                    <strong>1. Общие положения и сведения об Операторе.</strong> Настоящая Политика
                    определяет порядок обработки и защиты персональных данных пользователей сайта
                    проекта <strong>{BRAND_NAME}</strong> в соответствии с Федеральным законом РФ от
                    27.07.2006 № 152-ФЗ «О персональных данных». Оператором персональных данных
                    является физическое лицо, применяющее специальный налоговый режим «Налог на
                    профессиональный доход» (самозанятая):{' '}
                    <strong>{LEGAL_ENTITY_FULL_NAME}</strong>, ИНН{' '}
                    <strong>{LEGAL_ENTITY_INN}</strong> (далее — Оператор).
                  </p>
                  <p>
                    <strong>2. Перечень обрабатываемых данных.</strong> Оператор обрабатывает только
                    те данные, которые добровольно заполнены родителем (законным представителем)
                    школьника 9–17 лет в форме записи на сайте: имя родителя, контактный номер
                    телефона или имя пользователя (@username) в мессенджере Telegram, возрастная
                    категория ученика, интересующее направление подготовки, выбранный тариф и
                    предпочтительный способ связи. Сайт не использует иностранные сервисы
                    веб-аналитики и не подгружает шрифты с зарубежных CDN-серверов.
                  </p>
                  <p>
                    <strong>3. Цели и правовые основания обработки.</strong> Обработка данных
                    осуществляется на основании добровольного согласия субъекта (отметка чекбокса в
                    форме заявки) исключительно для обратной связи с родителем, согласования и
                    проведения бесплатной онлайн-диагностики уровня знаний, подбора индивидуального
                    плана репетиторских занятий, заключения и исполнения Публичной оферты, а также
                    формирования чеков в системе «Мой налог» ФНС России.
                  </p>
                  <p>
                    <strong>4. Локализация, хранение и защита данных.</strong> Запись,
                    систематизация, накопление и хранение персональных данных граждан РФ
                    осуществляются с использованием баз данных, расположенных на территории
                    Российской Федерации (ч. 5 ст. 18 ФЗ № 152-ФЗ). Доступ к данным защищен
                    авторизацией. Персональные данные не передаются третьим лицам, за исключением
                    случаев, прямо предусмотренных законодательством РФ, и хранятся до достижения
                    целей обработки либо до отзыва согласия.
                  </p>
                  <p>
                    <strong>5. Права пользователя и отзыв согласия.</strong> Пользователь вправе
                    запросить уточнение или удаление своих персональных данных либо в любой момент
                    отозвать согласие на их обработку, направив сообщение Оператору в Telegram (
                    <a
                      href={TELEGRAM_CONTACT_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-600 underline"
                    >
                      {TELEGRAM_CONTACT_URL}
                    </a>
                    ){LEGAL_CONTACT_EMAIL ? ` или на электронную почту ${LEGAL_CONTACT_EMAIL}` : ''}.
                    Оператор прекращает обработку и удаляет данные в сроки, установленные ФЗ
                    № 152-ФЗ.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>1. Общие положения и предмет оферты.</strong> Настоящий документ
                    является публичной офертой (ст. 435 и п. 2 ст. 437 ГК РФ) плательщика налога на
                    профессиональный доход (самозанятой) <strong>{LEGAL_ENTITY_FULL_NAME}</strong>,
                    ИНН <strong>{LEGAL_ENTITY_INN}</strong> (проект <strong>{BRAND_NAME}</strong>,
                    далее — Исполнитель), адресованной родителям и законным представителям учеников
                    9–17 лет (далее — Заказчик). Исполнитель лично оказывает дистанционные
                    репетиторские и консультационные услуги по программированию, алгоритмам и
                    подготовке к ОГЭ / ЕГЭ по информатике, а Заказчик оплачивает услуги на условиях
                    выбранного формата.
                  </p>
                  <p>
                    <strong>2. Правовой статус занятий.</strong> Услуги носят индивидуально-репетиторский
                    и консультационный характер, оказываются Исполнителем лично без привлечения
                    наемных педагогических работников, не являются реализацией аккредитованных
                    образовательных программ, не сопровождаются итоговой аттестацией и выдачей
                    документов об образовании либо квалификации и не подлежат лицензированию в
                    соответствии с ФЗ № 273-ФЗ и ФЗ № 422-ФЗ.
                  </p>
                  <p>
                    <strong>3. Бесплатная диагностика и акцепт оферты.</strong> Первая
                    ознакомительная онлайн-встреча (диагностика уровня до 45 минут) проводится
                    бесплатно и не обязывает Заказчика к дальнейшей оплате. Полным и безоговорочным
                    акцептом настоящей оферты (ст. 438 ГК РФ) признается внесение Заказчиком оплаты
                    за выбранный пакет репетиторских занятий.
                  </p>
                  <p>
                    <strong>4. Стоимость, порядок расчетов и чеки.</strong> Актуальная стоимость
                    указана в разделе «Тарифы» на сайте <strong>{BRAND_NAME}</strong>. Услуги не
                    облагаются НДС в связи с применением Исполнителем режима НПД (ФЗ от 27.11.2018
                    № 422-ФЗ). Оплата производится безналичным путем за 4 недели занятий либо за
                    модуль из 3 месяцев (со скидкой 10%). После поступления оплаты Исполнитель
                    формирует и направляет Заказчику официальный электронный чек ФНС России из
                    приложения «Мой налог».
                  </p>
                  <p>
                    <strong>5. Пропуски занятий и возврат средств.</strong> При пропуске группового
                    занятия по уважительной причине ученику предоставляется запись встречи, материалы
                    кода и короткий индивидуальный разбор вопросов до следующего занятия; перенос
                    индивидуального занятия возможен при уведомлении не позднее чем за 6 часов до его
                    начала. Заказчик вправе отказаться от договора в любое время (ст. 782 ГК РФ,
                    ст. 32 Закона РФ «О защите прав потребителей») с возвратом оплаты за фактически
                    не проведенные занятия (при досрочном возврате частично пройденного 3-месячного
                    модуля проведенные занятия рассчитываются по базовой помесячной стоимости без
                    модульной скидки) в течение 10 календарных дней с даты обращения.
                  </p>
                  <p>
                    <strong>6. Реквизиты Исполнителя.</strong> Самозанятая (плательщик НПД){' '}
                    {LEGAL_ENTITY_FULL_NAME}, ИНН {LEGAL_ENTITY_INN}. Контакт для связи:{' '}
                    <a
                      href={TELEGRAM_CONTACT_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-600 underline"
                    >
                      {TELEGRAM_CONTACT_URL}
                    </a>
                    {LEGAL_CONTACT_EMAIL ? `, e-mail: ${LEGAL_CONTACT_EMAIL}` : ''}.
                  </p>
                </>
              )}
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveLegalModal(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-indigo-600 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Закрыть документ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}