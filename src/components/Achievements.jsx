const ALL = [
  { id:"first", name:"初次签到", desc:"完成第一次签到", icon:"🎉" },
  { id:"streak3", name:"三日之约", desc:"连续签到3天", icon:"🔥" },
  { id:"streak7", name:"一周达人", desc:"连续签到7天", icon:"⭐" },
  { id:"streak30", name:"月度之星", desc:"连续签到30天", icon:"👑" },
  { id:"total50", name:"半百里程", desc:"累计签到50天", icon:"🏆" },
  { id:"total100", name:"百日坚持", desc:"累计签到100天", icon:"💎" },
  { id:"level5", name:"初出茅庐", desc:"宠物达到5级", icon:"🌱" },
  { id:"level10", name:"小有所成", desc:"宠物达到10级", icon:"🌿" },
  { id:"level30", name:"大师风范", desc:"宠物达到30级", icon:"🌟" },
  { id:"shop5", name:"购物达人", desc:"购买5次商品", icon:"🛍️" },
  { id:"game10", name:"游戏高手", desc:"小游戏累计抓50只", icon:"🎯" },
  { id:"rich100", name:"小富翁", desc:"拥有100金币", icon:"💰" },
];

export default function Achievements({ store }) {
  const unlocked = store.data.achievements;

  return (
    <div className="achievements-container">
      <h2>🏅 成就徽章 ({unlocked.length}/{ALL.length})</h2>
      {ALL.map(ach => {
        const found = unlocked.find(u=>u.id===ach.id);
        return (
          <div key={ach.id} className={`achievement-card ${!found?"locked":""}`}>
            <div className="achievement-icon">{found?ach.icon:"🔒"}</div>
            <div className="achievement-info">
              <div className="achievement-name">{ach.name}</div>
              <div className="achievement-desc">{ach.desc}</div>
              {found && <div className="achievement-date">解锁于 {found.unlockedAt}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}