import { useState, useMemo } from "react";
const DAY_HEADERS = ["日","一","二","三","四","五","六"];

export default function Calendar({ store }) {
  const [viewMonth, setViewMonth] = useState(()=>new Date().getMonth());
  const [viewYear, setViewYear] = useState(()=>new Date().getFullYear());

  const checkedSet = useMemo(()=>new Set(store.data.checkIns.history),[store.data.checkIns.history]);
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;

  const days = useMemo(()=>{
    const firstDay = new Date(viewYear,viewMonth,1).getDay();
    const daysInMonth = new Date(viewYear,viewMonth+1,0).getDate();
    const result = [];
    for (let i=0;i<firstDay;i++) result.push(null);
    for (let d=1;d<=daysInMonth;d++) {
      result.push(`${viewYear}-${String(viewMonth+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`);
    }
    return result;
  },[viewYear,viewMonth]);

  const prevMonth = ()=>{
    if(viewMonth===0){setViewMonth(11);setViewYear(viewYear-1);}
    else setViewMonth(viewMonth-1);
  };
  const nextMonth = ()=>{
    if(viewMonth===11){setViewMonth(0);setViewYear(viewYear+1);}
    else setViewMonth(viewMonth+1);
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button className="btn btn-small btn-secondary" onClick={prevMonth}>◀</button>
        <h2>{viewYear}年{viewMonth+1}月</h2>
        <button className="btn btn-small btn-secondary" onClick={nextMonth}>▶</button>
      </div>
      <div className="calendar-grid">
        {DAY_HEADERS.map(d=><div key={d} className="calendar-day-header">{d}</div>)}
        {days.map((day,i)=>{
          if(!day) return <div key={`e${i}`} className="calendar-day empty"/>;
          const isChecked = checkedSet.has(day);
          const isToday = day===todayStr;
          return (
            <div key={day} className={`calendar-day${isChecked?" checked":""}${isToday?" today":""}`}>
              {parseInt(day.split("-")[2])}
            </div>
          );
        })}
      </div>
      <div className="calendar-summary">
        <div className="calendar-summary-item">
          <div className="num">{store.data.checkIns.totalCheckIns}</div>
          <div className="label">累计签到</div>
        </div>
        <div className="calendar-summary-item">
          <div className="num">{store.data.checkIns.streak}</div>
          <div className="label">连续签到</div>
        </div>
        <div className="calendar-summary-item">
          <div className="num">{store.data.pet.level}</div>
          <div className="label">宠物等级</div>
        </div>
        <div className="calendar-summary-item">
          <div className="num">{store.data.coins}</div>
          <div className="label">金币</div>
        </div>
      </div>
    </div>
  );
}