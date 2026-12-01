import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "产业区位", href: "#location" },
  { label: "标准厂房", href: "#workshops" },
  { label: "绿色降本", href: "#green-value" },
  { label: "实景与进度", href: "#timeline" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-ink/12 bg-plaster/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="flex items-baseline gap-3 text-slate-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
        >
          <span className="font-serif text-lg font-bold tracking-tight sm:text-xl">
            山东集优特智能产业园
          </span>
          <span className="hidden text-xs text-slate-ink/60 md:inline">
            乐陵 · 杨安镇
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="主导航">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-ink/80 transition-colors hover:text-chili focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-chili px-5 py-2.5 text-sm font-medium text-plaster transition-colors hover:bg-chili/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-ink"
          >
            预约考察
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center border border-slate-ink/20 p-2 text-slate-ink md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "关闭导航菜单" : "打开导航菜单"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-ink/12 bg-plaster px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="移动端导航">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-slate-ink/8 py-2 text-base font-medium text-slate-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 bg-chili px-4 py-3 text-center text-sm font-medium text-plaster"
            >
              预约实地考察
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
