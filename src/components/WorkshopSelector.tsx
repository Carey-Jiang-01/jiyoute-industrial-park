import { useMemo, useState } from "react";
import { Check, ArrowDownRight } from "lucide-react";
import {
  WORKSHOPS,
  type WorkshopPhase,
  type WorkshopType,
  type WorkshopUnit,
} from "../data/parkData";

interface WorkshopSelectorProps {
  selectedId: string;
  onSelectWorkshop: (workshop: WorkshopUnit) => void;
  onBookWorkshop: (workshop: WorkshopUnit) => void;
}

type PhaseFilter = "all" | WorkshopPhase;
type TypeFilter = "all" | WorkshopType;

export function WorkshopSelector({
  selectedId,
  onSelectWorkshop,
  onBookWorkshop,
}: WorkshopSelectorProps) {
  const [phaseFilter, setPhaseFilter] = useState<PhaseFilter>("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");

  const filteredIds = useMemo(() => {
    return new Set(
      WORKSHOPS.filter((w) => {
        const matchPhase = phaseFilter === "all" || w.phase === phaseFilter;
        const matchType = typeFilter === "all" || w.type === typeFilter;
        return matchPhase && matchType;
      }).map((w) => w.id)
    );
  }, [phaseFilter, typeFilter]);

  const activeWorkshop = useMemo(
    () => WORKSHOPS.find((w) => w.id === selectedId) ?? WORKSHOPS[11], // default 12# if not found
    [selectedId]
  );

  const handleFilterChange = (nextPhase: PhaseFilter, nextType: TypeFilter) => {
    setPhaseFilter(nextPhase);
    setTypeFilter(nextType);
    const matching = WORKSHOPS.filter(
      (w) =>
        (nextPhase === "all" || w.phase === nextPhase) &&
        (nextType === "all" || w.type === nextType)
    );
    if (matching.length > 0 && !matching.some((m) => m.id === activeWorkshop.id)) {
      onSelectWorkshop(matching[0]);
    }
  };

  return (
    <section id="workshops" className="border-b border-slate-ink/12 bg-stone/50 py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-ink/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-chili">16 栋标准化厂房交互选型</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-slate-ink sm:text-4xl">
              按建设期次与空间规格精准选厂房
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-ink/75">
            全园 16 栋地上四层钢筋混凝土框架车间，总建面 126,161.25㎡。点击任意楼栋编号，即可查看实测尺寸、分层分割面积与交付节点，并一键带入预约考察表单。
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="按建设期次筛选">
            <span className="mr-1 text-xs font-semibold text-slate-ink/65">交付期次：</span>
            {[
              { id: "all" as const, label: "全部 16 栋" },
              { id: "phase1" as const, label: "一期 8 栋（2026.11 交付）" },
              { id: "phase2" as const, label: "二期 8 栋（2028.12 交付）" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(tab.id, typeFilter)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors ${
                  phaseFilter === tab.id
                    ? "bg-slate-ink text-plaster"
                    : "border border-slate-ink/20 bg-plaster text-slate-ink hover:border-slate-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="按厂房规格筛选">
            <span className="mr-1 text-xs font-semibold text-slate-ink/65">空间类型：</span>
            {[
              { id: "all" as const, label: "全部规格" },
              { id: "standard" as const, label: "标准四层 7,635㎡" },
              { id: "large-span" as const, label: "12# 大跨度 10,231㎡" },
              { id: "basement" as const, label: "13# 含地下室 9,039㎡" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(phaseFilter, tab.id)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors ${
                  typeFilter === tab.id
                    ? "bg-chili text-plaster"
                    : "border border-slate-ink/20 bg-plaster text-slate-ink hover:border-chili"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Masterplan Grid + Blueprint Spec Sheet */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left: Interactive 16-building schematic map */}
          <div className="border border-slate-ink/15 bg-plaster p-5 sm:p-7 lg:col-span-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-ink/12 pb-3">
              <span className="text-sm font-semibold text-slate-ink">
                园区楼栋总平选型矩阵（1# – 16#）
              </span>
              <div className="flex items-center gap-4 text-xs text-slate-ink/70">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 bg-chili" /> 当前选中
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 border border-slate-ink/40 bg-stone" /> 一期优先
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 border border-slate-ink/25 bg-plaster" /> 二期建设
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {WORKSHOPS.map((unit) => {
                const isMatched = filteredIds.has(unit.id);
                const isSelected = unit.id === activeWorkshop.id;
                const isSpecial = unit.type !== "standard";

                return (
                  <button
                    key={unit.id}
                    type="button"
                    disabled={!isMatched}
                    onClick={() => onSelectWorkshop(unit)}
                    className={`group relative flex flex-col justify-between border p-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-chili ${
                      isSelected
                        ? "border-chili bg-chili text-plaster shadow-sm"
                        : !isMatched
                        ? "cursor-not-allowed border-slate-ink/10 bg-stone/30 text-slate-ink/30"
                        : unit.phase === "phase1"
                        ? "border-slate-ink/25 bg-stone/70 text-slate-ink hover:border-chili"
                        : "border-slate-ink/18 bg-plaster text-slate-ink hover:border-chili"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg font-bold tabular-nums">
                        {unit.id}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 text-[11px] font-medium ${
                          isSelected
                            ? "bg-plaster/20 text-plaster"
                            : unit.phase === "phase1"
                            ? "bg-slate-ink/10 text-slate-ink"
                            : "bg-slate-ink/5 text-slate-ink/65"
                        }`}
                      >
                        {unit.phase === "phase1" ? "一期" : "二期"}
                      </span>
                    </div>

                    <div className="mt-3">
                      <div className="text-xs font-semibold tabular-nums">
                        {unit.totalArea.toLocaleString("zh-CN")} ㎡
                      </div>
                      <div
                        className={`mt-0.5 text-[11px] ${
                          isSelected ? "text-plaster/85" : "text-slate-ink/65"
                        }`}
                      >
                        {isSpecial
                          ? unit.type === "large-span"
                            ? "59×45m 大跨度"
                            : "含地下 1,404㎡"
                          : "四层标准厂房"}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Centralized environmental & solar infrastructure bar */}
            <div className="mt-4 flex flex-col justify-between gap-2 border border-solar/30 bg-solar/10 px-4 py-3 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-semibold text-solar">
                  集中环保与能源配套区
                </span>
                <p className="mt-0.5 text-xs text-slate-ink/80">
                  含 2,168.8㎡ 污水设备间及垃圾收集站 + 全园车间屋顶 3MW 光伏发电并网
                </p>
              </div>
              <span className="shrink-0 text-xs font-medium text-solar tabular-nums">
                二期同步投运
              </span>
            </div>
          </div>

          {/* Right: Detailed Architectural Spec Sheet */}
          <div className="flex flex-col justify-between border border-slate-ink/15 bg-plaster lg:col-span-6">
            <div>
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-ink/12 bg-slate-ink">
                <img
                  src={activeWorkshop.image}
                  alt={activeWorkshop.label}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-slate-ink/88 px-3 py-1.5 text-xs font-medium text-plaster backdrop-blur-xs">
                  {activeWorkshop.phaseLabel} · {activeWorkshop.typeLabel}
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-2xl font-bold text-slate-ink">
                    {activeWorkshop.label}
                  </h3>
                  <span className="text-sm font-semibold text-chili tabular-nums">
                    总建面 {activeWorkshop.totalArea.toLocaleString("zh-CN")} ㎡
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-slate-ink/12 py-4 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-xs text-slate-ink/60">建筑尺寸（长×宽）</dt>
                    <dd className="mt-1 font-semibold text-slate-ink tabular-nums">
                      {activeWorkshop.footprint}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-ink/60">建筑层数 / 总高</dt>
                    <dd className="mt-1 font-semibold text-slate-ink tabular-nums">
                      地上 {activeWorkshop.floorsAbove} 层
                      {activeWorkshop.floorsBelow > 0
                        ? ` + 地下 ${activeWorkshop.floorsBelow} 层`
                        : ""}{" "}
                      / {activeWorkshop.heightMeters}m
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-ink/60">单层参考面积</dt>
                    <dd className="mt-1 font-semibold text-slate-ink tabular-nums">
                      约 {activeWorkshop.perFloorArea.toLocaleString("zh-CN")} ㎡/层
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 space-y-2 text-sm">
                  <p>
                    <span className="font-semibold text-slate-ink">分割方式：</span>
                    <span className="text-slate-ink/80">{activeWorkshop.splitMode}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-slate-ink">适配业态：</span>
                    <span className="text-slate-ink/80">{activeWorkshop.recommendedFor}</span>
                  </p>
                </div>

                <ul className="mt-4 space-y-2">
                  {activeWorkshop.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-ink/80"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-solar" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-ink/12 bg-stone/40 px-6 py-4 sm:px-7">
              <button
                type="button"
                onClick={() => onBookWorkshop(activeWorkshop)}
                className="inline-flex w-full items-center justify-center gap-2 bg-chili px-6 py-3.5 text-sm font-medium text-plaster transition-colors hover:bg-chili/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-ink"
              >
                <span>预约考察此栋厂房（{activeWorkshop.id}）</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
