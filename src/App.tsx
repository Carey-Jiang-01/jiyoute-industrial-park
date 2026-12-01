import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { LocationCluster } from "./components/LocationCluster";
import { WorkshopSelector } from "./components/WorkshopSelector";
import { GreenValue } from "./components/GreenValue";
import { GalleryTimeline } from "./components/GalleryTimeline";
import { BookingContact } from "./components/BookingContact";
import { FloatingDock } from "./components/FloatingDock";
import { Footer } from "./components/Footer";
import type { WorkshopUnit } from "./data/parkData";

export default function App() {
  const [selectedWorkshopId, setSelectedWorkshopId] = useState("12#");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleBookWorkshop = (workshop: WorkshopUnit) => {
    setSelectedWorkshopId(workshop.id);
    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    showToast(`已为您带入 ${workshop.id} 厂房至预约考察表单`);
  };

  return (
    <div className="min-h-screen bg-plaster text-slate-ink">
      <Header />
      <main>
        <Hero />
        <LocationCluster />
        <WorkshopSelector
          selectedId={selectedWorkshopId}
          onSelectWorkshop={(w) => setSelectedWorkshopId(w.id)}
          onBookWorkshop={handleBookWorkshop}
        />
        <GreenValue />
        <GalleryTimeline />
        <BookingContact
          selectedWorkshopId={selectedWorkshopId}
          onNotify={showToast}
        />
      </main>
      <Footer />
      <FloatingDock onNotify={showToast} />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 left-1/2 z-50 -translate-x-1/2 border border-plaster/20 bg-slate-ink px-5 py-2.5 text-xs font-medium text-plaster shadow-lg md:bottom-8"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
