import { HERO_METRICS, PARK_META } from "../data/parkData";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-slate-ink text-plaster"
    >
      <div className="relative min-h-[580px] lg:min-h-[680px]">
        <img
          src="./images/aerial-main.jpg"
          alt="山东集优特智能产业园总体鸟瞰效果图"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(28,35,39,0.94) 0%, rgba(28,35,39,0.82) 48%, rgba(28,35,39,0.38) 100%)",
          }}
        />

        <div className="relative mx-auto flex max-w-[1440px] flex-col justify-between px-5 pb-12 pt-16 sm:px-8 lg:min-h-[680px] lg:px-12 lg:pb-14 lg:pt-24">
          <div className="max-w-2xl">
            <p className="mb-5 inline-block border-l-2 border-chili pl-3 text-sm font-medium text-stone">
              中国调料第一城 · 乐陵杨安镇工业 4.0 标准化承载平台
            </p>
            <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-plaster sm:text-5xl lg:text-[54px] lg:leading-[1.16]">
              中国味道，杨安智造。
              <br />
              12.8 万㎡ 绿色标准化调味品产业园
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-stone/90 sm:text-lg">
              {PARK_META.shortAddress}。16 栋四层混凝土框架标准车间，支持按幢按层灵活分割、拎包入驻；统一配套 3MW 屋顶光伏与集中式污水固废处理，一期 8 栋 2026 年 11 月交付投产。
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="bg-chili px-7 py-3.5 text-sm font-medium text-plaster transition-colors hover:bg-chili/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-plaster"
              >
                预约实地考察
              </a>
              <a
                href="#workshops"
                className="border border-plaster/40 bg-slate-ink/50 px-7 py-3.5 text-sm font-medium text-plaster backdrop-blur-xs transition-colors hover:border-plaster hover:bg-slate-ink/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-plaster"
              >
                筛选 16 栋标准厂房
              </a>
            </div>
          </div>

          <div className="mt-14 border-t border-plaster/20 pt-7">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
              {HERO_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="border-l border-plaster/20 pl-4 first:border-l-0 first:pl-0"
                >
                  <dt className="text-xs text-stone/75">{item.label}</dt>
                  <dd className="mt-1.5 flex items-baseline gap-1.5 tabular-nums">
                    <span className="font-serif text-2xl font-bold text-plaster sm:text-3xl">
                      {item.value}
                    </span>
                    <span className="text-xs text-stone/80">{item.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
