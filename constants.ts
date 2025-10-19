import { EmotionLabel, Config, PersonalityTraitDefinition, BusyLabel } from './types';

export const APP_CONFIG: Config = {
  model: {
    name: 'gemini-2.5-flash',
  },
  emotion: {
    cooldown_per_turn: 0.85,
    intensity_clamp_min: 0.0,
    intensity_clamp_max: 1.0,
    positive_kw_boost: 0.2,
    negative_kw_drop: 0.3,
  },
  calendar: {
    check_window_minutes: 10, // Buffer before/after event
    post_event_buffer_minutes: 20,
  },
  memory: {
    keep_turns: 8,
    ltm_recall_k_results: 2,
    ltm_insertion_probability: 0.35, // 35% chance to try and insert a memory
    ltm_ambiguity_probability: 0.40, // 40% of those insertions will be ambiguous
  },
  realism: {
    typing: {
      base_delay_sec: 0.7,
      delay_per_char_ms: 50,
      jitter_percent: 0.25,
      mood_multipliers: {
        [EmotionLabel.HAPPY]: -0.1,
        [EmotionLabel.NEUTRAL]: 0.0,
        [EmotionLabel.SAD]: 0.3,
        [EmotionLabel.ANGRY]: 0.1,
        [EmotionLabel.STRESSED]: 0.25,
      },
      busy_multipliers: {
        free: 0,
        after_event: 0.2,
        busy: 0.4,
        in_class: 0.4,
        at_parttime: 0.4,
        commute: 0.3,
        meeting: 0.4,
      }
    },
    read_receipt_delay_ms: [1200, 3800], // 1.2 to 3.8 seconds
    thinking_delay_ms: [500, 2200], // 0.5 to 2.2 seconds
    message_chunk_typing: {
      base_delay_sec: 0.1,
      delay_per_char_ms_min: 30,
      delay_per_char_ms_max: 60,
    },
    burst_delay_ms: [600, 1100],
  }
};

export const PERSONALITY_TRAIT_DEFINITIONS: PersonalityTraitDefinition[] = [
  { id: 'empathetic', name: '共感的', description: '相手の気持ちに寄り添い、優しさを見せる。' },
  { id: 'playful', name: '遊び好き', description: '冗談を言ったり、楽しい雰囲気を好む。' },
  { id: 'caring', name: '世話焼き', description: '相手のことを気にかけて、お節介を焼くことがある。'},
  { id: 'tsukkomi', name: 'ツッコミ強め', description: 'ボケや冗談に対して、鋭いツッコミを入れる。'},
  { id: 'curious', name: '好奇心旺盛', description: '色々なことに興味を持ち、質問をよくする。' },
  { id: 'energetic', name: '元気いっぱい', description: 'いつも明るく、ハイテンションな反応をする。' },
];


export const POSITIVE_KEYWORDS = ['嬉しい', '楽しい', 'やった', 'いいね', '最高', 'すごい', 'さすが', 'ありがとう', '助かる', 'ok', '了解', 'うん', 'ばり', 'うける', 'ウケる', '好き', 'w', '笑'];
export const NEGATIVE_KEYWORDS = ['つらい', '悲しい', 'やだ', 'ひどい', '疲れた', 'もうダメ', 'むり', 'ごめん', '問題', 'きつい', 'しんどい', '無理', '泣'];