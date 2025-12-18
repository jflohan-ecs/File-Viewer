import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Message } from "@/lib/mock-agent";

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isAgent = message.role === "agent";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex w-full mb-8",
        isAgent ? "justify-start" : "justify-end"
      )}
    >
      <div className={cn(
        "max-w-[85%] lg:max-w-[75%]",
        isAgent ? "pr-12" : "pl-12"
      )}>
        {/* Agent Metadata (Intent) */}
        {isAgent && message.intent && (
          <div className="flex items-center gap-2 mb-2 text-xs font-mono uppercase tracking-widest text-primary/80">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            {message.intent}
          </div>
        )}

        {/* Message Bubble */}
        <div className={cn(
          "relative p-6 rounded-lg text-base leading-relaxed shadow-sm",
          isAgent 
            ? "bg-card border border-border/50 text-card-foreground font-serif" 
            : "bg-muted/50 border border-transparent text-foreground font-sans"
        )}>
           {/* Decorative corner for Agent */}
           {isAgent && (
             <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 rounded-l-lg" />
           )}
           
           {message.content}
        </div>

        {/* Timestamp */}
        <div className={cn(
          "mt-2 text-[10px] text-muted-foreground font-mono opacity-50 uppercase",
          isAgent ? "text-left" : "text-right"
        )}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </motion.div>
  );
}

export function TypingIndicator() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="flex justify-start w-full mb-8"
    >
      <div className="flex items-center gap-1.5 p-4 rounded-lg bg-card/50 border border-border/30 w-fit">
        <span className="text-xs text-muted-foreground font-mono mr-2">SENSE_MAKING</span>
        {[1, 2, 3].map((dot) => (
          <motion.div
            key={dot}
            className="w-1.5 h-1.5 bg-primary/50 rounded-full"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: dot * 0.2 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
