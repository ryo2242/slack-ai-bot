export enum Role {
  USER = "user",
  ASSISTANT = "assistant",
}

// -------------------
// Core Data Models
// -------------------

export interface Participant {
  id: string; // 'user', 'reika', 'honoka', etc.
  name: string;
  avatarUrl: string;
  persona?: {
    dialect?: "hakata" | null;
    tone: "jk" | "calm" | "cheerful" | "logical";
    quirks?: Record<string, any>;
  };
}

export interface Conversation {
  id: string;
  type: "dm" | "group";
  title?: string; // Optional: for custom group names
  participantIds: string[];
  pinned: boolean;
  lastMessageAt: string; // ISO String
  unreadCount: number;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string; // Participant ID
  text: string;
  replyTo?: string; // Message ID
  mentions?: string[]; // Participant IDs
  typoOf?: string | null;
  attachments?: any[];
  timestamp: string; // ISO String
  readBy: Record<string, string>; // { [participantId]: timestamp }
  isTypingIndicator?: boolean;
}


// -------------------
// State Management Models
// -------------------

export enum EmotionLabel {
  HAPPY = "happy",
  NEUTRAL = "neutral",
  SAD = "sad",
  ANGRY = "angry",
  STRESSED = "stressed",
}

export interface MoodState {
  label: EmotionLabel;
  intensity: number; // 0.0 ~ 1.0
}

export type BusyLabel = 'free' | 'in_class' | 'at_parttime' | 'commute' | 'meeting' | 'busy' | 'after_event';

export interface BusyState {
  label: BusyLabel;
  event_summary?: string;
  until?: string; // ISO string for when the event ends
}

export interface EnvState {
  hour: number;
  isNight: boolean;
}

export interface ParticipantState {
  mood: MoodState;
  busy: BusyState;
  env: EnvState;
}

// Per-participant state map
export type AllParticipantStates = Record<string, ParticipantState>;

// -------------------
// Memory Models
// -------------------
export interface LongTermMemory {
  id: string;
  title: string;
  summary: string;
  salience: number; // Importance score
  lastUsed: string; // ISO String
  relatedParticipantIds: string[];
}

// -------------------
// Config & API Models
// -------------------
export type PersonalityTrait = 'curious' | 'playful' | 'empathetic' | 'shy' | 'energetic' | 'caring' | 'tsukkomi';

export interface PersonalityTraitDefinition {
  id: PersonalityTrait;
  name: string;
  description: string;
}

export interface CalendarEvent {
  id: string;
  summary: string;
  start: string; // ISO String
  end: string; // ISO String
}

export interface Config {
  model: {
    name: string;
  };
  emotion: {
    cooldown_per_turn: number;
    intensity_clamp_min: number;
    intensity_clamp_max: number;
    positive_kw_boost: number;
    negative_kw_drop: number;
  };
  calendar: {
    check_window_minutes: number;
    post_event_buffer_minutes: number;
  };
  memory: {
    keep_turns: number;
    ltm_recall_k_results: number;
    ltm_insertion_probability: number;
    ltm_ambiguity_probability: number;
  };
  realism: {
    typing: {
      base_delay_sec: number;
      delay_per_char_ms: number;
      jitter_percent: number;
      mood_multipliers: {
        [key in EmotionLabel]: number;
      };
      busy_multipliers: {
        [key in BusyLabel]: number;
      };
    };
    read_receipt_delay_ms: [number, number];
    thinking_delay_ms: [number, number];
    message_chunk_typing: {
      base_delay_sec: number;
      delay_per_char_ms_min: number;
      delay_per_char_ms_max: number;
    };
    burst_delay_ms: [number, number];
  };
}