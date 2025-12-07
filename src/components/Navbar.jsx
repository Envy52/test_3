import { Link, NavLink, useLocation } from "react-router-dom";
import { Sparkles } from "lucide-react";

const navLinkBase =
  "px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200";

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-slate-950/70 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl
                               bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-soft">
                <Sparkles className="h-5 w-5 text-white" />
              </span>
              <span className="text-lg font-semibold tracking-tight">
                Nova Studio
              </span>
            </Link>

            <nav className="flex items-center gap-1">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  [
                    navLinkBase,
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:text-white hover:bg-white/5",
                  ].join(" ")
                }
                aria-current={pathname === "/" ? "page" : undefined}
              >
                Главная
              </NavLink>

              <NavLink
                to="/services"
                className={({ isActive }) =>
                  [
                    navLinkBase,
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:text-white hover:bg-white/5",
                  ].join(" ")
                }
                aria-current={pathname === "/services" ? "page" : undefined}
              >
                Услуги
              </NavLink>

              <a
                href="#contact"
                className={`${navLinkBase} text-slate-300 hover:text-white hover:bg-white/5`}
              >
                Контакты
              </a>

              <Link
                to="/services"
                className="ml-2 inline-flex items-center gap-2 rounded-xl
                           bg-gradient-to-r from-indigo-500 to-fuchsia-500
                           px-4 py-2 text-sm font-semibold text-white
                           shadow-soft hover:opacity-95 active:opacity-90 transition"
              >
                Запросить проект
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
