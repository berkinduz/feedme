import type { AppState, FoodData, MainDish, PlannedDay, Season, SimpleFood, WeekMenu } from "../types";

const DAYS = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma"];

export function getCurrentSeason(date = new Date()): Season {
  const month = date.getMonth() + 1;
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";
  if (month === 12 || month <= 2) return "winter";
  return "spring";
}

export function makeWeekMenu(data: FoodData, existingHistory: WeekMenu[] = []): WeekMenu {
  const season = getCurrentSeason();
  const mains = rankForSeason(data.mains.filter((item) => item.active), season);
  const carbs = rankForSeason(data.carbs.filter((item) => item.active), season);
  const sides = rankForSeason(data.sides.filter((item) => item.active), season);

  if (mains.length < 5 || sides.length < 5) {
    throw new Error("Menü çekmek için en az 5 aktif ana yemek ve 5 aktif yan ürün gerekiyor.");
  }

  const usedMainIds = new Set<string>();
  const usedSideIds = new Set<string>();
  const carbCounts = new Map<string, number>();
  const proteinCounts = new Map<string, number>();
  let meatCount = 0;
  let legumeCount = 0;
  let longPrepCount = 0;
  const days: PlannedDay[] = [];

  for (let index = 0; index < DAYS.length; index += 1) {
    const remainingSlots = DAYS.length - index;
    const canBatch = remainingSlots >= 2;
    const main = pickMain(mains, {
      usedMainIds,
      proteinCounts,
      meatCount,
      legumeCount,
      longPrepCount,
      preferTwoDay: canBatch && days.length > 0 && Math.random() < 0.28,
    });
    const batchLength = canBatch && main.twoDay && Math.random() < 0.34 ? 2 : 1;
    const batchId = batchLength === 2 ? makeId("batch") : undefined;
    const carb = main.needsCarb ? pickCarb(carbs, carbCounts) : undefined;

    for (let offset = 0; offset < batchLength && index < DAYS.length; offset += 1, index += 1) {
      const side = pickSide(sides, usedSideIds);
      days.push({
        day: DAYS[index],
        mainId: main.id,
        carbId: carb?.id,
        sideId: side.id,
        batchId,
      });
    }

    index -= 1;
    usedMainIds.add(main.id);
    proteinCounts.set(main.protein, (proteinCounts.get(main.protein) ?? 0) + batchLength);
    if (main.protein === "et") meatCount += batchLength;
    if (main.protein === "bakliyat") legumeCount += batchLength;
    if (main.prep === "long") longPrepCount += batchLength;
  }

  return {
    id: makeId("week"),
    createdAt: new Date().toISOString(),
    label: `Hafta ${existingHistory.length + 1}`,
    days,
  };
}

function pickMain(
  mains: MainDish[],
  context: {
    usedMainIds: Set<string>;
    proteinCounts: Map<string, number>;
    meatCount: number;
    legumeCount: number;
    longPrepCount: number;
    preferTwoDay: boolean;
  },
) {
  const candidates = mains.filter((main) => {
    if (context.usedMainIds.has(main.id)) return false;
    if ((context.proteinCounts.get(main.protein) ?? 0) >= 2) return false;
    if (main.protein === "et" && context.meatCount >= 1) return false;
    if (main.protein === "bakliyat" && context.legumeCount >= 1) return false;
    if (main.prep === "long" && context.longPrepCount >= 1) return false;
    return true;
  });

  const pool = candidates.length > 0 ? candidates : mains.filter((main) => !context.usedMainIds.has(main.id));
  const preferred = context.preferTwoDay ? pool.filter((main) => main.twoDay) : pool;
  return pickRandom(preferred.length > 0 ? preferred : pool);
}

function pickCarb(carbs: SimpleFood[], carbCounts: Map<string, number>) {
  const fresh = carbs.filter((carb) => (carbCounts.get(carb.id) ?? 0) < 2);
  const carb = pickRandom(fresh.length > 0 ? fresh : carbs);
  carbCounts.set(carb.id, (carbCounts.get(carb.id) ?? 0) + 1);
  return carb;
}

function pickSide(sides: SimpleFood[], usedSideIds: Set<string>) {
  const fresh = sides.filter((side) => !usedSideIds.has(side.id));
  const side = pickRandom(fresh.length > 0 ? fresh : sides);
  usedSideIds.add(side.id);
  return side;
}

function rankForSeason<T extends { season: Season }>(items: T[], season: Season): T[] {
  const weighted = items.flatMap((item) => {
    if (item.season === season) return [item, item, item];
    if (item.season === "all") return [item, item];
    return [item];
  });
  return shuffle(weighted);
}

export function makeInitialState(seedData: FoodData): AppState {
  return {
    ...seedData,
    history: [],
  };
}

export function getWeekIngredients(week: WeekMenu | undefined, data: FoodData) {
  if (!week) return [];
  const counts = new Map<string, number>();
  for (const day of week.days) {
    const main = data.mains.find((item) => item.id === day.mainId);
    const carb = data.carbs.find((item) => item.id === day.carbId);
    const side = data.sides.find((item) => item.id === day.sideId);
    for (const ingredient of main?.ingredients ?? []) {
      counts.set(ingredient, (counts.get(ingredient) ?? 0) + 1);
    }
    if (carb) counts.set(carb.name, (counts.get(carb.name) ?? 0) + 1);
    if (side) counts.set(side.name, (counts.get(side.name) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0], "tr"));
}

export function findMain(data: FoodData, id: string) {
  return data.mains.find((item) => item.id === id);
}

export function findSimple(items: SimpleFood[], id: string | undefined) {
  return id ? items.find((item) => item.id === id) : undefined;
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

export function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
