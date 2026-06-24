import { ChefHat, Shuffle } from "lucide-react";
import { weekStickerImages } from "../assets/images";
import { findMain, findSimple } from "../lib/planner";
import type { AppState } from "../types";

type FoodDataSlice = Pick<AppState, "mains" | "carbs" | "sides">;

export function WeekView({
  data,
  week,
  onDraw,
  onRedrawDay,
}: {
  data: FoodDataSlice;
  week: AppState["currentWeek"];
  onDraw: () => void;
  onRedrawDay: (dayIndex: number) => void;
}) {
  if (!week) {
    return (
      <div className="empty-state">
        <ChefHat />
        <h2>Henüz menü yok</h2>
        <p>Pazar hissini simüle etmek için haftayı çek.</p>
        <button className="primary-button" type="button" onClick={onDraw}>
          <Shuffle />
          İlk Haftayı Çek
        </button>
      </div>
    );
  }

  return (
    <div className="week-view">
      <div className="week-grid">
        {week.days.map((day, index) => {
          const main = findMain(data, day.mainId);
          const carb = findSimple(data.carbs, day.carbId);
          const side = findSimple(data.sides, day.sideId);
          if (!main || !side) return null;

          return (
            <article
              aria-label={`${day.day} menüsünü yeniden çek`}
              className="day-card"
              key={`${day.day}-${index}`}
              onClick={() => onRedrawDay(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onRedrawDay(index);
                }
              }}
              role="button"
              tabIndex={0}
            >
              <img className="day-sticker" src={weekStickerImages[index % weekStickerImages.length]} alt="" />
              <div className="day-top">
                <span className="day-name">{day.day}</span>
              </div>
              <div className="daily-foods">
                <div className="meal-cell main-cell">
                  <strong>Ana öğün</strong>
                  <span>{main.name}</span>
                  {carb ? <small>{carb.name}</small> : null}
                </div>
                <div className="meal-cell side-cell">
                  <strong>Yan</strong>
                  <span>{side.name}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
