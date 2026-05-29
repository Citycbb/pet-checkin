-- Supabase 数据库表结构
-- 在 Supabase SQL Editor 中运行以下 SQL

-- 玩家数据表
CREATE TABLE IF NOT EXISTS player_data (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) NOT NULL UNIQUE,
  username TEXT DEFAULT '',
  game_data JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 索引
CREATE INDEX IF NOT EXISTS idx_player_data_user_id ON player_data(user_id);
CREATE INDEX IF NOT EXISTS idx_player_data_updated ON player_data(updated_at DESC);

-- RLS 策略（允许用户读写自己的数据，允许读好友数据）
ALTER TABLE player_data ENABLE ROW LEVEL SECURITY;

-- 用户可以读取自己的数据
CREATE POLICY "Users can read own data"
  ON player_data FOR SELECT
  USING (auth.uid() = user_id);

-- 用户可以插入自己的数据
CREATE POLICY "Users can insert own data"
  ON player_data FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 用户可以更新自己的数据
CREATE POLICY "Users can update own data"
  ON player_data FOR UPDATE
  USING (auth.uid() = user_id);

-- 允许所有人读取（用于排行榜和好友拜访）
CREATE POLICY "Anyone can read for leaderboard"
  ON player_data FOR SELECT
  USING (true);

-- 好友关系表
CREATE TABLE IF NOT EXISTS friendships (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  friend_id UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, friend_id)
);

ALTER TABLE friendships ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own friendships"
  ON friendships FOR ALL
  USING (auth.uid() = user_id);