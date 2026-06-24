export type Protein = "tavuk" | "hindi" | "et" | "bakliyat" | "yumurta" | "peynir" | "vejetaryen";

export type ServiceType = "cold" | "warm" | "both";

export type PrepTime = "short" | "medium" | "long";

export type Season = "all" | "summer" | "winter" | "spring" | "autumn";

export type Budget = "budget" | "medium";

export type MainDish = {
  id: string;
  name: string;
  cuisine: string;
  protein: Protein;
  service: ServiceType;
  prep: PrepTime;
  season: Season;
  budget: Budget;
  twoDay: boolean;
  needsCarb: boolean;
  active: boolean;
  ingredients: string[];
  recipe: string;
};

export type SimpleFood = {
  id: string;
  name: string;
  season: Season;
  budget: Budget;
  active: boolean;
};

export type FoodData = {
  mains: MainDish[];
  carbs: SimpleFood[];
  sides: SimpleFood[];
};

export type PlannedDay = {
  day: string;
  mainId: string;
  carbId?: string;
  sideId: string;
  batchId?: string;
};

export type WeekMenu = {
  id: string;
  createdAt: string;
  label: string;
  days: PlannedDay[];
};

export type AppState = FoodData & {
  currentWeek?: WeekMenu;
  history: WeekMenu[];
};

export type EditorKind = keyof FoodData;
