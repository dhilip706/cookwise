import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Clock, Flame, Star } from "lucide-react";
import type { Recipe } from "@/lib/recipes";

export function RecipeCard({ recipe, index = 0, match }: { recipe: Recipe; index?: number; match?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
    >
      <Link
        to="/recipe/$slug"
        params={{ slug: recipe.slug }}
        className="group relative block rounded-2xl overflow-hidden glass shadow-card hover:shadow-elegant transition-all duration-500"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.title}
            loading="lazy"
            width={800} height={1000}
            className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          {match !== undefined && (
            <div className="absolute top-3 left-3 glass-strong rounded-full px-3 py-1 text-xs font-mono">
              <span className="text-primary">{match}%</span> match
            </div>
          )}
          <div className="absolute top-3 right-3 glass-strong rounded-full px-2.5 py-1 text-xs flex items-center gap-1">
            <Star className="size-3 fill-primary text-primary" />
            {recipe.rating}
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-primary mb-1.5">{recipe.category}</div>
            <h3 className="font-serif text-2xl leading-tight mb-1">{recipe.title}</h3>
            <p className="text-xs text-muted-foreground mb-3 line-clamp-1">{recipe.tagline}</p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Clock className="size-3" />{recipe.time}m</span>
              <span className="flex items-center gap-1"><Flame className="size-3" />{recipe.difficulty}</span>
              <span className="font-mono">{recipe.calories} kcal</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
