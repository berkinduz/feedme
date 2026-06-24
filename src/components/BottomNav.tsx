import { BookOpen, CalendarDays, History, ShoppingBasket, Sparkles } from "lucide-react";
import type { TabId } from "../constants";

const items: { id: TabId; label: string; icon: typeof CalendarDays }[] = [
  { id: "week", label: "Menüm", icon: CalendarDays },
  { id: "foods", label: "Yemekler", icon: BookOpen },
  { id: "history", label: "Geçmiş", icon: History },
  { id: "list", label: "Liste", icon: ShoppingBasket },
];

export function BottomNav({
  activeTab,
  onDraw,
  onSelectTab,
}: {
  activeTab: TabId;
  onDraw: () => void;
  onSelectTab: (tab: TabId) => void;
}) {
  return (
    <nav className="bottom-nav" aria-label="Alt menü">
      {items.slice(0, 2).map((item) => {
        const Icon = item.icon;
        return (
          <button className={activeTab === item.id ? "active" : ""} key={item.id} type="button" onClick={() => onSelectTab(item.id)}>
            <Icon />
            <span>{item.label}</span>
          </button>
        );
      })}
      <button className="draw-nav-button" type="button" onClick={onDraw} aria-label="Çekiliş">
        <Sparkles />
      </button>
      {items.slice(2).map((item) => {
        const Icon = item.icon;
        return (
          <button className={activeTab === item.id ? "active" : ""} key={item.id} type="button" onClick={() => onSelectTab(item.id)}>
            <Icon />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
