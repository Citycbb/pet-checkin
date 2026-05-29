const MOOD_EMOJIS = { happy: "✨", neutral: "💤", sad: "💧" };
const SKY_ELEMENTS = ["☁️","☀️","🌈","⭐","🌸"];

export default function PetDisplay({ store }) {
  const { pet } = store.data;
  const { stage, nextStage, xpProgress } = store;
  const animClass = pet.mood === "happy" ? "float" : pet.mood === "sad" ? "shake" : "float";

  return (
    <div className="pet-container">
      <div className="pet-sky">
        {SKY_ELEMENTS.map((e,i)=><span key={i}>{e}</span>)}
      </div>
      <div className="pet-info-row">
        <span className="pet-stage-badge">{stage.emoji} {stage.name}</span>
        <span className="pet-level-badge">⭐ Lv.{pet.level}</span>
      </div>
      <div className="pet-emoji" style={{animation:`${animClass} 3s ease-in-out infinite`}}>
        {stage.emoji}
      </div>
      {store.accessoryItem && (
        <div className="pet-accessory">{store.accessoryItem.icon}</div>
      )}
      <div className="pet-mood">{MOOD_EMOJIS[pet.mood]}</div>
      <div className="pet-name">{pet.name}</div>
      <div className="pet-progress">
        <div className="pet-progress-label">
          {nextStage
            ? `距 ${nextStage.emoji}${nextStage.name} Lv.${nextStage.minLevel} 还需升级`
            : "已达最高形态！"}
        </div>
        <div className="pet-progress-bar">
          <div className="pet-progress-fill" style={{width:`${xpProgress}%`}}/>
        </div>
        <div style={{fontSize:"0.65rem",color:"#a8a29e",marginTop:2}}>
          EXP {pet.xp}/{pet.level * 50 + 50}
        </div>
      </div>
    </div>
  );
}