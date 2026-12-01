import { useState } from "react";
import { GALLERY_ITEMS, MILESTONES } from "../data/parkData";

export function GalleryTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentItem = GALLERY_ITEMS[activeIndex];

  return (
    <section id="timeline" className="border-b border-slate-ink/12 bg-plaster py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-ink/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-chili">园区实景效果与建设周期</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-slate-ink sm:text-4xl">
              工程可视化节点：2026 年 11 月一期交付
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-ink/75">
            总建设工期 3 年（2025.12 – 2028.12），分两期推进施工与交付，保障首批入驻企业如期投产。
          </p>
        </div>

        {/* Gallery Showcase */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-slate-ink/15 bg-slate-ink">
              <img
                src={currentItem.src}
                alt={currentItem.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-xl font-bold text-slate-ink">
                {currentItem.title}
              </h3>
              <p className="text-sm text-slate-ink/70">{currentItem.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-4">
            {GALLERY_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center gap-3.5 border p-3 text-left transition-colors ${
                    isActive
                      ? "border-chili bg-stone text-slate-ink"
                      : "border-slate-ink/12 bg-plaster text-slate-ink/80 hover:border-slate-ink/35"
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-14 w-22 shrink-0 object-cover"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">
                      {item.title}
                    </div>
                    <div className="mt-0.5 line-clamp-2 text-xs text-slate-ink/65">
                      {item.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sequential Construction Milestones */}
        <div className="mt-16">
          <h3 className="mb-6 text-sm font-semibold text-slate-ink">
            两期建设与交付时间轴（2025.12 – 2028.12）
          </h3>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((step, index) => (
              <li
                key={step.date}
                className="relative border border-slate-ink/15 bg-stone/40 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-bold text-chili tabular-nums">
                    {step.date}
                  </span>
                  <span className="text-xs font-medium text-slate-ink/50 tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <h4 className="mt-3 text-base font-semibold text-slate-ink">
                  {step.phase}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-ink/75">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
