import { useState } from "react";
import { Phone, MessageSquare, CalendarCheck, X } from "lucide-react";
import { PARK_META } from "../data/parkData";

interface FloatingDockProps {
  onNotify: (msg: string) => void;
}

export function FloatingDock({ onNotify }: FloatingDockProps) {
  const [wechatOpen, setWechatOpen] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PARK_META.hotlineCopyValue);
      onNotify(`已复制招商热线：${PARK_META.hotlineCopyValue}`);
    } catch {
      onNotify(`招商热线：${PARK_META.hotlineCopyValue}`);
    }
  };

  return (
    <>
      {/* Desktop right-side floating dock */}
      <aside
        aria-label="快捷招商咨询"
        className="fixed right-5 bottom-8 z-30 hidden flex-col border border-slate-ink/20 bg-plaster shadow-lg md:flex"
      >
        <button
          type="button"
          onClick={handleCopyPhone}
          className="flex flex-col items-center gap-1 border-b border-slate-ink/12 px-3.5 py-3 text-xs font-medium text-slate-ink transition-colors hover:bg-stone"
        >
          <Phone className="h-4 w-4 text-chili" />
          <span>复制电话</span>
        </button>
        <button
          type="button"
          onClick={() => setWechatOpen(true)}
          className="flex flex-col items-center gap-1 border-b border-slate-ink/12 px-3.5 py-3 text-xs font-medium text-slate-ink transition-colors hover:bg-stone"
        >
          <MessageSquare className="h-4 w-4 text-solar" />
          <span>微信咨询</span>
        </button>
        <a
          href="#contact"
          className="flex flex-col items-center gap-1 bg-chili px-3.5 py-3 text-xs font-medium text-plaster transition-colors hover:bg-chili/90"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>预约考察</span>
        </a>
      </aside>

      {/* Mobile sticky bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-slate-ink/20 bg-plaster md:hidden">
        <button
          type="button"
          onClick={handleCopyPhone}
          className="flex items-center justify-center gap-1.5 border-r border-slate-ink/12 py-3 text-xs font-medium text-slate-ink"
        >
          <Phone className="h-4 w-4 text-chili" />
          <span>复制热线</span>
        </button>
        <button
          type="button"
          onClick={() => setWechatOpen(true)}
          className="flex items-center justify-center gap-1.5 border-r border-slate-ink/12 py-3 text-xs font-medium text-slate-ink"
        >
          <MessageSquare className="h-4 w-4 text-solar" />
          <span>微信咨询</span>
        </button>
        <a
          href="#contact"
          className="flex items-center justify-center gap-1.5 bg-chili py-3 text-xs font-medium text-plaster"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>预约考察</span>
        </a>
      </div>

      {/* WeChat Consultation Modal */}
      {wechatOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-ink/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wechat-modal-title"
        >
          <div className="w-full max-w-sm border border-slate-ink/20 bg-plaster p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-ink/12 pb-3">
              <h3
                id="wechat-modal-title"
                className="font-serif text-lg font-bold text-slate-ink"
              >
                添加招商顾问微信
              </h3>
              <button
                type="button"
                onClick={() => setWechatOpen(false)}
                className="p-1 text-slate-ink/70 hover:text-slate-ink"
                aria-label="关闭弹窗"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 flex flex-col items-center text-center">
              <div className="flex h-44 w-44 items-center justify-center border border-dashed border-slate-ink/35 bg-stone/60 p-4 text-xs leading-relaxed text-slate-ink/70">
                招商微信二维码待替换
                <br />
                （可放入正式企微二维码图片）
              </div>
              <p className="mt-4 text-sm font-medium text-slate-ink">
                {PARK_META.brandName}招商部
              </p>
              <p className="mt-1 text-xs text-slate-ink/65">
                工作日 08:30 – 18:00 实时响应厂房报价与考察路线对接
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
