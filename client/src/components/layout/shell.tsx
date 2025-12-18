import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import background from "@assets/generated_images/subtle_dark_abstract_mesh_gradient_texture.png";

export function Shell({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden font-sans selection:bg-primary/20">
      {/* Background Texture */}
      <div 
        className="fixed inset-0 z-0 opacity-40 pointer-events-none mix-blend-soft-light"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-border/40 backdrop-blur-md bg-background/80 flex items-center justify-between px-6 lg:px-12">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50">
            <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-foreground">Profound</span>
          <span className="text-muted-foreground text-sm font-mono mt-0.5 hidden sm:inline-block">/ Sense-Making Agent v1.0</span>
        </div>

        <nav className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link href="/" className={location === "/" ? "text-foreground" : "hover:text-foreground transition-colors"}>
            Configure
          </Link>
          <div className="h-4 w-px bg-border" />
          <span className={location === "/session" ? "text-primary" : "opacity-50"}>
            Session Active
          </span>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 pt-16 min-h-screen flex flex-col">
        {children}
      </main>
    </div>
  );
}
