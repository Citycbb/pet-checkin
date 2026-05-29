const TABS = [
  { key:"home", icon:"🏠", label:"宠物" },
  { key:"shop", icon:"🛒", label:"商店" },
  { key:"game", icon:"🎮", label:"游戏" },
  { key:"calendar", icon:"📅", label:"签到" },
  { key:"friends", icon:"👥", label:"好友" },
];

export default function BottomNav({ tab, setTab }) {
  return (
    <nav className="bottom-nav">
      {TABS.map(t => (
        <button
          key={t.key}
          className={`nav-item ${tab===t.key?"active":""}`}
          onClick={()=>setTab(t.key)}
        >
          <span className="nav-icon">{t.icon}</span>
          <span className="nav-label">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}