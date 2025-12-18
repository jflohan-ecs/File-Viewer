import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ExperienceProfileSchema, ExperienceProfile } from "@/lib/mock-agent";
import { Shell } from "@/components/layout/shell";
import { ArrowRight, Sparkles, Upload, FileText, CheckCircle2, Loader2, AlertCircle, Mic, MicOff } from "lucide-react";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

type Step = "upload" | "analyzing" | "refine";

export default function SetupPage() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<Step>("upload");
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [enableVoice, setEnableVoice] = useState(false);

  const form = useForm<ExperienceProfile>({
    resolver: zodResolver(ExperienceProfileSchema),
    defaultValues: {
      sector: "",
      projectTypologies: "",
      coreExpertise: "",
      peripheryFunctions: "",
      contractContext: ""
    },
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setStep("analyzing");
      simulateAnalysis();
    }
  };

  const simulateAnalysis = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          // Pre-fill form with "extracted" data
          form.reset({
            sector: "Major Infrastructure & Rail",
            coreExpertise: "Senior Project Director",
            projectTypologies: "High-Speed Rail, Public-Private Partnerships",
            peripheryFunctions: "Legal, procurement, government oversight",
            contractContext: "NEC4 Target Cost"
          });
          setStep("refine");
        }, 800);
      }
      setAnalysisProgress(progress);
    }, 400);
  };

  function onSubmit(data: ExperienceProfile) {
    localStorage.setItem("profound_profile", JSON.stringify(data));
    // Persist voice preference
    localStorage.setItem("profound_voice_enabled", String(enableVoice));
    setLocation("/session");
  }

  return (
    <Shell>
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-2xl"
        >
          {/* Header Section */}
          <div className="text-center mb-12 space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 mb-4"
            >
              <Sparkles className="w-6 h-6 text-primary" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Context Configuration
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto leading-relaxed">
              {step === "upload" && "Upload your CV to let the agent extract your professional baseline."}
              {step === "analyzing" && "Deconstructing your experience profile..."}
              {step === "refine" && "I've analyzed your background. Please verify the extraction and answer one clarification."}
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl shadow-2xl overflow-hidden relative">
            
            <AnimatePresence mode="wait">
              {/* STEP 1: UPLOAD */}
              {step === "upload" && (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="p-12 text-center border-2 border-dashed border-border hover:border-primary/50 transition-colors m-4 rounded-lg bg-background/30 group cursor-pointer relative"
                >
                  <input 
                    type="file" 
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Upload className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-medium mb-2">Drop your CV or Resume here</h3>
                  <p className="text-sm text-muted-foreground mb-6">PDF, DOCX (Max 10MB)</p>
                  <Button variant="outline" className="relative z-0">
                    Select File
                  </Button>
                  
                  <div className="mt-8 pt-6 border-t border-border/40">
                    <button 
                      onClick={() => setStep("refine")}
                      className="text-xs text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest font-bold"
                    >
                      Skip Upload & Enter Manually
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: ANALYZING */}
              {step === "analyzing" && (
                <motion.div
                  key="analyzing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-12 text-center"
                >
                  <div className="w-24 h-24 mx-auto mb-8 relative">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" className="text-secondary" />
                      <circle 
                        cx="50" cy="50" r="45" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        className="text-primary transition-all duration-300 ease-out"
                        strokeDasharray="283"
                        strokeDashoffset={283 - (283 * analysisProgress) / 100}
                        transform="rotate(-90 50 50)"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center font-mono text-lg font-bold">
                      {analysisProgress}%
                    </div>
                  </div>
                  
                  <div className="space-y-2 h-16">
                    <AnimatePresence mode="wait">
                      {analysisProgress < 30 && (
                        <motion.div key="1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-muted-foreground">Reading document structure...</motion.div>
                      )}
                      {analysisProgress >= 30 && analysisProgress < 70 && (
                        <motion.div key="2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-muted-foreground">Extracting career timeline & topology...</motion.div>
                      )}
                      {analysisProgress >= 70 && (
                        <motion.div key="3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-muted-foreground">Synthesizing friction points...</motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: REFINE (FORM) */}
              {step === "refine" && (
                <motion.div
                  key="refine"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-8"
                >
                  {/* Generated Insight / Question */}
                  <div className="mb-8 p-4 bg-primary/5 border border-primary/20 rounded-lg flex gap-4 items-start">
                    <div className="shrink-0 mt-1 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <AlertCircle className="w-4 h-4" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-primary uppercase tracking-wide">Analysis Complete</h4>
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        I've extracted the baseline below. One missing signal: <strong className="text-foreground">What is the primary "silent killer" of project value in your specific sector?</strong> Please add that context in the last field.
                      </p>
                    </div>
                  </div>

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <FormField
                          control={form.control}
                          name="sector"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="uppercase text-xs font-bold tracking-wider text-muted-foreground">Sector / Industry</FormLabel>
                              <FormControl>
                                <Input className="bg-background/50 border-border/50 h-12 text-base font-medium text-foreground" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="coreExpertise"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="uppercase text-xs font-bold tracking-wider text-muted-foreground">Core Expertise</FormLabel>
                              <FormControl>
                                <Input className="bg-background/50 border-border/50 h-12 text-base font-medium text-foreground" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="projectTypologies"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="uppercase text-xs font-bold tracking-wider text-muted-foreground">Project Typologies</FormLabel>
                            <FormControl>
                              <Input className="bg-background/50 border-border/50 h-12 text-base text-foreground" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="peripheryFunctions"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="uppercase text-xs font-bold tracking-wider text-muted-foreground">Key Interface Functions</FormLabel>
                            <FormControl>
                              <Input className="bg-background/50 border-border/50 h-12 text-base text-foreground" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="p-4 rounded-lg bg-secondary/20 border border-secondary/50">
                        <FormField
                          control={form.control}
                          name="contractContext"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="uppercase text-xs font-bold tracking-wider text-primary">Contextual Gap (Required)</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="e.g. The disconnect between procurement and engineering timelines..." 
                                  className="bg-background border-border h-12 text-base" 
                                  {...field} 
                                />
                              </FormControl>
                              <FormDescription className="text-primary/70 text-xs">This will frame our initial line of questioning.</FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 rounded-lg bg-card border border-border">
                        <div className="space-y-1">
                          <Label className="text-sm font-medium">Voice Interaction Mode</Label>
                          <p className="text-xs text-muted-foreground">Have the agent ask questions verbally instead of just text.</p>
                        </div>
                        <Switch 
                          checked={enableVoice}
                          onCheckedChange={setEnableVoice}
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full h-14 text-lg font-medium bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 group"
                      >
                        Begin Session
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </form>
                  </Form>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>
      </div>
    </Shell>
  );
}
