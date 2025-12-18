import { useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface AudioVisualizerProps {
  isActive: boolean;
  mode: "listening" | "speaking" | "idle";
}

export function AudioVisualizer({ isActive, mode }: AudioVisualizerProps) {
  // We'll use CSS/Framer Motion to simulate the waveform for the prototype
  // In a real app, this would bind to WebAudio API analyzer node
  
  const barCount = 12; // Fewer bars for a cleaner look
  
  return (
    <div className="flex items-center justify-center gap-1 h-12">
      {Array.from({ length: barCount }).map((_, i) => (
        <VisualizerBar 
          key={i} 
          index={i} 
          isActive={isActive} 
          mode={mode}
          count={barCount}
        />
      ))}
    </div>
  );
}

function VisualizerBar({ index, isActive, mode, count }: { index: number, isActive: boolean, mode: string, count: number }) {
  // Create a symmetric wave pattern from the center
  const centerOffset = Math.abs(index - (count / 2));
  const baseHeight = Math.max(20 - (centerOffset * 3), 4);
  
  return (
    <motion.div
      className={`w-1.5 rounded-full ${
        mode === "speaking" ? "bg-primary" : 
        mode === "listening" ? "bg-red-400" : "bg-muted-foreground/30"
      }`}
      initial={{ height: 4 }}
      animate={{
        height: isActive 
          ? [baseHeight, baseHeight * 2.5, baseHeight] 
          : 4,
        opacity: isActive ? 1 : 0.5
      }}
      transition={{
        duration: 0.5,
        repeat: isActive ? Infinity : 0,
        repeatType: "reverse",
        delay: index * 0.05,
        ease: "easeInOut"
      }}
    />
  );
}
