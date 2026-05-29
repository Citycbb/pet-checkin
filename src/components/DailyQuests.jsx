import { DAILY_QUESTS } from "../utils/storage";

export default function DailyQuests({ store }) {
  const completed = store.data.quests.daily;
  const doneCount = Object.values(completed).filter(v => v >= 1).length;

  return (
    <div className="quests-container">
      <div className="section-title">
        📋 每日任务 <span style={{fontSize:"0.75rem",color:"#f59e0b"}}>{doneCount}/{DAILY_QUESTS.length}</span>
      </div>
      {DAILY_QUESTS.map(q => {
        const isDone = completed[q.id] >= q.target;
        return (
          <div key={q.id} className={`quest-card ${isDone ? "done" : ""}`}>
            <span className="quest-icon">{q.icon}</span>
            <span className="quest-desc">{q.desc}</span>
            <span className="quest-reward">+{q.reward}🪙</span>
            {isDone && <span className="quest-check">✅</span>}
          </div>
        );
      })}
    </div>
  );
}