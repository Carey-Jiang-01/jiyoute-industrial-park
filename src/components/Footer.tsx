import { PARK_META } from "../data/parkData";

export function Footer() {
  return (
    <footer className="border-t border-slate-ink/15 bg-slate-ink pb-20 pt-12 text-stone/80 md:pb-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-plaster/12 pb-8 md:flex-row md:items-end">
          <div>
            <div className="font-serif text-xl font-bold text-plaster">
              {PARK_META.brandName}
            </div>
            <p className="mt-2 text-xs text-stone/65">
              {PARK_META.englishName} · 投资建设单位：{PARK_META.developer}
            </p>
            <p className="mt-1 text-xs text-stone/65">
              园区地址：{PARK_META.address}
            </p>
          </div>

          <nav className="flex flex-wrap gap-6 text-xs text-stone/80" aria-label="页脚导航">
            <a href="#location" className="hover:text-plaster">
              产业区位
            </a>
            <a href="#workshops" className="hover:text-plaster">
              16 栋厂房选型
            </a>
            <a href="#green-value" className="hover:text-plaster">
              绿色降本
            </a>
            <a href="#timeline" className="hover:text-plaster">
              实景与进度
            </a>
            <a href="#contact" className="hover:text-plaster">
              预约考察
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-stone/55 sm:flex-row">
          <span>
            © 2026 {PARK_META.developer} 保留所有权利
          </span>
          <span>
            页面规划及技术经济数据源自 2026 年 8 月《山东集优特智能产业园可行性研究报告》
          </span>
        </div>
      </div>
    </footer>
  );
}
