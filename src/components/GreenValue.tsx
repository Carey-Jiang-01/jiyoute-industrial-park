import { useState } from "react";
import { Sun, Droplets, CheckCircle2 } from "lucide-react";
import { ENTERPRISE_TIERS, PAIN_VS_SOLUTION } from "../data/parkData";

export function GreenValue() {
  const [activeTierId, setActiveTierId] = useState(ENTERPRISE_TIERS[1].id);
  const activeTier =
    ENTERPRISE_TIERS.find((t) => t.id === activeTierId) ?? ENTERPRISE_TIERS[0];

  return (
    <section id="green-value" className="bg-slate-ink py-20 text-plaster lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-turmeric">
              绿色降本与集中环保底座
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-snug text-plaster sm:text-4xl">
              3MW 屋顶光伏 + 集中污水固废站，
              <br />
              把每家企业最头疼的能耗与环评一次配齐
            </h2>
          </div>
          <div className="flex flex-wrap gap-6 lg:col-span-5 lg:justify-end">
            <div className="flex items-center gap-3 border border-plaster/15 bg-plaster/5 px-4 py-3">
              <Sun className="h-5 w-5 text-turmeric" />
              <div>
                <div className="text-xs text-stone/70">屋顶分布式光伏</div>
                <div className="font-serif text-lg font-bold tabular-nums">
                  3MW 清洁供电
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 border border-plaster/15 bg-plaster/5 px-4 py-3">
              <Droplets className="h-5 w-5 text-emerald-400" />
              <div>
                <div className="text-xs text-stone/70">污水设备间 / 垃圾站</div>
                <div className="font-serif text-lg font-bold tabular-nums">
                  2,168.8 ㎡ 集中处理
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table: Traditional vs Jiyute */}
        <div className="mt-12 overflow-x-auto border border-plaster/15">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-plaster/15 bg-plaster/5">
                <th className="px-6 py-4 font-semibold text-stone">运营维度</th>
                <th className="px-6 py-4 font-semibold text-stone/75">
                  传统零散厂房 / 家庭作坊痛点
                </th>
                <th className="px-6 py-4 font-semibold text-turmeric">
                  山东集优特智能产业园解决方案
                </th>
              </tr>
            </thead>
            <tbody>
              {PAIN_VS_SOLUTION.map((row) => (
                <tr
                  key={row.dimension}
                  className="border-b border-plaster/10 last:border-b-0"
                >
                  <td className="px-6 py-5 font-semibold text-plaster">
                    {row.dimension}
                  </td>
                  <td className="px-6 py-5 leading-relaxed text-stone/70">
                    {row.traditional}
                  </td>
                  <td className="px-6 py-5 leading-relaxed text-plaster">
                    {row.jiyoute}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Interactive 3-tier enterprise scale switcher */}
        <div className="mt-14 grid gap-8 border border-plaster/15 bg-plaster/5 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-serif text-2xl font-bold text-plaster">
              按企业当前体量，匹配入园降本方案
            </h3>
            <p className="mt-2 text-sm text-stone/75">
              切换下方不同面积需求档位，查看对应的空间组合建议与配套收益：
            </p>
            <div className="mt-5 flex flex-col gap-2.5" role="tablist" aria-label="企业入驻规模方案">
              {ENTERPRISE_TIERS.map((tier) => {
                const active = tier.id === activeTier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTierId(tier.id)}
                    className={`border px-4 py-3.5 text-left text-sm font-medium transition-colors ${
                      active
                        ? "border-chili bg-chili text-plaster"
                        : "border-plaster/18 bg-slate-ink/60 text-stone hover:border-plaster/50"
                    }`}
                  >
                    {tier.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between border-t border-plaster/15 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <span className="inline-block bg-solar px-3 py-1 text-xs font-medium text-plaster">
                {activeTier.spacePlan}
              </span>
              <h4 className="mt-4 font-serif text-2xl font-bold text-plaster">
                {activeTier.headline}
              </h4>
              <ul className="mt-5 space-y-3.5">
                {activeTier.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm leading-relaxed text-stone/90">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-plaster/12 pt-5">
              <span className="text-xs text-stone/70">
                支持按幢 / 按层灵活组合 · 专业园区物业全程协助落地
              </span>
              <a
                href="#contact"
                className="bg-plaster px-5 py-2.5 text-sm font-medium text-slate-ink transition-colors hover:bg-stone"
              >
                获取该档位入驻报价
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
