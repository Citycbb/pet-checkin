import { useState } from "react";
import { SHOP_ITEMS } from "../utils/storage";

const TABS = [
  { key: "food", label: "🍖 食物" },
  { key: "toy", label: "🎾 玩具" },
  { key: "med", label: "💊 药品" },
  { key: "acc", label: "🎀 饰品" },
];

export default function Shop({ store }) {
  const [tab, setTab] = useState("food");
  const items = SHOP_ITEMS.filter(i => i.type === tab);
  const inventory = store.data.inventory;

  return (
    <div className="shop-container">
      <div className="shop-tabs">
        {TABS.map(t => (
          <button key={t.key} className={`shop-tab ${tab===t.key?"active":""}`} onClick={()=>setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {items.map(item => {
        const owned = tab === "acc"
          ? store.data.pet.accessory === item.id
          : (inventory.find(i=>i.id===item.id)?.quantity || 0);
        const equipped = tab === "acc" && store.data.pet.accessory === item.id;

        return (
          <div key={item.id} className="shop-item">
            <div className="shop-item-icon">{item.icon}</div>
            <div className="shop-item-info">
              <div className="shop-item-name">{item.name}</div>
              <div className="shop-item-desc">{item.desc}</div>
            </div>
            <div style={{textAlign:"right"}}>
              {owned > 0 && <div className="shop-item-owned">{equipped?"已装备":`×${owned}`}</div>}
              <div className="shop-item-price">🪙{item.price}</div>
              {tab === "acc" ? (
                equipped ? (
                  <button className="btn btn-small btn-secondary" onClick={store.unequipAccessory}>卸下</button>
                ) : (
                  <button className="btn btn-small btn-primary" onClick={()=>store.buyItem(item.id)}
                    disabled={store.data.coins < item.price}>购买</button>
                )
              ) : (
                <div style={{display:"flex",gap:6,marginTop:4}}>
                  <button className="btn btn-small btn-primary" onClick={()=>store.buyItem(item.id)}
                    disabled={store.data.coins < item.price}>购买</button>
                  {owned > 0 && (
                    <button className="btn btn-small btn-secondary" onClick={()=>store.useItem(item.id)}>使用</button>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}