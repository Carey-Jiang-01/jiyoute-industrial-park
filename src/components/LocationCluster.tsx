import { MapPin, Route, Truck, Building2 } from "lucide-react";
import { CLUSTER_FACTS, PARK_META, TARGET_TENANTS } from "../data/parkData";

export function LocationCluster() {
  return (
    <section id="location" className="border-b border-slate-ink/12 bg-plaster py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left asymmetric column: cluster authority + transport schematic */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-chili">区位与产业集群背书</p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-snug text-slate-ink sm:text-4xl">
              立足「中国调料第一城」，
              <br />
              高速出口零距离承接全国订单
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-ink/80">
              项目坐落于{PARK_META.address}。杨安镇占全国香辛料与调料包市场份额 40% 以上，产业配套成熟；园区直面高速出入口与省道干线，彻底解决传统镇区厂房重卡进出难、上下游分散的痛点。
            </p>

            {/* Clean architectural transport hub schematic */}
            <div className="mt-8 border border-slate-ink/15 bg-stone/60 p-6">
              <div className="flex items-center justify-between border-b border-slate-ink/12 pb-3">
                <span className="text-sm font-semibold text-slate-ink">
                  交通与物流节点示意图
                </span>
                <span className="text-xs text-slate-ink/65">人货分流 · 重卡直达</span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <Route className="mt-0.5 h-5 w-5 shrink-0 text-chili" />
                  <div>
                    <p className="text-sm font-semibold text-slate-ink">
                      滨德高速乐陵立交 × S248 省道交汇处东侧
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-ink/70">
                      出园即上高速路网，无缝对接京津冀、山东半岛及全国干线冷链/普货物流。
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-turmeric" />
                  <div>
                    <p className="text-sm font-semibold text-slate-ink">
                      10 分钟杨安镇核心区 / 20 分钟乐陵市区
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-ink/70">
                      距乐陵市区约 5 公里，快速串联黄三角调味品产业新城与镇域 400 余家贸易商。
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Truck className="mt-0.5 h-5 w-5 shrink-0 text-solar" />
                  <div>
                    <p className="text-sm font-semibold text-slate-ink">
                      444 个机动泊位（含 14 席大型货车专用车位）
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-ink/70">
                      独立货车出入口与小车动线分离，保障大宗香辛料原料与成品高频装卸不拥堵。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: 2x2 cluster metrics + 3 target tenant profiles */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            <div className="grid border-t border-l border-slate-ink/15 sm:grid-cols-2">
              {CLUSTER_FACTS.map((item) => (
                <div
                  key={item.title}
                  className="border-r border-b border-slate-ink/15 bg-plaster p-6 sm:p-7"
                >
                  <div className="font-serif text-3xl font-bold text-chili tabular-nums sm:text-4xl">
                    {item.metric}
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-slate-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-ink/75">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-ink">
                  <Building2 className="h-4 w-4 text-chili" />
                  <span>重点承接三类入园企业（预计容纳 {PARK_META.targetEnterprises} 企业及 {PARK_META.targetSmallProcessors} 小微主体）</span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {TARGET_TENANTS.map((tenant) => (
                  <div
                    key={tenant.title}
                    className="border border-slate-ink/15 bg-stone/40 p-5"
                  >
                    <span className="inline-block bg-slate-ink px-2.5 py-0.5 text-xs font-medium text-plaster">
                      {tenant.tag}
                    </span>
                    <h4 className="mt-3 text-base font-semibold text-slate-ink">
                      {tenant.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-ink/75">
                      {tenant.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
