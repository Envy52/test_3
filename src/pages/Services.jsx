import {
  Code2,
  Megaphone,
  Box,
  ArrowRight,
  CheckCircle2,
  Layers,
  Gauge,
  Wand2,
  Target,
  LineChart,
  Film,
  Cuboid,
  PenTool
} from "lucide-react";
import { Link } from "react-router-dom";

const serviceCards = [
  {
    icon: Code2,
    title: "IT-разработка",
    subtitle: "Сайты, сервисы и MVP",
    accent: "from-indigo-500/20 to-cyan-500/20",
    bullets: [
      "Лендинги и корпоративные сайты",
      "Веб-приложения и личные кабинеты",
      "Интеграции: формы, CRM, аналитика",
      "Оптимизация скорости и SEO-основа",
    ],
    features: [
      { icon: Layers, text: "Чёткая архитектура" },
      { icon: Gauge, text: "Высокая скорость" },
      { icon: PenTool, text: "UI/UX как продукт" },
    ],
  },
  {
    icon: Megaphone,
    title: "Маркетинг",
    subtitle: "Стратегия и рост",
    accent: "from-fuchsia-500/20 to-rose-500/20",
    bullets: [
      "Позиционирование и упаковка",
      "Performance-реклама и аналитика",
      "Контент-план и визуальный стиль",
      "Запуск и сопровождение кампаний",
    ],
    features: [
      { icon: Target, text: "Фокус на аудиторию" },
      { icon: LineChart, text: "Метрики и рост" },
      { icon: Wand2, text: "Креатив без хаоса" },
    ],
  },
  {
    icon: Box,
    title: "3D и визуализация",
    subtitle: "Сильная подача продукта",
    accent: "from-emerald-500/20 to-lime-500/20",
    bullets: [
      "3D-визуализация продукта",
      "Архитектурные рендеры",
      "Motion и короткая анимация",
      "Рекламные сцены и промо-видео",
    ],
    features: [
      { icon: Cuboid, text: "Реалистичный рендер" },
      { icon: Film, text: "Динамичная подача" },
      { icon: Layers, text: "Сцены под бренд" },
    ],
  },
];

const process = [
  {
    step: "01",
    title: "Диагностика",
    text: "Понимаем цель, аудиторию, сроки и границы бюджета.",
  },
  {
    step: "02",
    title: "Концепт",
    text: "Создаём визуальное направление и структуру будущего решения.",
  },
  {
    step: "03",
    title: "Производство",
    text: "Код, контент, 3D и рекламные материалы собираются как единый механизм.",
  },
  {
    step: "04",
    title: "Запуск и улучшения",
    text: "Публикуем, измеряем результат и усиливаем то, что даёт эффект.",
  },
];

export default function Services() {
  return (
    <div className="relative overflow-hidden">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-10 h-[480px] w-[480px] rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute top-40 -left-24 h-[520px] w-[520px] rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <section className="relative">
        <div className="max-w-6xl mx-auto px-4 pt-14 pb-10 md:pt-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="text-sm text-slate-300">Наши услуги</div>
              <h1 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">
                Выбирай направление или собирай пакет
              </h1>
              <p className="mt-3 text-sm md:text-base text-slate-400 max-w-2xl">
                Мы не продаём “просто сайт” или “просто рекламу”.
                Мы собираем систему: визуал + технология + продвижение.
              </p>
            </div>

            <div className="flex gap-3">
              <a
                href="#bundles"
                className="inline-flex items-center gap-2 rounded-xl
                           bg-white/10 px-4 py-2 text-sm text-white
                           hover:bg-white/15 transition"
              >
                Пакеты
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl
                           bg-gradient-to-r from-indigo-500 to-fuchsia-500
                           px-4 py-2 text-sm font-semibold text-white shadow-soft
                           hover:opacity-95 transition"
              >
                Обсудить проект
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="relative">
        <div className="max-w-6xl mx-auto px-4 pb-14">
          <div className="grid gap-5 md:grid-cols-3">
            {serviceCards.map((c, idx) => {
              const Icon = c.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-soft
                             hover:bg-white/8 transition"
                >
                  <div
                    className={`rounded-2xl border border-white/10 bg-gradient-to-br ${c.accent} p-4`}
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                      <Icon className="h-5 w-5 text-white" />
                    </span>
                    <div className="mt-3 text-lg font-semibold">{c.title}</div>
                    <div className="text-xs text-slate-400">{c.subtitle}</div>
                  </div>

                  <ul className="mt-5 space-y-2">
                    {c.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 mt-0.5 text-slate-200" />
                        <span className="text-slate-300">{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 grid grid-cols-1 gap-2">
                    {c.features.map((f, i) => {
                      const FIcon = f.icon;
                      return (
                        <div
                          key={i}
                          className="flex items-center gap-2 rounded-xl border border-white/10
                                     bg-slate-950/30 px-3 py-2 text-xs text-slate-300"
                        >
                          <FIcon className="h-4 w-4" />
                          <span>{f.text}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-sm font-medium
                                 text-white hover:text-indigo-200 transition"
                    >
                      Получить оценку
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bundles */}
      <section id="bundles" className="relative">
        <div className="max-w-6xl mx-auto px-4 pb-16">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <div className="text-sm text-slate-300">Пакетные решения</div>
                <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                  Самый сильный эффект — когда всё связано
                </h2>
                <p className="mt-3 text-sm md:text-base text-slate-400">
                  Если тебе нужен быстрый и убедительный запуск, мы соберём
                  единый пакет, где дизайн, код, реклама и 3D работают как команда.
                </p>
              </div>

              <div className="grid gap-3">
                <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-4">
                  <div className="text-sm font-medium">Launch Pack</div>
                  <div className="text-xs text-slate-400 mt-1">
                    Лендинг + базовый брендинг + стартовая реклама
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-4">
                  <div className="text-sm font-medium">Product Boost</div>
                  <div className="text-xs text-slate-400 mt-1">
                    Веб-сервис + аналитика + контент + performance
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-4">
                  <div className="text-sm font-medium">Visual Power</div>
                  <div className="text-xs text-slate-400 mt-1">
                    3D-визуал + motion + посадочная страница
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative">
        <div className="max-w-6xl mx-auto px-4 pb-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="text-sm text-slate-300">Как мы работаем</div>
              <h3 className="mt-2 text-2xl md:text-3xl font-semibold">
                Без хаоса и “сделаем как-нибудь”
              </h3>
            </div>
            <div className="hidden md:block text-sm text-slate-400 max-w-sm">
              Упор на ясность: ты всегда понимаешь, что делается сейчас и зачем.
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {process.map((p, i) => (
              <div
                key={i}
                className="rounded-3xl border border-white/10 bg-white/5 p-6
                           hover:bg-white/8 transition shadow-soft"
              >
                <div className="text-xs text-slate-400">{p.step}</div>
                <div className="mt-2 font-medium">{p.title}</div>
                <div className="mt-2 text-sm text-slate-400">{p.text}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl
                         bg-white/10 px-4 py-2 text-sm text-white
                         hover:bg-white/15 transition"
            >
              На главную
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl
                         bg-gradient-to-r from-indigo-500 to-fuchsia-500
                         px-4 py-2 text-sm font-semibold text-white shadow-soft
                         hover:opacity-95 transition"
            >
              Запросить предложение
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
