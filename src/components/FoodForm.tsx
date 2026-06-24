import { useState } from "react";
import { Plus } from "lucide-react";
import { labels } from "../constants";
import { makeId } from "../lib/planner";
import type { Budget, EditorKind, MainDish, PrepTime, Protein, Season, ServiceType, SimpleFood } from "../types";

export function FoodForm({
  editorKind,
  onAddFood,
}: {
  editorKind: EditorKind;
  onAddFood: (kind: EditorKind, food: MainDish | SimpleFood) => void;
}) {
  const [open, setOpen] = useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    if (!name) return;
    const base = {
      id: makeId(editorKind.slice(0, 1)),
      name,
      season: String(form.get("season")) as Season,
      budget: String(form.get("budget")) as Budget,
      active: true,
    };

    if (editorKind === "mains") {
      const ingredients = String(form.get("ingredients") ?? "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
      onAddFood(editorKind, {
        ...base,
        cuisine: String(form.get("cuisine") ?? "Global").trim() || "Global",
        protein: String(form.get("protein")) as Protein,
        service: String(form.get("service")) as ServiceType,
        prep: String(form.get("prep")) as PrepTime,
        twoDay: form.get("twoDay") === "on",
        needsCarb: form.get("needsCarb") === "on",
        ingredients,
        recipe: String(form.get("recipe") ?? "").trim() || "Kısa tarif daha sonra eklenecek.",
      });
    } else {
      onAddFood(editorKind, base);
    }

    event.currentTarget.reset();
    setOpen(false);
  }

  return (
    <div className="form-card">
      <button className="ghost-button full" type="button" onClick={() => setOpen((value) => !value)}>
        <Plus />
        {open ? "Ekleme Panelini Kapat" : "Yeni Öğe Ekle"}
      </button>
      {open ? (
        <form className="food-form" onSubmit={submit}>
          <label>
            <span>İsim</span>
            <input name="name" placeholder="Örn. Tavuklu pesto makarna salatası" required />
          </label>
          <div className="form-grid">
            <label>
              <span>Mevsim</span>
              <select name="season" defaultValue="all">
                {Object.entries(labels.season).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Bütçe</span>
              <select name="budget" defaultValue="budget">
                {Object.entries(labels.budget).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {editorKind === "mains" ? (
            <>
              <div className="form-grid">
                <label>
                  <span>Mutfak</span>
                  <input name="cuisine" defaultValue="Global" />
                </label>
                <label>
                  <span>Protein</span>
                  <select name="protein" defaultValue="tavuk">
                    {Object.entries(labels.protein).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Servis</span>
                  <select name="service" defaultValue="both">
                    {Object.entries(labels.service).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Hazırlama</span>
                  <select name="prep" defaultValue="medium">
                    {Object.entries(labels.prep).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="checks">
                <label>
                  <input name="twoDay" type="checkbox" defaultChecked />
                  2 güne uygun
                </label>
                <label>
                  <input name="needsCarb" type="checkbox" defaultChecked />
                  Karbonhidrat ekle
                </label>
              </div>
              <label>
                <span>Malzemeler</span>
                <textarea name="ingredients" rows={2} placeholder="Virgülle ayır: tavuk, kabak, bulgur" />
              </label>
              <label>
                <span>Kısa tarif</span>
                <textarea name="recipe" rows={2} placeholder="Kapta taşımaya uygun kısa not" />
              </label>
            </>
          ) : null}
          <button className="primary-button" type="submit">
            <Plus />
            Kaydet
          </button>
        </form>
      ) : null}
    </div>
  );
}
