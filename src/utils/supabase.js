// Supabase 客户端配置
// 部署前需要在 https://supabase.com 创建免费项目，然后填入以下信息

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://your-project.supabase.co";
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "your-anon-key";

let supabaseClient = null;

export async function getSupabase() {
  if (!supabaseClient) {
    const { createClient } = await import("@supabase/supabase-js");
    supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return supabaseClient;
}

// 用户注册/登录（匿名）
export async function signInAnonymously() {
  const sb = await getSupabase();
  const { data, error } = await sb.auth.signInWithPassword({
    email: "guest@pet.app",
    password: "guest-pet-app",
  }).catch(async () => {
    return sb.auth.signUp({ email: "guest@pet.app", password: "guest-pet-app" });
  });
  return data;
}

// 云存档
export async function syncToCloud(userId, gameData) {
  const sb = await getSupabase();
  const { error } = await sb
    .from("player_data")
    .upsert({
      user_id: userId,
      game_data: gameData,
      updated_at: new Date().toISOString(),
    });
  return !error;
}

export async function loadFromCloud(userId) {
  const sb = await getSupabase();
  const { data, error } = await sb
    .from("player_data")
    .select("game_data")
    .eq("user_id", userId)
    .single();
  if (error || !data) return null;
  return data.game_data;
}

// 好友系统
export async function getFriendsData(friendIds) {
  const sb = await getSupabase();
  const { data } = await sb
    .from("player_data")
    .select("user_id, game_data")
    .in("user_id", friendIds);
  return data || [];
}

// 排行榜
export async function getLeaderboard(limit = 20) {
  const sb = await getSupabase();
  const { data } = await sb
    .from("player_data")
    .select("user_id, game_data")
    .order("updated_at", { ascending: false })
    .limit(limit);
  return data || [];
}