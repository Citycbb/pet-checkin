import { useState } from "react";

export default function Friends({ store }) {
  const [code, setCode] = useState("");
  const friends = store.data.friends;

  const handleAdd = () => {
    if (code.trim()) {
      store.addFriend(code.trim());
      setCode("");
    }
  };

  return (
    <div className="friends-container">
      <h2 style={{fontSize:"1.15rem",marginBottom:14}}>👥 好友列表</h2>

      <div className="friends-add">
        <input
          type="text"
          placeholder="输入好友邀请码"
          value={code}
          onChange={e => setCode(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleAdd()}
        />
        <button className="btn btn-primary btn-small" onClick={handleAdd}>添加</button>
      </div>

      {friends.length === 0 ? (
        <div className="friend-empty">
          <div className="friend-empty-icon">🐾</div>
          <p>还没有好友，快去邀请朋友吧！</p>
          <p style={{fontSize:"0.78rem",marginTop:6}}>联机功能需要部署后接入 Supabase</p>
        </div>
      ) : (
        friends.map((f, i) => (
          <div key={i} className="friend-card">
            <div className="friend-avatar">🐣</div>
            <div className="friend-info">
              <div className="friend-name">{f}</div>
              <div className="friend-status">宠物 Lv.1 · 签到 0 天</div>
            </div>
            <button className="btn btn-small btn-secondary">拜访</button>
          </div>
        ))
      )}

      <div style={{marginTop:20,padding:16,background:"#fef3c7",borderRadius:14,textAlign:"center"}}>
        <p style={{fontSize:"0.85rem"}}>📡 联机功能需要部署到服务器后</p>
        <p style={{fontSize:"0.85rem"}}>接入 Supabase 数据库才能使用</p>
      </div>
    </div>
  );
}