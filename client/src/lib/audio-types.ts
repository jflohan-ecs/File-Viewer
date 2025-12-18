export interface AudioVisualizerState {
  isListening: boolean;
  isSpeaking: boolean;
  volume: number; // 0-1
}

export type InputMode = "text" | "voice";

export interface VoicePreference {
  enabled: boolean;
  autoSend: boolean; // If true, silence detection triggers send
}
