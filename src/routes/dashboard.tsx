import { createFileRoute, Navigate } from "@tanstack/react-router";
import { motion } from "motion/react";

import {
  TrendingUp,
  Heart,
  Clock,
  ChefHat,
} from "lucide-react";

import { recipes } from "@/lib/recipes";

import { useAuth } from "@/context/AuthContext";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      {
        title: "Dashboard · CookWise AI",
      },
    ],
  }),

  component: Dashboard,
});

function Dashboard() {
  const { user, loading } = useAuth();

  // PROTECTED ROUTE
  if (!loading && !user) {
    return <Navigate to="/auth" />;
  }

  const stats = [
    {
      l: "Recipes cooked",
      v: 24,
      i: ChefHat,
    },

    {
      l: "Saved favorites",
      v: 12,
      i: Heart,
    },

    {
      l: "Hours in kitchen",
      v: 38,
      i: Clock,
    },

    {
      l: "Streak",
      v: "7 days",
      i: TrendingUp,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <div className="flex items-center gap-4 mb-5">
          <img
            src={
              user?.photoURL ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                user?.displayName || "Chef"
              )}&background=ff9800&color=fff`
            }
            alt="profile"
            className="w-16 h-16 rounded-full object-cover border border-primary/20"
          />

          <div>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-1">
              Welcome back
            </div>

            <h1 className="font-serif text-5xl md:text-6xl leading-none">
              {user?.displayName || "Chef"}
            </h1>

            <p className="text-muted-foreground mt-2">
              {user?.email}
            </p>
          </div>
        </div>
      </motion.div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {stats.map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: i * 0.05,
            }}
            className="glass-strong rounded-2xl p-6"
          >
            <s.i className="size-5 text-primary mb-3" />

            <div className="font-serif text-4xl text-gradient">
              {s.v}
            </div>

            <div className="text-xs text-muted-foreground mt-1">
              {s.l}
            </div>
          </motion.div>
        ))}
      </div>

      {/* MAIN GRID */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* MEAL PLANNER */}
        <div className="lg:col-span-2 glass-strong rounded-2xl p-7">
          <h2 className="font-serif text-3xl mb-5">
            Meal planner · This week
          </h2>

          <div className="grid grid-cols-7 gap-2">
            {[
              "Mon",
              "Tue",
              "Wed",
              "Thu",
              "Fri",
              "Sat",
              "Sun",
            ].map((d, i) => {
              const r =
                recipes[i % recipes.length];

              return (
                <div
                  key={d}
                  className="glass rounded-xl p-3"
                >
                  <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground mb-2">
                    {d}
                  </div>

                  <div className="aspect-square rounded-lg overflow-hidden mb-2">
                    <img
                      src={r.image}
                      alt={r.title}
                      className="size-full object-cover"
                    />
                  </div>

                  <div className="text-xs leading-tight line-clamp-2">
                    {r.title}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RECENTLY VIEWED */}
        <div className="glass-strong rounded-2xl p-7">
          <h2 className="font-serif text-3xl mb-5">
            Recently viewed
          </h2>

          <div className="space-y-3">
            {recipes.slice(0, 4).map((r) => (
              <a
                key={r.id}
                href={`/recipe/${r.slug}`}
                className="flex gap-3 glass rounded-xl p-3 hover:bg-primary/5 transition-colors"
              >
                <img
                  src={r.image}
                  alt={r.title}
                  className="size-14 rounded-lg object-cover"
                />

                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">
                    {r.title}
                  </div>

                  <div className="text-xs text-muted-foreground">
                    {r.time} min
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}