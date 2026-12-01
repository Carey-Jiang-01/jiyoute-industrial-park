import { useEffect, useState, type FormEvent } from "react";
import { MapPin, Phone, Building, CheckCircle2, Copy } from "lucide-react";
import { PARK_META, WORKSHOPS } from "../data/parkData";

interface BookingContactProps {
  selectedWorkshopId: string;
  onNotify: (msg: string) => void;
}

export function BookingContact({
  selectedWorkshopId,
  onNotify,
}: BookingContactProps) {
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [tenantType, setTenantType] = useState("本土调味品企业扩产");
  const [workshopPref, setWorkshopPref] = useState(
    selectedWorkshopId || "12#"
  );
  const [areaNeed, setAreaNeed] = useState("2,000–7,600㎡（多层或整栋）");
  const [visitDate, setVisitDate] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    workshop: string;
    area: string;
  } | null>(null);

  useEffect(() => {
    if (selectedWorkshopId) {
      setWorkshopPref(selectedWorkshopId);
    }
  }, [selectedWorkshopId]);

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify(`已复制${label}：${text}`);
    } catch {
      onNotify(`${label}：${text}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim()) {
      setErrorMsg("请填写联系人姓名");
      return;
    }
    if (!/^1[3-9]\d{9}$/.test(phone.trim())) {
      setErrorMsg("请输入有效的 11 位手机号码，方便招商顾问联系");
      return;
    }
    setErrorMsg("");
    setSubmittedRecord({
      name: contactName.trim(),
      workshop: workshopPref,
      area: areaNeed,
    });
    onNotify("预约考察意向已提交，招商顾问将尽快联系您");
  };

  return (
    <section id="contact" className="bg-stone/70 py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Park contact & developer info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-chili">招商预约与实地考察</p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-snug text-slate-ink sm:text-4xl">
              预约园区实地考察，
              <br />
              获取厂房平面图与租赁报价
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-ink/80">
              一期 2#-5#、9#-12# 共 8 栋标准与大跨度车间现已全面开放意向登记，支持提前锁定楼层与工艺荷载预留。
            </p>

            <div className="mt-8 space-y-5 border-t border-slate-ink/15 pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-chili" />
                <div>
                  <div className="text-xs font-semibold text-slate-ink/60">
                    项目地址
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-ink">
                    {PARK_META.address}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy(PARK_META.address, "园区地址")}
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-chili hover:underline"
                  >
                    <Copy className="h-3.5 w-3.5" /> 复制导航地址
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-chili" />
                <div>
                  <div className="text-xs font-semibold text-slate-ink/60">
                    招商咨询热线
                  </div>
                  <p className="mt-1 font-serif text-lg font-bold text-slate-ink tabular-nums">
                    {PARK_META.hotlineDisplay}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(PARK_META.hotlineCopyValue, "招商热线")
                    }
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-chili hover:underline"
                  >
                    <Copy className="h-3.5 w-3.5" /> 一键复制电话
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Building className="mt-0.5 h-5 w-5 shrink-0 text-chili" />
                <div>
                  <div className="text-xs font-semibold text-slate-ink/60">
                    投资建设单位
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-ink">
                    {PARK_META.developer}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-ink/70">
                    成立于 {PARK_META.establishedDate} · 注册资本{" "}
                    {PARK_META.registeredCapital}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive booking form */}
          <div className="border border-slate-ink/15 bg-plaster p-6 sm:p-9 lg:col-span-7">
            {submittedRecord ? (
              <div className="flex flex-col items-start justify-center py-10">
                <CheckCircle2 className="h-10 w-10 text-solar" />
                <h3 className="mt-4 font-serif text-2xl font-bold text-slate-ink">
                  预约考察登记成功
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-ink/80">
                  感谢 <span className="font-semibold text-slate-ink">{submittedRecord.name}</span>
                  ，系统已记录您的意向（目标楼栋：
                  <span className="font-semibold text-chili">
                    {submittedRecord.workshop}
                  </span>
                  ，需求面积：{submittedRecord.area}）。招商专员将在 1 个工作日内与您对接考察路线及楼栋报价单。
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="mt-6 border border-slate-ink/25 px-5 py-2.5 text-sm font-medium text-slate-ink hover:border-slate-ink"
                >
                  修改或重新提交意向
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-slate-ink/12 pb-4">
                  <h3 className="font-serif text-xl font-bold text-slate-ink">
                    填写企业入驻考察意向
                  </h3>
                  <p className="mt-1 text-xs text-slate-ink/65">
                    标记 * 为必填项，您也可先在上方「标准厂房」模块点选具体楼栋自动带入。
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="border-l-2 border-chili bg-chili/10 px-4 py-2.5 text-sm text-chili"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contactName"
                      className="block text-xs font-semibold text-slate-ink"
                    >
                      联系人姓名 *
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="例如：张先生"
                      className="mt-1.5 w-full border border-slate-ink/25 bg-white px-3.5 py-2.5 text-sm text-slate-ink focus:border-chili focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-slate-ink"
                    >
                      联系电话 *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="11 位手机号"
                      className="mt-1.5 w-full border border-slate-ink/25 bg-white px-3.5 py-2.5 text-sm text-slate-ink tabular-nums focus:border-chili focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-xs font-semibold text-slate-ink"
                    >
                      企业 / 商户名称
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="选填，如：xx食品有限公司"
                      className="mt-1.5 w-full border border-slate-ink/25 bg-white px-3.5 py-2.5 text-sm text-slate-ink focus:border-chili focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="tenantType"
                      className="block text-xs font-semibold text-slate-ink"
                    >
                      入驻类型
                    </label>
                    <select
                      id="tenantType"
                      value={tenantType}
                      onChange={(e) => setTenantType(e.target.value)}
                      className="mt-1.5 w-full border border-slate-ink/25 bg-white px-3.5 py-2.5 text-sm text-slate-ink focus:border-chili focus:outline-none"
                    >
                      <option value="本土调味品企业扩产">本土调味品企业扩产</option>
                      <option value="京津冀及外地项目转移">京津冀及外地项目转移</option>
                      <option value="小微加工主体规范入园">小微加工主体规范入园</option>
                      <option value="包装辅料/仓储物流配套">包装辅料/仓储物流配套</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="workshopPref"
                      className="block text-xs font-semibold text-slate-ink"
                    >
                      意向楼栋
                    </label>
                    <select
                      id="workshopPref"
                      value={workshopPref}
                      onChange={(e) => setWorkshopPref(e.target.value)}
                      className="mt-1.5 w-full border border-slate-ink/25 bg-white px-3.5 py-2.5 text-sm text-slate-ink focus:border-chili focus:outline-none"
                    >
                      {WORKSHOPS.map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.id}（{w.phase === "phase1" ? "一期" : "二期"} ·{" "}
                          {w.totalArea}㎡）
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="areaNeed"
                      className="block text-xs font-semibold text-slate-ink"
                    >
                      意向面积段
                    </label>
                    <select
                      id="areaNeed"
                      value={areaNeed}
                      onChange={(e) => setAreaNeed(e.target.value)}
                      className="mt-1.5 w-full border border-slate-ink/25 bg-white px-3.5 py-2.5 text-sm text-slate-ink focus:border-chili focus:outline-none"
                    >
                      <option value="500–2,000㎡（单层分割）">
                        500–2,000㎡（单层分割）
                      </option>
                      <option value="2,000–7,600㎡（多层或整栋）">
                        2,000–7,600㎡（多层或整栋）
                      </option>
                      <option value="7,600㎡+（12#大跨度/多栋）">
                        7,600㎡+（12#大跨度/多栋）
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="visitDate"
                      className="block text-xs font-semibold text-slate-ink"
                    >
                      计划考察日期
                    </label>
                    <input
                      id="visitDate"
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="mt-1.5 w-full border border-slate-ink/25 bg-white px-3.5 py-2.5 text-sm text-slate-ink focus:border-chili focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold text-slate-ink"
                  >
                    工艺或用电/排污特殊需求说明
                  </label>
                  <textarea
                    id="notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="选填：如需要预留天然气、冷库装卸平台、重型设备地面荷载等"
                    className="mt-1.5 w-full border border-slate-ink/25 bg-white px-3.5 py-2 text-sm text-slate-ink focus:border-chili focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-chili px-6 py-3.5 text-sm font-medium text-plaster transition-colors hover:bg-chili/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-ink"
                >
                  提交考察预约
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
