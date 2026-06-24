import { Trash2 } from "lucide-react";
import { labels } from "../constants";
import type { EditorKind, MainDish, SimpleFood } from "../types";

export function FoodCard({
  editorKind,
  item,
  onDelete,
  onToggle,
}: {
  editorKind: EditorKind;
  item: MainDish | SimpleFood;
  onDelete: () => void;
  onToggle: () => void;
}) {
  const main = editorKind === "mains" ? (item as MainDish) : undefined;

  return (
    <article className={`food-card ${item.active ? "" : "disabled"}`}>
      <div className="food-card-top">
        <div>
          <h3>{item.name}</h3>
          <p className="muted">
            {labels.season[item.season]} · {labels.budget[item.budget]}
            {main ? ` · ${labels.protein[main.protein]} · ${main.cuisine}` : ""}
          </p>
        </div>
        <label className="switch" title={item.active ? "Aktif" : "Pasif"}>
          <input checked={item.active} onChange={onToggle} type="checkbox" />
          <span />
        </label>
      </div>
      {main ? (
        <p className="muted">
          {labels.service[main.service]} · {labels.prep[main.prep]} hazırlık · {main.twoDay ? "2 güne uygun" : "tek gün"}
        </p>
      ) : null}
      <button className="danger-button" type="button" onClick={onDelete}>
        <Trash2 />
        Sil
      </button>
    </article>
  );
}
