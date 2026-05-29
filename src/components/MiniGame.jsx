import { useState, useEffect, useRef } from "react";
import { saveData } from "../utils/storage";

const EMOJIS = ["🐶","🐱","🐰","🐼","🐨","🦊","🐸","🐵","🐯","🐮"];

export default function MiniGame({ store }) {
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [emoji, setEmoji] = useState(EMOJIS[0]);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [bestScore, setBestScore] = useState(() =>
    parseInt(localStorage.getItem("pet-game-best") || "0")
  );
  const [earned, setEarned] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (playing && timeLeft > 0) {
      timerRef.current = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timerRef.current);
    }
    if (timeLeft === 0 && playing) endGame();
  }, [playing, timeLeft]);

  const start = () => {
    setPlaying(true); setScore(0); setTimeLeft(15); setEarned(0);
    spawnEmoji();
  };

  const spawnEmoji = () => {
    setEmoji(EMOJIS[Math.floor(Math.random() * EMOJIS.length)]);
    setPos({ x: Math.random() * 75 + 5, y: Math.random() * 60 + 15 });
  };

  const tap = () => {
    if (!playing) return;
    setScore(s => s + 1);
    spawnEmoji();
  };

  const endGame = () => {
    setPlaying(false);
    clearInterval(timerRef.current);
    const coins = Math.floor(score / 2);
    if (score > bestScore) {
      setBestScore(score);
      localStorage.setItem("pet-game-best", score.toString());
    }
    if (coins > 0) {
      setEarned(coins);
      const updated = { ...store.data, coins: store.data.coins + coins };
      saveData(updated);
      setTimeout(() => window.location.reload(), 2000);
    }
  };

  return (
    <div className="game-container">
      <h2 style={{marginBottom:8}}>🎯 抓住小动物</h2>
      <p style={{fontSize:"0.82rem",color:"#78716c",marginBottom:12}}>
        限时15秒，疯狂点击抓住它们！
      </p>

      {playing && (
        <div style={{marginBottom:10,fontSize:"1rem",fontWeight:700}}>
          ⏱️ {timeLeft}s &nbsp;|&nbsp; 🎯 {score}只 &nbsp;|&nbsp; 🏆 最高{bestScore}只
        </div>
      )}

      {!playing && earned > 0 && (
        <div style={{marginBottom:10,fontSize:"1rem",fontWeight:700,color:"#22c55e"}}>
          🎉 获得 🪙 {earned}！
        </div>
      )}

      <div className="game-area" onClick={tap} style={{position:"relative"}}>
        {playing ? (
          <div style={{
            position:"absolute", left:`${pos.x}%`, top:`${pos.y}%`,
            transform:"translate(-50%,-50%)", fontSize:"3.5rem",
            transition: "all 0.12s", pointerEvents:"none"
          }}>
            {emoji}
          </div>
        ) : (
          <>
            <div style={{fontSize:"4rem"}}>🎮</div>
            <div className="game-hint">
              {bestScore > 0 ? `最高记录: ${bestScore}只` : "点击开始游戏"}
            </div>
          </>
        )}
      </div>

      <button className="btn btn-primary game-start-btn" onClick={start} disabled={playing}>
        {playing ? `游戏中... ${timeLeft}s` : earned > 0 ? "再来一局" : "开始游戏"}
      </button>

      <p style={{fontSize:"0.72rem",color:"#a8a29e",marginTop:10}}>
        每抓住2只小动物 = 🪙1金币
      </p>
    </div>
  );
}