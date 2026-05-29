import { useState } from "react";

export default function CheckInButton({ store }) {
  const [reward, setReward] = useState(null);

  const handleCheckIn = () => {
    if (store.hasCheckedIn) return;
    const result = store.checkIn();
    if (!result.alreadyCheckedIn) {
      setReward(result);
      setTimeout(() => setReward(null), 3000);
    }
  };

  return (
    <div className="checkin-wrapper">
      <button
        className={`btn btn-primary checkin-btn ${store.hasCheckedIn ? "checked" : ""}`}
        onClick={handleCheckIn}
        disabled={store.hasCheckedIn}
      >
        {store.hasCheckedIn ? "✅ 今日已签到" : "📝 每日签到"}
      </button>
      {reward && (
        <div className="checkin-reward">
          +{reward.reward}🪙 +{reward.xpGain}EXP 🔥连续{reward.streak}天
        </div>
      )}
    </div>
  );
}