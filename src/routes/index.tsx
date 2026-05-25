import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, ChefHat, Zap, Heart, ScanSearch } from "lucide-react";
import hero from "@/assets/hero-dish.jpg";
import { recipes, categories } from "@/lib/recipes";
import { RecipeCard } from "@/components/site/RecipeCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CookWise AI — Smart Recipes & AI Cooking Assistant" },
      { name: "description", content: "Cook smarter. Match ingredients, browse recipes, and chat with an AI sous-chef." },
      { property: "og:title", content: "CookWise AI" },
      { property: "og:description", content: "Cook smarter with AI." },
    ],
  }),
  component: Home,
});

function Home() {
  const trending = recipes.filter(r => r.trending);
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero" />
        <div className="absolute inset-0 bg-glow opacity-60" />
        <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.18em]"
            >
              <span className="size-1.5 rounded-full bg-primary animate-pulse" />
              AI-powered · DBMS edition
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-6 font-serif text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight"
            >
              Cook like the<br />
              <span className="italic text-gradient">algorithm</span>{" "}
              loves you.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              Tell CookWise what's in your fridge. We'll match it against thousands of curated recipes,
              suggest the perfect dish, and walk you through every step with our AI sous-chef.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Link to="/explore" className="group inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-glow hover:shadow-elegant transition-shadow">
                Explore recipes <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/assistant" className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3.5 text-sm font-medium hover:bg-primary/5 transition-colors">
                <Sparkles className="size-4 text-primary" /> Try the AI assistant
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-12 grid grid-cols-3 gap-6 max-w-md"
            >
              {[
                { v: "12K+", l: "Recipes indexed" },
                { v: "9", l: "Normalized tables" },
                { v: "AI", l: "Sous-chef on call" },
              ].map(s => (
                <div key={s.l}>
                  <div className="font-serif text-3xl text-gradient">{s.v}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-10 bg-glow blur-3xl opacity-70" />
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-strong shadow-elegant">
              <img src={hero} alt="Saffron butter curry" width={1600} height={2000} className="size-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute bottom-6 left-6 right-6 glass-strong rounded-2xl p-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-primary">Featured</div>
                    <div className="font-serif text-2xl mt-1">Saffron Butter Curry</div>
                    <div className="text-xs text-muted-foreground mt-1">45 min · Medium · 4.9 ★</div>
                  </div>
                  <Link to="/recipe/$slug" params={{ slug: "saffron-butter-curry" }} className="size-11 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
                    <ArrowRight className="size-5 text-primary-foreground" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: ScanSearch, t: "Ingredient match engine", d: "Type what you have. Our SQL-backed engine ranks recipes by ingredient overlap %." },
            { icon: Sparkles, t: "AI cooking assistant", d: "Chat with an AI sous-chef that knows substitutions, timings and techniques." },
            { icon: ChefHat, t: "Curated by chefs", d: "Every recipe is reviewed, rated, and normalized to 3NF in our database." },
          ].map((f, i) => (
            <motion.div
              key={f.t}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-7 hover:bg-primary/5 transition-colors"
            >
              <div className="size-12 rounded-xl bg-gradient-primary grid place-items-center shadow-glow mb-5">
                <f.icon className="size-5 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-2xl mb-2">{f.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-2">Browse by mood</div>
            <h2 className="font-serif text-5xl">Pick your category</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            >
              <Link
                to="/explore" search={{ category: c.name } as never}
                className="block glass rounded-2xl p-6 text-center hover:bg-primary/5 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="text-4xl mb-2">{c.icon}</div>
                <div className="font-serif text-lg">{c.name}</div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TRENDING */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-2 flex items-center gap-2">
              <Zap className="size-3" /> Trending now
            </div>
            <h2 className="font-serif text-5xl">Tonight's most-cooked</h2>
          </div>
          <Link to="/explore" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {trending.map((r, i) => <RecipeCard key={r.id} recipe={r} index={i} />)}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-12">
        <div className="relative overflow-hidden rounded-3xl glass-strong p-12 md:p-20 text-center">
          <div className="absolute inset-0 bg-glow opacity-50" />
          <div className="relative">
            <Heart className="size-8 mx-auto text-primary mb-4" />
            <h2 className="font-serif text-5xl md:text-6xl max-w-3xl mx-auto leading-tight">
              Your kitchen, now with <span className="italic text-gradient">superpowers</span>.
            </h2>
            <p className="mt-5 text-muted-foreground max-w-xl mx-auto">
              Create an account to save favorites, get personalized recommendations, and unlock the AI assistant.
            </p>
            <Link to="/auth" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-7 py-4 text-sm font-medium text-primary-foreground shadow-glow">
              Get started — it's free <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
