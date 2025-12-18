import { motion } from "framer-motion";
import { ExperienceProfile, SessionState } from "@/lib/mock-agent";
import { Brain, Activity, ShieldCheck, Layers, GitBranch } from "lucide-react";

interface ContextPanelProps {
  profile: ExperienceProfile;
  sessionState: SessionState;
}

export function ContextPanel({ profile, sessionState }: ContextPanelProps) {
  return (
    <aside className="hidden lg:flex flex-col w-80 border-r border-border/40 bg-background/50 backdrop-blur-sm h-[calc(100vh-64px)] overflow-y-auto sticky top-16">
      <div className="p-6 space-y-8">
        
        {/* Profile Summary */}
        <section>
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
            <Brain className="w-4 h-4" />
            Experience Profile
          </h3>
          <div className="space-y-4">
            <div className="group">
              <label className="text-[10px] uppercase tracking-wide text-muted-foreground/70">Sector</label>
              <div className="text-sm font-medium text-foreground">{profile.sector}</div>
            </div>
            <div className="group">
              <label className="text-[10px] uppercase tracking-wide text-muted-foreground/70">Typology</label>
              <div className="text-sm font-medium text-foreground">{profile.projectTypologies}</div>
            </div>
            <div className="group">
              <label className="text-[10px] uppercase tracking-wide text-muted-foreground/70">Core Expertise</label>
              <div className="text-sm font-medium text-foreground">{profile.coreExpertise}</div>
            </div>
          </div>
        </section>

        <div className="h-px bg-border/50" />

        {/* Live Session State */}
        <section>
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-primary mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Session State
          </h3>
          
          <div className="space-y-6">
            {/* Depth Indicator */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-[10px] uppercase text-muted-foreground">Current Depth</label>
                <span className="text-[10px] font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded">
                  {sessionState.depth}
                </span>
              </div>
              <div className="h-1 w-full bg-secondary rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-primary"
                  initial={{ width: "10%" }}
                  animate={{ 
                    width: sessionState.depth === "descriptive" ? "25%" : 
                           sessionState.depth === "diagnostic" ? "50%" : 
                           sessionState.depth === "reflective" ? "75%" : "100%" 
                  }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Emerging Themes */}
            <div>
              <label className="text-[10px] uppercase text-muted-foreground block mb-3">Emerging Themes</label>
              <div className="flex flex-wrap gap-2">
                {sessionState.themes.map((theme, i) => (
                  <motion.div
                    key={theme}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="text-xs px-2.5 py-1.5 bg-secondary/50 border border-border rounded-md text-foreground/80 shadow-sm"
                  >
                    {theme}
                  </motion.div>
                ))}
                {sessionState.themes.length === 0 && (
                  <span className="text-xs text-muted-foreground italic">Calibrating...</span>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="h-px bg-border/50" />

        {/* System Capabilities */}
        <section className="space-y-3 opacity-60 hover:opacity-100 transition-opacity">
           <div className="flex items-center gap-3 text-xs text-muted-foreground">
             <ShieldCheck className="w-4 h-4" />
             <span>Anonymity Guard Active</span>
           </div>
           <div className="flex items-center gap-3 text-xs text-muted-foreground">
             <Layers className="w-4 h-4" />
             <span>Cross-Pattern Matching</span>
           </div>
           <div className="flex items-center gap-3 text-xs text-muted-foreground">
             <GitBranch className="w-4 h-4" />
             <span>Bias Detection On</span>
           </div>
        </section>

      </div>
    </aside>
  );
}
