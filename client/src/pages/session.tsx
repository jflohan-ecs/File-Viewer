import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { Shell } from "@/components/layout/shell";
import { ChatMessage, TypingIndicator } from "@/components/ui/chat-message";
import { ContextPanel } from "@/components/ui/context-panel";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, StopCircle } from "lucide-react";
import { 
  ExperienceProfile, 
  Message, 
  SessionState, 
  getNextQuestion, 
  MOCK_THEMES 
} from "@/lib/mock-agent";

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
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load Profile on Mount
  useEffect(() => {
    const saved = localStorage.getItem("profound_profile");
    if (!saved) {
      setLocation("/");
      return;
    }
    const p = JSON.parse(saved);
    setProfile(p);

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
    }, 800);
  }, [setLocation]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = () => {
    if (!inputText.trim() || !profile) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputText,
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
    }, 2500); // 2.5s delay for effect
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
            <div className="max-w-3xl mx-auto">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 lg:p-6 border-t border-border/40 bg-background/80 backdrop-blur-md">
            <div className="max-w-3xl mx-auto relative flex gap-3 items-end">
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
            <p className="text-center text-[10px] text-muted-foreground mt-3 font-mono opacity-60">
              Profound uses an adaptive sense-making model. Inputs are confidential.
            </p>
          </div>

        </div>
      </div>
    </Shell>
  );
}
