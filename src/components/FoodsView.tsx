import { RefreshCcw } from "lucide-react";
import { editorTabs } from "../constants";
import type { AppState, EditorKind, MainDish, SimpleFood } from "../types";
import { FoodCard } from "./FoodCard";
import { FoodForm } from "./FoodForm";

export function FoodsView({
  activeCounts,
  editorKind,
  setEditorKind,
  state,
  onAddFood,
  onDeleteFood,
  onReset,
  onToggleFood,
}: {
  activeCounts: Record<EditorKind, number>;
  editorKind: EditorKind;
  setEditorKind: (kind: EditorKind) => void;
  state: AppState;
  onAddFood: (kind: EditorKind, food: MainDish | SimpleFood) => void;
  onDeleteFood: (kind: EditorKind, id: string) => void;
  onReset: () => void;
  onToggleFood: (kind: EditorKind, id: string) => void;
}) {
  const items = state[editorKind];

  return (
    <div className="stack">
      <div className="section-heading">
        <div>
          <h2>Yemek Listesi</h2>
          <p>
            {activeCounts.mains} ana, {activeCounts.carbs} karbonhidrat, {activeCounts.sides} yan aktif.
          </p>
        </div>
        <button className="ghost-button" type="button" onClick={onReset}>
          <RefreshCcw />
          Sıfırla
        </button>
      </div>

      <div className="segmented">
        {editorTabs.map((tab) => (
          <button
            className={`segment ${editorKind === tab.id ? "active" : ""}`}
            key={tab.id}
            type="button"
            onClick={() => setEditorKind(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <FoodForm editorKind={editorKind} onAddFood={onAddFood} />

      <div className="food-list">
        {items.map((item) => (
          <FoodCard
            editorKind={editorKind}
            item={item}
            key={item.id}
            onDelete={() => onDeleteFood(editorKind, item.id)}
            onToggle={() => onToggleFood(editorKind, item.id)}
          />
        ))}
      </div>
    </div>
  );
}
