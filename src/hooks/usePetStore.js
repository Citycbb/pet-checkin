import { useState, useCallback, useEffect } from "react";
import {
  loadData, saveData, getToday, getPetStage, getNextStage, getXPToNextLevel,
  SHOP_ITEMS, DAILY_QUESTS,
} from "../utils/storage";

export function usePetStore() {
  const [data, setData] = useState(() => loadData());
  const [showEvolution, setShowEvolution] = useState(false);
  const [evolvedStage, setEvolvedStage] = useState(null);
  const [toast, setToast] = useState(null);
  const [gameActive, setGameActive] = useState(false);
  const [gameScore, setGameScore] = useState(0);

  const notify = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2000); };

  // Reset daily quests
  useEffect(() => {
    const today = getToday();
    if (data.quests.lastReset !== today) {
      const updated = { ...data };
      updated.quests.daily = {};
      updated.quests.lastReset = today;
      setData(updated);
      saveData(updated);
    }
  }, []);

  // Decay stats at midnight
  useEffect(() => {
    const today = getToday();
    const updated = { ...data };
    let changed = false;

    if (updated.pet.lastFed !== today) {
      updated.pet.hunger = Math.max(0, updated.pet.hunger - 12);
      updated.pet.lastFed = today; changed = true;
    }
    if (updated.pet.lastPlayed !== today) {
      updated.pet.happiness = Math.max(0, updated.pet.happiness - 8);
      updated.pet.lastPlayed = today; changed = true;
    }
    if (updated.pet.lastCleaned !== today) {
      updated.pet.health = Math.max(0, updated.pet.health - 6);
      updated.pet.lastCleaned = today; changed = true;
    }

    const avg = (updated.pet.happiness + updated.pet.hunger + updated.pet.health) / 3;
    if (avg >= 70) updated.pet.mood = "happy";
    else if (avg >= 35) updated.pet.mood = "neutral";
    else updated.pet.mood = "sad";

    if (changed) { setData(updated); saveData(updated); }
  }, []);

  const updatePet = useCallback((updates, coinChange = 0) => {
    setData(prev => {
      const d = { ...prev };
      if (coinChange !== 0) d.coins = Math.max(0, d.coins + coinChange);
      Object.assign(d.pet, updates);
      const avg = (d.pet.happiness + d.pet.hunger + d.pet.health) / 3;
      d.pet.mood = avg >= 70 ? "happy" : avg >= 35 ? "neutral" : "sad";
      saveData(d);
      return d;
    });
  }, []);

  // ---- Check In ----
  const checkIn = useCallback(() => {
    const today = getToday();
    if (data.checkIns.lastCheckInDate === today) return { alreadyCheckedIn: true };

    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().slice(0, 10);

    const updated = { ...data };
    updated.checkIns.streak = updated.checkIns.lastCheckInDate === yesterdayStr ? updated.checkIns.streak + 1 : 1;
    updated.checkIns.totalCheckIns += 1;
    updated.checkIns.lastCheckInDate = today;
    updated.checkIns.history = [...updated.checkIns.history, today];

    // XP and level system
    const xpGain = 20 + updated.checkIns.streak * 5;
    updated.pet.xp += xpGain;
    const needed = getXPToNextLevel(updated.pet.level);
    if (updated.pet.xp >= needed) {
      updated.pet.xp -= needed;
      updated.pet.level += 1;
      const oldStage = getPetStage(data.pet.level);
      const newStage = getPetStage(updated.pet.level);
      if (oldStage.name !== newStage.name) {
        setEvolvedStage(newStage);
        setShowEvolution(true);
      }
    }

    const reward = 10 + updated.checkIns.streak * 3;
    updated.coins += reward;

    // Quest progress
    if (!updated.quests.daily["checkin"]) updated.quests.daily["checkin"] = 1;
    else updated.quests.daily["checkin"] += 1;

    setData(updated); saveData(updated);
    return { alreadyCheckedIn: false, reward, xpGain, streak: updated.checkIns.streak };
  }, [data]);

  // ---- Pet Actions ----
  const feed = () => {
    const today = getToday();
    if (data.pet.lastFed === today) return;
    updatePet({ hunger: Math.min(100, data.pet.hunger + 25), lastFed: today });
    if (!data.quests.daily["feed"]) { const d = { ...data }; d.quests.daily["feed"] = 1; setData(d); saveData(d); }
  };

  const play = () => {
    const today = getToday();
    if (data.pet.lastPlayed === today) return;
    updatePet({ happiness: Math.min(100, data.pet.happiness + 20), lastPlayed: today });
    if (!data.quests.daily["play"]) { const d = { ...data }; d.quests.daily["play"] = 1; setData(d); saveData(d); }
  };

  const clean = () => {
    const today = getToday();
    if (data.pet.lastCleaned === today) return;
    updatePet({ health: Math.min(100, data.pet.health + 15), lastCleaned: today });
    if (!data.quests.daily["clean"]) { const d = { ...data }; d.quests.daily["clean"] = 1; setData(d); saveData(d); }
  };

  // ---- Shop ----
  const buyItem = useCallback((itemId) => {
    const item = SHOP_ITEMS.find(i => i.id === itemId);
    if (!item || data.coins < item.price) return false;

    const updated = { ...data };
    updated.coins -= item.price;

    if (item.type === "acc") {
      updated.pet.accessory = item.id;
    } else {
      const existing = updated.inventory.find(i => i.id === item.id);
      if (existing) existing.quantity += 1;
      else updated.inventory.push({ id: item.id, quantity: 1 });
    }

    if (!updated.quests.daily["shop"]) updated.quests.daily["shop"] = 1;
    else updated.quests.daily["shop"] += 1;

    setData(updated); saveData(updated);
    notify(`购买了 ${item.icon} ${item.name}！`);
    return true;
  }, [data]);

  const useItem = useCallback((itemId) => {
    const item = SHOP_ITEMS.find(i => i.id === itemId);
    if (!item || item.type === "acc") return;
    const invItem = data.inventory.find(i => i.id === itemId);
    if (!invItem || invItem.quantity <= 0) return;

    const updated = { ...data };
    invItem.quantity -= 1;
    if (invItem.quantity <= 0) updated.inventory = updated.inventory.filter(i => i.id !== itemId);

    Object.entries(item.effect).forEach(([stat, val]) => {
      if (updated.pet[stat] !== undefined) {
        updated.pet[stat] = Math.min(100, updated.pet[stat] + val);
      }
    });

    // XP from using items
    updated.pet.xp += 5;
    const needed = getXPToNextLevel(updated.pet.level);
    if (updated.pet.xp >= needed) {
      updated.pet.xp -= needed;
      updated.pet.level += 1;
    }

    setData(updated); saveData(updated);
    notify(`使用了 ${item.icon} ${item.name}！`);
  }, [data]);

  const unequipAccessory = useCallback(() => {
    setData(prev => { const d = { ...prev }; d.pet.accessory = null; saveData(d); return d; });
  }, []);

  // ---- Mini Game ----
  const startGame = () => { setGameActive(true); setGameScore(0); };
  const tapGame = () => {
    setGameScore(s => {
      const ns = s + 1;
      if (ns >= 30) {
        setTimeout(() => {
          setGameActive(false);
          const earned = Math.floor(ns / 5);
          setData(prev => { const d = { ...prev }; d.coins += earned; saveData(d); return d; });
          notify(`小游戏获得 🪙 ${earned}！`);
        }, 300);
      }
      return ns;
    });
  };
  const endGame = () => {
    setGameActive(false);
    const earned = Math.floor(gameScore / 5);
    if (earned > 0) {
      setData(prev => { const d = { ...prev }; d.coins += earned; saveData(d); return d; });
      notify(`小游戏获得 🪙 ${earned}！`);
    }
    setGameScore(0);
  };

  // ---- Friends (local placeholder, real sync via Supabase) ----
  const addFriend = useCallback((friendCode) => {
    if (!friendCode || data.friends.includes(friendCode)) return false;
    const updated = { ...data, friends: [...data.friends, friendCode] };
    setData(updated); saveData(updated);
    notify("好友添加成功！");
    return true;
  }, [data]);

  // ---- Computed ----
  const today = getToday();
  const hasCheckedIn = data.checkIns.lastCheckInDate === today;
  const stage = getPetStage(data.pet.level);
  const nextStage = getNextStage(data.pet.level);
  const xpProgress = Math.round((data.pet.xp / getXPToNextLevel(data.pet.level)) * 100);
  const hasFed = data.pet.lastFed === today;
  const hasPlayed = data.pet.lastPlayed === today;
  const hasCleaned = data.pet.lastCleaned === today;
  const dailyQuestCount = Object.values(data.quests.daily).filter(v => v >= 1).length;
  const accessoryItem = data.pet.accessory ? SHOP_ITEMS.find(i => i.id === data.pet.accessory) : null;

  return {
    data, today, hasCheckedIn, stage, nextStage, xpProgress,
    hasFed, hasPlayed, hasCleaned, showEvolution, evolvedStage,
    dailyQuestCount, accessoryItem, toast,
    gameActive, gameScore,
    checkIn, feed, play, clean,
    buyItem, useItem, unequipAccessory,
    startGame, tapGame, endGame,
    addFriend,
    closeEvolution: () => { setShowEvolution(false); setEvolvedStage(null); },
  };
}