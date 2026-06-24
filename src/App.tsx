import { useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { type TabId } from "./constants";
import { seedData } from "./data/seed";
import { usePersistentAppState } from "./hooks/usePersistentAppState";
import { makeWeekMenu } from "./lib/planner";
import type { AppState, EditorKind, MainDish, SimpleFood } from "./types";
import { BottomNav } from "./components/BottomNav";
import { DrawScreen } from "./components/DrawScreen";
import { FoodsView } from "./components/FoodsView";
import { HistoryView } from "./components/HistoryView";
import { Panel } from "./components/Panel";
import { ShoppingView } from "./components/ShoppingView";
import { WeekView } from "./components/WeekView";

export function App() {
  const [state, setState] = usePersistentAppState();
  const [activeTab, setActiveTab] = useState<TabId>("week");
  const [editorKind, setEditorKind] = useState<EditorKind>("mains");
  const [showDrawScreen, setShowDrawScreen] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isSettlingDraw, setIsSettlingDraw] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const data = useMemo(
    () => ({ mains: state.mains, carbs: state.carbs, sides: state.sides }),
    [state.mains, state.carbs, state.sides],
  );
  const activeCounts = {
    mains: state.mains.filter((item) => item.active).length,
    carbs: state.carbs.filter((item) => item.active).length,
    sides: state.sides.filter((item) => item.active).length,
  };

  function drawWeek() {
    try {
      const nextHistory = state.currentWeek ? [state.currentWeek, ...state.history].slice(0, 12) : state.history;
      const currentWeek = makeWeekMenu(data, nextHistory);
      setState((current) => ({ ...current, currentWeek, history: nextHistory }));
      setActiveTab("week");
      setToast("Hafta çekildi.");
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Menü çekilemedi.");
    }
  }

  function startDraw() {
    setActiveTab("week");
    setShowDrawScreen(true);
    setIsDrawing(true);
    window.setTimeout(() => {
      drawWeek();
      setIsDrawing(false);
      setIsSettlingDraw(true);
      window.setTimeout(() => {
        setIsSettlingDraw(false);
        setShowDrawScreen(false);
      }, 520);
    }, 1500);
  }

  function openDrawScreen() {
    setActiveTab("week");
    setShowDrawScreen(true);
  }

  function redrawDay(dayIndex: number) {
    try {
      const fresh = makeWeekMenu(data, state.history);
      setState((current) => {
        if (!current.currentWeek) return current;
        const days = [...current.currentWeek.days];
        days[dayIndex] = fresh.days[dayIndex];
        return { ...current, currentWeek: { ...current.currentWeek, days } };
      });
      setToast("Gün yenilendi.");
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Gün yenilenemedi.");
    }
  }

  function toggleFood(kind: EditorKind, id: string) {
    setState((current) => ({
      ...current,
      [kind]: current[kind].map((item) => (item.id === id ? { ...item, active: !item.active } : item)),
    }));
  }

  function deleteFood(kind: EditorKind, id: string) {
    setState((current) => ({
      ...current,
      [kind]: current[kind].filter((item) => item.id !== id),
    }));
    setToast("Listeden çıkarıldı.");
  }

  function resetFoodData() {
    setState((current) => ({ ...current, ...seedData }));
    setToast("Yemek havuzu sıfırlandı.");
  }

  function addFood(kind: EditorKind, food: MainDish | SimpleFood) {
    setState((current) => ({
      ...current,
      [kind]: [food, ...current[kind]],
    }));
    setToast("Yemek eklendi.");
  }

  function restoreWeek(weekId: string) {
    const week = state.history.find((item) => item.id === weekId);
    if (!week) return;
    setState((current) => ({
      ...current,
      currentWeek: week,
      history: current.currentWeek
        ? [current.currentWeek, ...current.history.filter((item) => item.id !== weekId)].slice(0, 12)
        : current.history.filter((item) => item.id !== weekId),
    }));
    setActiveTab("week");
    setToast("Geçmiş hafta geri getirildi.");
  }

  if (!state.currentWeek || showDrawScreen || isDrawing || isSettlingDraw) {
    return <DrawScreen isDrawing={isDrawing} isSettling={isSettlingDraw} onDraw={startDraw} />;
  }

  return (
    <main className="shell">
      <header className="topbar">
        <h1 className="brand-logo" aria-label="feedMe">
          feed<span>Me</span>
        </h1>
      </header>

      <AnimatePresence mode="wait">
        {activeTab === "week" && (
          <Panel key="week">
            <WeekView data={data} week={state.currentWeek} onDraw={drawWeek} onRedrawDay={redrawDay} />
          </Panel>
        )}
        {activeTab === "foods" && (
          <Panel key="foods">
            <FoodsView
              activeCounts={activeCounts}
              editorKind={editorKind}
              setEditorKind={setEditorKind}
              state={state}
              onAddFood={addFood}
              onDeleteFood={deleteFood}
              onReset={resetFoodData}
              onToggleFood={toggleFood}
            />
          </Panel>
        )}
        {activeTab === "list" && (
          <Panel key="list">
            <ShoppingView data={data} week={state.currentWeek} onToast={setToast} />
          </Panel>
        )}
        {activeTab === "history" && (
          <Panel key="history">
            <HistoryView data={data} history={state.history} onRestore={restoreWeek} />
          </Panel>
        )}
      </AnimatePresence>

      <BottomNav activeTab={activeTab} onDraw={openDrawScreen} onSelectTab={setActiveTab} />

      <div className={`toast ${toast ? "show" : ""}`}>{toast}</div>
    </main>
  );
}
