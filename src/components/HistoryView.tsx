import { formatDate } from "../lib/format";
import { findMain } from "../lib/planner";
import type { AppState } from "../types";

type FoodDataSlice = Pick<AppState, "mains" | "carbs" | "sides">;

export function HistoryView({
  data,
  history,
  onRestore,
}: {
  data: FoodDataSlice;
  history: AppState["history"];
  onRestore: (weekId: string) => void;
}) {
  if (history.length === 0) {
    return <div className="empty-state">Geçmiş menü henüz yok. Her yeni çekilişte önceki hafta burada kalır.</div>;
  }

  return (
    <div className="history-list">
      {history.map((week) => (
        <article className="history-card" key={week.id}>
          <div className="section-heading compact">
            <div>
              <h3>{formatDate(week.createdAt)}</h3>
              <p>{week.days.map((day) => findMain(data, day.mainId)?.name).filter(Boolean).slice(0, 3).join(", ")}</p>
            </div>
            <button className="ghost-button" type="button" onClick={() => onRestore(week.id)}>
              Geri Al
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
