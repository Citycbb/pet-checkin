const ACTIONS = [
  { key:"feed", icon:"🍖", label:"喂食", fn:"feed", doneFn:"hasFed" },
  { key:"play", icon:"🎾", label:"玩耍", fn:"play", doneFn:"hasPlayed" },
  { key:"clean", icon:"🛁", label:"清洁", fn:"clean", doneFn:"hasCleaned" },
];

export default function PetActions({ store }) {
  return (
    <div className="actions-container">
      {ACTIONS.map(action => {
        const done = store[action.doneFn];
        return (
          <button
            key={action.key}
            className={`action-btn ${done ? "done" : ""}`}
            onClick={() => store[action.fn]()}
            disabled={done}
          >
            <span className="action-icon">{action.icon}</span>
            <span className="action-label">{done ? "已完成" : action.label}</span>
          </button>
        );
      })}
    </div>
  );
}