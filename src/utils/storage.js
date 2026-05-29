const STORAGE_KEY = "pet-checkin-data";

export const STAGES = [
  { name: "蛋蛋", emoji: "🥚", minLevel: 1 },
  { name: "幼崽", emoji: "🐣", minLevel: 3 },
  { name: "小可爱", emoji: "🐥", minLevel: 7 },
  { name: "少年", emoji: "🐤", minLevel: 15 },
  { name: "成年体", emoji: "🦄", minLevel: 30 },
  { name: "传说", emoji: "🐉", minLevel: 50 },
];

export const SHOP_ITEMS = [
  // 食物
  { id: "apple", name: "苹果", type: "food", icon: "🍎", price: 10, effect: { hunger: 15 }, desc: "恢复15饱腹值" },
  { id: "cake", name: "蛋糕", type: "food", icon: "🍰", price: 25, effect: { hunger: 30 }, desc: "恢复30饱腹值" },
  { id: "feast", name: "大餐", type: "food", icon: "🍖", price: 50, effect: { hunger: 55 }, desc: "恢复55饱腹值" },
  // 玩具
  { id: "ball", name: "皮球", type: "toy", icon: "⚽", price: 20, effect: { happiness: 20 }, desc: "恢复20开心值" },
  { id: "frisbee", name: "飞盘", type: "toy", icon: "🥏", price: 40, effect: { happiness: 40 }, desc: "恢复40开心值" },
  { id: "gamepad", name: "游戏机", type: "toy", icon: "🎮", price: 80, effect: { happiness: 65 }, desc: "恢复65开心值" },
  // 药品
  { id: "bandage", name: "创可贴", type: "med", icon: "🩹", price: 15, effect: { health: 20 }, desc: "恢复20健康值" },
  { id: "potion", name: "回复药", type: "med", icon: "🧪", price: 35, effect: { health: 40 }, desc: "恢复40健康值" },
  { id: "elixir", name: "灵药", type: "med", icon: "✨", price: 60, effect: { health: 70 }, desc: "恢复70健康值" },
  // 饰品
  { id: "bow", name: "蝴蝶结", type: "acc", icon: "🎀", price: 150, effect: {}, desc: "可爱的蝴蝶结" },
  { id: "hat", name: "小帽子", type: "acc", icon: "🎩", price: 200, effect: {}, desc: "绅士的小帽子" },
  { id: "glasses", name: "墨镜", type: "acc", icon: "😎", price: 300, effect: {}, desc: "酷酷的墨镜" },
  { id: "crown", name: "皇冠", type: "acc", icon: "👑", price: 800, effect: {}, desc: "王者的象征" },
];

export const DAILY_QUESTS = [
  { id: "checkin", desc: "每日签到", icon: "📝", target: 1, reward: 10 },
  { id: "feed", desc: "喂食宠物", icon: "🍖", target: 1, reward: 5 },
  { id: "play", desc: "陪宠物玩", icon: "🎾", target: 1, reward: 5 },
  { id: "clean", desc: "清洁宠物", icon: "🛁", target: 1, reward: 5 },
  { id: "shop", desc: "购买任意商品", icon: "🛒", target: 1, reward: 15 },
];

export function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function getDefaultData() {
  const today = getToday();
  return {
    user: { id: null, username: "", isLoggedIn: false },
    pet: {
      name: "小团子",
      level: 1,
      xp: 0,
      happiness: 80,
      hunger: 80,
      health: 100,
      energy: 100,
      lastFed: today,
      lastPlayed: today,
      lastCleaned: today,
      lastSlept: today,
      mood: "happy",
      accessory: null,
    },
    checkIns: { streak: 0, totalCheckIns: 0, lastCheckInDate: null, history: [] },
    inventory: [],
    achievements: [],
    quests: { daily: {}, lastReset: today },
    coins: 100,
    theme: "warm",
    friends: [],
  };
}

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultData();
    const data = JSON.parse(raw);
    // ensure new fields exist
    const def = getDefaultData();
    if (!data.pet.level) data.pet.level = def.pet.level;
    if (!data.pet.xp) data.pet.xp = 0;
    if (!data.pet.energy) data.pet.energy = def.pet.energy;
    if (!data.pet.lastSlept) data.pet.lastSlept = def.pet.lastSlept;
    if (!data.pet.accessory) data.pet.accessory = null;
    if (!data.inventory) data.inventory = def.inventory;
    if (!data.quests) data.quests = def.quests;
    if (!data.friends) data.friends = def.friends;
    if (!data.user) data.user = def.user;
    if (data.coins === undefined) data.coins = def.coins;
    return data;
  } catch {
    return getDefaultData();
  }
}

export function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getPetStage(level) {
  for (let i = STAGES.length - 1; i >= 0; i--) {
    if (level >= STAGES[i].minLevel) return STAGES[i];
  }
  return STAGES[0];
}

export function getNextStage(level) {
  for (let i = 0; i < STAGES.length; i++) {
    if (level < STAGES[i].minLevel) return STAGES[i];
  }
  return null;
}

export function getXPToNextLevel(level) {
  return level * 50 + 50;
}