import { Copy } from "lucide-react";
import { getWeekIngredients } from "../lib/planner";
import type { AppState } from "../types";

type FoodDataSlice = Pick<AppState, "mains" | "carbs" | "sides">;

export function ShoppingView({
  data,
  week,
  onToast,
}: {
  data: FoodDataSlice;
  week: AppState["currentWeek"];
  onToast: (message: string) => void;
}) {
  const ingredients = getWeekIngredients(week, data);
  const text = ingredients.map(([name, count]) => `${count > 1 ? `${count}x ` : ""}${name}`).join("\n");

  function copy() {
    if (!text) return;
    void navigator.clipboard.writeText(text);
    onToast("Alışveriş listesi kopyalandı.");
  }

  if (!week) {
    return <div className="empty-state">Alışveriş listesi için önce hafta çek.</div>;
  }

  return (
    <div className="stack">
      <div className="section-heading">
        <div>
          <h2>Alışveriş Listesi</h2>
          <p>Malzemeler tariflerden ve seçilen yanlardan toplandı.</p>
        </div>
        <button className="ghost-button" type="button" onClick={copy}>
          <Copy />
          Kopyala
        </button>
      </div>
      <div className="shopping-list">
        {ingredients.map(([name, count]) => (
          <div className="shopping-row" key={name}>
            <span>{name}</span>
            <strong>{count > 1 ? `${count}x` : ""}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
