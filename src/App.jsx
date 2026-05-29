import { useState } from "react";
import { usePetStore } from "./hooks/usePetStore";
import PetDisplay from "./components/PetDisplay";
import CheckInButton from "./components/CheckInButton";
import StatsBar from "./components/StatsBar";
import PetActions from "./components/PetActions";
import DailyQuests from "./components/DailyQuests";
import Shop from "./components/Shop";
import MiniGame from "./components/MiniGame";
import Calendar from "./components/Calendar";
import Achievements from "./components/Achievements";
import Friends from "./components/Friends";
import BottomNav from "./components/BottomNav";
import "./App.css";

export default function App() {
  const store = usePetStore();
  const [tab, setTab] = useState("home");

  return (
    <div className="app">
      <header className="app-header">
        <h1><span className="logo-icon">🐾</span>团团宠物</h1>
        <div className="header-right">
          <span className="coins-badge">🪙 {store.data.coins}</span>
          <span className="streak-badge">🔥 {store.data.checkIns.streak}天</span>
        </div>
      </header>

      {tab === "home" && (
        <main className="tab-content">
          <StatsBar store={store} />
          <PetDisplay store={store} />
          <div className="action-row">
            <CheckInButton store={store} />
          </div>
          <PetActions store={store} />
          <DailyQuests store={store} />
        </main>
      )}

      {tab === "shop" && <Shop store={store} />}
      {tab === "game" && <MiniGame store={store} />}
      {tab === "calendar" && <Calendar store={store} />}
      {tab === "achievements" && <Achievements store={store} />}
      {tab === "friends" && <Friends store={store} />}

      <BottomNav tab={tab} setTab={setTab} />

      {/* Toast */}
      {store.toast && <div className="toast">{store.toast}</div>}

      {/* Evolution Overlay */}
      {store.showEvolution && store.evolvedStage && (
        <div className="evolution-overlay" onClick={store.closeEvolution}>
          <div className="evolution-card" onClick={e => e.stopPropagation()}>
            <div className="evolution-stars">✨🌟✨</div>
            <div className="evolution-emoji">{store.evolvedStage.emoji}</div>
            <h2>进化成功！</h2>
            <p className="evolution-name">{store.evolvedStage.name}</p>
            <p className="evolution-hint">你的宠物变得更厉害了！</p>
            <button className="btn btn-primary" onClick={store.closeEvolution}>太棒了！</button>
          </div>
        </div>
      )}
    </div>
  );
}