import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/5 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="text-lg font-semibold">Nova Studio</div>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              Агентство полного цикла: IT-продукты, маркетинг и 3D-визуализация.
              Делаем понятные решения с красивой подачей и измеримым результатом.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold text-slate-200">Направления</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>Веб-сайты и приложения</li>
              <li>Брендинг и performance-маркетинг</li>
              <li>3D-визуализация и motion</li>
              <li>UX/UI и продуктовая стратегия</li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold text-slate-200">Связаться</div>
            <ul className="mt-3 space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                hello@novastudio.example
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +998 (__) ___-__-__
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Ташкент / удалённо
              </li>
            </ul>

            <div className="mt-4">
              <a
                href="mailto:hello@novastudio.example"
                className="inline-flex items-center justify-center rounded-xl
                           bg-white/10 px-4 py-2 text-sm font-medium text-white
                           hover:bg-white/15 transition"
              >
                Написать письмо
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div className="text-xs text-slate-500">
            © {new Date().getFullYear()} Nova Studio. Все права защищены.
          </div>
          <div className="text-xs text-slate-500">
            Сделано на React + Tailwind
          </div>
        </div>
      </div>
    </footer>
  );
}
