import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-border/50 mt-32">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-serif text-3xl">CookWise<span className="text-gradient">.</span>AI</div>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm">
            A smart cooking assistant platform — recipes, ingredient matching, and an AI sous-chef in your pocket.
          </p>
          <p className="mt-6 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground/60">
            A DBMS portfolio project · 2026
          </p>
        </div>
        <div>
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">Product</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/explore" className="hover:text-primary transition-colors">Explore</Link></li>
            <li><Link to="/assistant" className="hover:text-primary transition-colors">AI Assistant</Link></li>
            <li><Link to="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground mb-3">Project</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-primary transition-colors">About</Link></li>
            <li><Link to="/admin" className="hover:text-primary transition-colors">Admin</Link></li>
            <li><Link to="/auth" className="hover:text-primary transition-colors">Sign in</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
