export default function StatsBar({ store }) {
  const { pet } = store.data;
  const items = [
    { icon:"😊", label:"开心", value:pet.happiness },
    { icon:"🍔", label:"饱腹", value:pet.hunger },
    { icon:"❤️", label:"健康", value:pet.health },
    { icon:"⚡", label:"精力", value:pet.energy },
  ];
  return (
    <div className="stats-container">
      {items.map(item => {
        const level = item.value >= 70 ? "good" : item.value >= 35 ? "warn" : "bad";
        return (
          <div className="stat-card" key={item.label}>
            <div className="stat-icon">{item.icon}</div>
            <div className="stat-label">{item.label}</div>
            <div className="stat-value">{item.value}</div>
            <div className="stat-bar">
              <div className={`stat-fill ${level}`} style={{width:`${item.value}%`}}/>
            </div>
          </div>
        );
      })}
    </div>
  );
}