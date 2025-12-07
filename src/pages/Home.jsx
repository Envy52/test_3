import { Link } from "react-router-dom";
import {
  ArrowRight,
  Code2,
  Megaphone,
  Box,
  ShieldCheck,
  Rocket,
  Sparkles,
  CheckCircle2
} from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "IT-разработка",
    text: "Сайты, сервисы, лендинги и MVP с продуманной архитектурой и скоростью.",
  },
  {
    icon: Megaphone,
    title: "Маркетинг",
    text: "Стратегия, упаковка, реклама и контент, чтобы продукт стал видимым и нужным.",
  },
  {
    icon: Box,
    title: "3D и визуал",
    text: "Визуализация, анимация и эффектная подача идеи для бизнеса и бренда.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Прозрачный процесс",
    text: "План, этапы, результат и сроки — всё фиксируем и объясняем человеческим языком.",
  },
  {
    icon: Rocket,
    title: "Быстрый старт",
    text: "Собираем концепт и первые макеты так, чтобы ты увидел направление сразу.",
  },
  {
    icon: Sparkles,
    title: "Сильная подача",
    text: "Комбинируем технологичность и дизайн — чтобы выглядело дорого и работало.",
  },
];

const checkList = [
  "Лендинги и корпоративные сайты",
  "Брендинг, позиционирование, контент",
  "3D-визуализация для продуктов и архитектуры",
  "UI/UX для приложений и сервисов",
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute -bottom-48 -right-40 h-[560px] w-[560px] rounded-full bg-fuchsia-500/15 blur-3xl" />
      </div>

      {/* Hero */}
      <section className="relative">
        <div className="max-w-6xl mx-auto px-4 pt-16 pb-10 md:pt-24 md:pb-16">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-fuchsia-400" />
                Агентство полного цикла
              </div>

              <h1 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight">
                IT, маркетинг и 3D —
                <span className="block bg-gradient-to-r from-indigo-300 via-white to-fuchsia-300 bg-clip-text text-transparent">
                  в одном умном пакете
                </span>
              </h1>

              <p className="mt-4 text-base md:text-lg text-slate-300 leading-relaxed">
                Мы собираем технологию, продвижение и визуальную магию в один
                цельный продукт. Так бизнес выглядит сильнее и растёт быстрее.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-xl
                             bg-gradient-to-r from-indigo-500 to-fuchsia-500
                             px-5 py-3 text-sm font-semibold text-white shadow-soft
                             hover:opacity-95 transition"
                >
                  Смотреть услуги
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl
                             bg-white/10 px-5 py-3 text-sm font-medium text-white
                             hover:bg-white/15 transition"
                >
                  Связаться
                </a>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl font-semibold">7-14</div>
                  <div className="text-xs text-slate-400">
                    дней до первого заметного результата
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl font-semibold">3-in-1</div>
                  <div className="text-xs text-slate-400">
                    единая команда вместо трёх подрядчиков
                  </div>
                </div>
              </div>
            </div>

            {/* Hero visual card */}
            <div className="relative">
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-soft">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-300">Набор решений</div>
                  <div className="text-xs text-slate-400">2025-ready</div>
                </div>

                <div className="mt-6 grid gap-4">
                  {pillars.map((p, i) => {
                    const Icon = p.icon;
                    return (
                      <div
                        key={i}
                        className="rounded-2xl border border-white/10 bg-slate-950/30 p-4
                                   hover:bg-white/5 transition"
                      >
                        <div className="flex items-start gap-3">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl
                                           bg-white/10">
                            <Icon className="h-5 w-5 text-white" />
                          </span>
                          <div>
                            <div className="font-medium">{p.title}</div>
                            <div className="mt-1 text-sm text-slate-400">
                              {p.text}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-2xl bg-gradient-to-r from-indigo-500/15 to-fuchsia-500/15
                                border border-white/10 p-4">
                  <div className="text-sm font-medium">Фокус на результат</div>
                  <div className="text-xs text-slate-400 mt-1">
                    Делаем красиво — но только так, чтобы это приносило пользу бизнесу.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section className="relative">
        <div className="max-w-6xl mx-auto px-4 pb-14">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <div className="text-sm text-slate-300">Что мы закрываем</div>
                <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                  Всё, что нужно бренду, чтобы выглядеть и продавать
                </h2>
                <p className="mt-3 text-sm md:text-base text-slate-400">
                  Подход “собери команду из трёх агентств” — устарел.
                  Мы соединяем исполнение и стратегию под одной крышей.
                </p>
              </div>
              <ul className="space-y-3">
                {checkList.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-200">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-indigo-300" />
                    <span className="text-slate-300">{item}</span>
                  </li>
                ))}
                <li className="pt-2">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-sm font-medium
                               text-white hover:text-indigo-200 transition"
                  >
                    Подробно по услугам
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative">
        <div className="max-w-6xl mx-auto px-4 pb-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="text-sm text-slate-300">Почему это работает</div>
              <h3 className="mt-2 text-2xl md:text-3xl font-semibold">
                Комбинация дисциплин даёт ускорение
              </h3>
            </div>
            <div className="hidden md:block text-sm text-slate-400 max-w-sm">
              Когда дизайн, код и продвижение думают вместе —
              исчезают лишние согласования и выросшие сроки.
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <div
                  key={i}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6
                             hover:bg-white/8 transition shadow-soft"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl
                                   bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20
                                   border border-white/10">
                    <Icon className="h-5 w-5 text-white" />
                  </span>
                  <div className="mt-4 font-medium">{b.title}</div>
                  <div className="mt-2 text-sm text-slate-400">{b.text}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative">
        <div className="max-w-6xl mx-auto px-4 pb-24">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-indigo-500/15 to-fuchsia-500/15 p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="text-sm text-slate-300">Готов стартовать?</div>
                <div className="mt-2 text-2xl md:text-3xl font-semibold">
                  Покажем концепт и план работ без лишней воды
                </div>
                <div className="mt-2 text-sm text-slate-400">
                  Ты получишь понятную структуру проекта и варианты бюджета.
                </div>
              </div>
              <div className="flex gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-xl
                             bg-white text-slate-900 px-5 py-3 text-sm font-semibold
                             hover:opacity-90 transition"
                >
                  Выбрать услуги
                </Link>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl
                             bg-white/10 px-5 py-3 text-sm font-medium text-white
                             hover:bg-white/15 transition"
                >
                  Связаться
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
