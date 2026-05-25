import { createFileRoute } from "@tanstack/react-router";

import { motion } from "motion/react";

import {
  Search,
  SlidersHorizontal,
} from "lucide-react";

import {
  useState,
  useMemo,
  useEffect,
} from "react";

import {
  recipes as fallbackRecipes,
  categories,
} from "@/lib/recipes";

import { RecipeCard } from "@/components/site/RecipeCard";

export const Route =
  createFileRoute("/explore")({
    head: () => ({
      meta: [
        {
          title:
            "Explore Recipes · CookWise AI",
        },

        {
          name: "description",

          content:
            "Browse thousands of curated recipes by category, difficulty, and cooking time.",
        },
      ],
    }),

    component: Explore,
  });

function Explore() {
  const [q, setQ] = useState("");

  const [cat, setCat] =
    useState<string | null>(null);

  const [diff, setDiff] =
    useState<string | null>(null);

  const [recipes, setRecipes] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  // FETCH RECIPES FROM BACKEND
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/recipes"
        );

        const data = await res.json();

        // DATABASE RECIPES
        if (
          Array.isArray(data) &&
          data.length > 0
        ) {
          const formatted =
            data.map((r: any) => ({
              id: r.id,

              title: r.title,

              slug: r.slug,

              image: r.image,

              description:
                r.description,

              time: r.cooking_time,

              difficulty:
                r.difficulty,

              category: r.category,

              calories: r.calories,

              country: r.country,

              rating: 4.8,

              tags: [
                r.country?.toLowerCase(),
                r.category?.toLowerCase(),
              ],
            }));

          setRecipes(formatted);
        }

        // FALLBACK STATIC RECIPES
        else {
          setRecipes(fallbackRecipes);
        }
      } catch (error) {
        console.log(error);

        // FALLBACK IF API FAILS
        setRecipes(fallbackRecipes);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  // FILTERING
  const filtered = useMemo(() => {
    return recipes.filter((r) => {
      if (
        q &&
        !r.title
          .toLowerCase()
          .includes(q.toLowerCase()) &&
        !r.tags?.some((t: string) =>
          t.includes(q.toLowerCase())
        )
      )
        return false;

      if (cat && r.category !== cat)
        return false;

      if (
        diff &&
        r.difficulty !== diff
      )
        return false;

      return true;
    });
  }, [q, cat, diff, recipes]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* HEADER */}
      <motion.div
        initial={{
          opacity: 0,
          y: 16,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="mb-10"
      >
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-2">
          The library
        </div>

        <h1 className="font-serif text-6xl md:text-7xl">
          Explore recipes
        </h1>

        <p className="mt-3 text-muted-foreground max-w-2xl">
          {filtered.length} dishes ready
          to cook tonight. Search,
          filter, and dive in.
        </p>
      </motion.div>

      {/* SEARCH + FILTERS */}
      <div className="glass-strong rounded-2xl p-4 md:p-5 mb-10 flex flex-col md:flex-row gap-3 items-stretch md:items-center">
        {/* SEARCH */}
        <div className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-input/40 border border-border">
          <Search className="size-4 text-muted-foreground" />

          <input
            value={q}
            onChange={(e) =>
              setQ(e.target.value)
            }
            placeholder="Search by name, tag, cuisine..."
            className="flex-1 bg-transparent outline-none text-sm"
          />
        </div>

        {/* FILTERS */}
        <div className="flex gap-2 flex-wrap">
          <select
            value={cat ?? ""}
            onChange={(e) =>
              setCat(
                e.target.value || null
              )
            }
            className="px-4 py-2.5 rounded-xl bg-input/40 border border-border text-sm outline-none"
          >
            <option value="">
              All categories
            </option>

            {categories.map((c) => (
              <option
                key={c.name}
                value={c.name}
              >
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={diff ?? ""}
            onChange={(e) =>
              setDiff(
                e.target.value || null
              )
            }
            className="px-4 py-2.5 rounded-xl bg-input/40 border border-border text-sm outline-none"
          >
            <option value="">
              Any difficulty
            </option>

            <option value="Easy">
              Easy
            </option>

            <option value="Medium">
              Medium
            </option>

            <option value="Hard">
              Hard
            </option>
          </select>

          <button
            onClick={() => {
              setQ("");
              setCat(null);
              setDiff(null);
            }}
            className="px-4 py-2.5 rounded-xl glass text-sm flex items-center gap-2"
          >
            <SlidersHorizontal className="size-3.5" />

            Reset
          </button>
        </div>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="text-center py-20 text-muted-foreground">
          Loading recipes...
        </div>
      )}

      {/* RECIPES GRID */}
      {!loading && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((r, i) => (
              <RecipeCard
                key={r.id}
                recipe={r}
                index={i}
              />
            ))}
          </div>

          {/* EMPTY */}
          {filtered.length === 0 && (
            <div className="text-center py-24 text-muted-foreground">
              No recipes match those
              filters yet.
            </div>
          )}
        </>
      )}
    </div>
  );
}