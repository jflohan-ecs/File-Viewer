import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ExperienceProfileSchema, ExperienceProfile } from "@/lib/mock-agent";
import { Shell } from "@/components/layout/shell";
import { ArrowRight, Sparkles } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function SetupPage() {
  const [, setLocation] = useLocation();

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

  function onSubmit(data: ExperienceProfile) {
    // Store in localStorage for the prototype to pick up in the session
    localStorage.setItem("profound_profile", JSON.stringify(data));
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
              To effectively elicit your professional judgement, the Sense-Making Agent requires a baseline understanding of your operating context.
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border p-8 rounded-xl shadow-2xl">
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
                          <Input placeholder="e.g. Infrastructure, FinTech, Biotech" className="bg-background/50 border-border/50 h-12 text-base" {...field} />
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
                          <Input placeholder="e.g. Project Director, Lead Architect" className="bg-background/50 border-border/50 h-12 text-base" {...field} />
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
                        <Input placeholder="e.g. High-speed rail, Series B SaaS, Clinical Trials" className="bg-background/50 border-border/50 h-12 text-base" {...field} />
                      </FormControl>
                      <FormDescription>The specific class of projects you primarily deliver.</FormDescription>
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
                        <Input placeholder="e.g. Legal, Procurement, Regulatory Affairs" className="bg-background/50 border-border/50 h-12 text-base" {...field} />
                      </FormControl>
                      <FormDescription>Which departments do you experience the most friction with?</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full h-14 text-lg font-medium bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 group"
                >
                  Initialise Sense-Making Session
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </Form>
          </div>
        </motion.div>
      </div>
    </Shell>
  );
}
