import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { Shell } from "@/components/layout/shell";
import { ChatMessage, TypingIndicator } from "@/components/ui/chat-message";
import { ContextPanel } from "@/components/ui/context-panel";
import { AudioVisualizer } from "@/components/ui/audio-visualizer";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, StopCircle, Mic, MicOff, Keyboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  ExperienceProfile, 
  Message, 
  SessionState, 
  getNextQuestion, 
  MOCK_THEMES 
} from "@/lib/mock-agent";
import { InputMode, AudioVisualizerState } from "@/lib/audio-types";

export default function SessionPage() {
  const [, setLocation] = useLocation();
  const [profile, setProfile] = useState<ExperienceProfile | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [sessionState, setSessionState] = useState<SessionState>({
    stage: "early",
    themes: [],
    depth: "descriptive",
    sensitivity: "low"
  });
  
  // Audio / Voice State
  const [inputMode, setInputMode] = useState<InputMode>("text");
  const [audioState, setAudioState] = useState<AudioVisualizerState>({
    isListening: false,
    isSpeaking: false,
    volume: 0
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load Profile on Mount
  useEffect(() => {
    const saved = localStorage.getItem("profound_profile");
    const voiceEnabled = localStorage.getItem("profound_voice_enabled") === "true";
    
    if (!saved) {
      setLocation("/");
      return;
    }
    const p = JSON.parse(saved);
    setProfile(p);
    
    if (voiceEnabled) {
      setInputMode("voice");
    }

    // Initial Greeting
    setTimeout(() => {
      const initialQuestion = getNextQuestion(p, 0);
      setMessages([{
        id: "init",
        role: "agent",
        content: `I've reviewed your profile in ${p.sector} as a ${p.coreExpertise}. To begin, I'd like to explore the boundary conditions of your role.\n\n${initialQuestion.text}`,
        intent: initialQuestion.intent,
        timestamp: new Date()
      }]);
      
      // If voice is enabled, simulate agent speaking the intro
      if (voiceEnabled) {
        simulateAgentSpeech(4000);
      }
    }, 800);
  }, [setLocation]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const simulateAgentSpeech = (duration: number) => {
    setAudioState(prev => ({ ...prev, isSpeaking: true }));
    setTimeout(() => {
      setAudioState(prev => ({ ...prev, isSpeaking: false }));
      // If in voice mode, auto-start listening after agent finishes
      if (inputMode === "voice") {
        setAudioState(prev => ({ ...prev, isListening: true }));
      }
    }, duration);
  };

  const toggleMic = () => {
    setAudioState(prev => ({ 
      ...prev, 
      isListening: !prev.isListening 
    }));
  };

  const handleSendMessage = () => {
    if ((!inputText.trim() && inputMode === "text") || !profile) return;

    // Stop listening if sending
    if (audioState.isListening) {
      setAudioState(prev => ({ ...prev, isListening: false }));
    }

    const content = inputMode === "voice" ? "I navigated that friction by clearly defining the commercial risks in technical terms..." : inputText;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // Simulate Agent Thinking
    setTimeout(() => {
      const turnCount = messages.filter(m => m.role === "agent").length;
      const nextQ = getNextQuestion(profile, turnCount);
      
      // Update session state based on "turn" to simulate progression
      if (turnCount === 1) {
        setSessionState(prev => ({ 
          ...prev, 
          themes: [MOCK_THEMES[0]], 
          depth: "diagnostic" 
        }));
      } else if (turnCount === 2) {
         setSessionState(prev => ({ 
          ...prev, 
          themes: [MOCK_THEMES[0], MOCK_THEMES[1]], 
          depth: "reflective",
          sensitivity: "medium"
        }));       
      }

      const agentMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "agent",
        content: nextQ.text,
        intent: nextQ.intent,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, agentMsg]);
      setIsTyping(false);

      if (inputMode === "voice") {
        simulateAgentSpeech(3000);
      }
    }, 2500); 
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!profile) return null;

  return (
    <Shell>
      <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
        
        {/* Context Sidebar (Desktop) */}
        <ContextPanel profile={profile} sessionState={sessionState} />

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col relative max-w-5xl mx-auto w-full">
          
          {/* Chat Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 lg:p-8 space-y-6">
            <div className="max-w-3xl mx-auto pb-32">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isTyping && <TypingIndicator />}
              
              {/* Voice Interaction Status Bubble */}
              {inputMode === "voice" && (audioState.isSpeaking || audioState.isListening) && (
                 <div className="flex justify-center mt-8 sticky bottom-4">
                    <div className="bg-card/90 backdrop-blur-md border border-primary/20 px-6 py-3 rounded-full shadow-lg flex items-center gap-4">
                      <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground w-20 text-right">
                        {audioState.isSpeaking ? "Agent Speaking" : "Listening..."}
                      </div>
                      <AudioVisualizer 
                        isActive={audioState.isSpeaking || audioState.isListening} 
                        mode={audioState.isSpeaking ? "speaking" : "listening"}
                      />
                    </div>
                 </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 lg:p-6 border-t border-border/40 bg-background/80 backdrop-blur-md absolute bottom-0 left-0 right-0 z-20">
            <div className="max-w-3xl mx-auto relative flex flex-col gap-4">
              
              {/* Input Mode Toggle */}
              <div className="flex justify-center mb-2">
                 <div className="flex bg-secondary/50 rounded-full p-1 border border-border/50">
                   <button
                     onClick={() => setInputMode("text")}
                     className={cn(
                       "flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all",
                       inputMode === "text" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                     )}
                   >
                     <Keyboard className="w-3.5 h-3.5" />
                     Text
                   </button>
                   <button
                     onClick={() => setInputMode("voice")}
                     className={cn(
                       "flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all",
                       inputMode === "voice" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                     )}
                   >
                     <Mic className="w-3.5 h-3.5" />
                     Voice Mode
                   </button>
                 </div>
              </div>

              {inputMode === "text" ? (
                <div className="flex gap-3 items-end">
                  <div className="relative flex-1">
                    <Textarea
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Type your reflection here..."
                      className="min-h-[60px] max-h-[180px] w-full bg-secondary/30 border-border/60 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 resize-none py-4 text-base shadow-inner rounded-xl"
                    />
                  </div>
                  <Button 
                    onClick={handleSendMessage}
                    disabled={!inputText.trim() || isTyping}
                    size="icon"
                    className="h-[60px] w-[60px] rounded-xl shrink-0 bg-primary hover:bg-primary/90 shadow-md transition-all"
                  >
                    <Send className="w-6 h-6" />
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-4 space-y-4">
                  <Button
                     size="lg"
                     onClick={audioState.isListening ? handleSendMessage : toggleMic}
                     className={cn(
                       "h-20 w-20 rounded-full shadow-xl transition-all duration-300 border-4",
                       audioState.isListening 
                         ? "bg-red-500 hover:bg-red-600 border-red-200 animate-pulse" 
                         : "bg-primary hover:bg-primary/90 border-primary/20"
                     )}
                  >
                    {audioState.isListening ? (
                       <StopCircle className="w-8 h-8 text-white" /> 
                    ) : (
                       <Mic className="w-8 h-8 text-white" />
                    )}
                  </Button>
                  <p className="text-sm text-muted-foreground">
                    {audioState.isListening ? "Tap to finish speaking" : "Tap to speak"}
                  </p>
                </div>
              )}

            </div>
            <p className="text-center text-[10px] text-muted-foreground mt-3 font-mono opacity-60">
              Profound uses an adaptive sense-making model. Inputs are confidential.
            </p>
          </div>

        </div>
      </div>
    </Shell>
  );
}
