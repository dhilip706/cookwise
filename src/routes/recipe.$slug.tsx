import {
  createFileRoute,
  Link,
  useParams,
} from "@tanstack/react-router";

import { motion } from "motion/react";

import {
  Clock,
  Flame,
  Star,
  Heart,
  Users,
  ChevronLeft,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import { auth } from "@/lib/firebase";

import {
  recipes as fallbackRecipes,
} from "@/lib/recipes";

export const Route =
  createFileRoute("/recipe/$slug")({
    component: RecipeDetail,
  });

function RecipeDetail() {
  const { slug } = useParams({
    from: "/recipe/$slug",
  });

  const [recipe, setRecipe] =
    useState<any>(null);

  const [related, setRelated] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  // FAVORITE FUNCTION
  const handleFavorite = async () => {
    try {
      const currentUser =
        auth.currentUser;

      if (!currentUser) {
        alert("Please login first");
        return;
      }

      // GET USERS
      const usersRes = await fetch(
        "http://localhost:5000/api/users"
      );

      const users =
        await usersRes.json();

      // FIND MYSQL USER
      const dbUser = users.find(
        (u: any) =>
          u.email ===
          currentUser.email
      );

      if (!dbUser) {
        alert("User not found");
        return;
      }

      // SAVE FAVORITE
      await fetch(
        "http://localhost:5000/api/favorites",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            user_id: dbUser.id,
            recipe_id: recipe.id,
          }),
        }
      );

      alert(
        "Recipe added to favorites"
      );
    } catch (error) {
      console.log(error);

      alert(
        "Failed to save favorite"
      );
    }
  };

  // FETCH RECIPE
  useEffect(() => {
    const fetchRecipe =
      async () => {
        try {
          const res = await fetch(
            `http://localhost:5000/api/recipes/${slug}`
          );

          if (!res.ok)
            throw new Error(
              "Recipe not found"
            );

          const data =
            await res.json();

          const formatted = {
            id: data.id,

            title: data.title,

            slug: data.slug,

            image: data.image,

            tagline:
              data.description,

            category:
              data.category,

            difficulty:
              data.difficulty,

            time:
              data.cooking_time,

            calories:
              data.calories,

            country:
              data.country,

            rating: 4.8,

            reviews: 124,

            protein: 22,

            carbs: 40,

            fat: 12,

            tags: [
              data.country,
              data.category,
            ],

            ingredients: [
              {
                name:
                  "Main Ingredients",
                qty: "As needed",
              },
            ],

            steps: [
              "Prepare all ingredients carefully.",
              "Cook according to recipe instructions.",
              "Serve hot and enjoy.",
            ],
          };

          setRecipe(formatted);

          // RELATED RECIPES
          const relatedRes =
            await fetch(
              "http://localhost:5000/api/recipes"
            );

          const relatedData =
            await relatedRes.json();

          const relatedFormatted =
            relatedData
              .filter(
                (r: any) =>
                  r.slug !== slug &&
                  r.category ===
                    data.category
              )
              .slice(0, 3)
              .map((r: any) => ({
                id: r.id,
                title: r.title,
                slug: r.slug,
                image: r.image,
                time: r.cooking_time,
                difficulty:
                  r.difficulty,
              }));

          setRelated(
            relatedFormatted
          );
        } catch (error) {
          console.log(error);

          // FALLBACK
          const fallback =
            fallbackRecipes.find(
              (r) =>
                r.slug === slug
            );

          if (fallback) {
            setRecipe(fallback);

            setRelated(
              fallbackRecipes
                .filter(
                  (r) =>
                    r.slug !==
                      fallback.slug &&
                    r.category ===
                      fallback.category
                )
                .slice(0, 3)
            );
          }
        } finally {
          setLoading(false);
        }
      };

    fetchRecipe();
  }, [slug]);

  // LOADING
  if (loading) {
    return (
      <div className="py-32 text-center text-muted-foreground">
        Loading recipe...
      </div>
    );
  }

  // NOT FOUND
  if (!recipe) {
    return (
      <div className="py-32 text-center font-serif text-3xl">
        Recipe not found
      </div>
    );
  }

  return (
    <article className="pb-20">
      {/* HERO */}
      <div className="relative h-[70vh] overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="size-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />

        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-12">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary mb-4"
          >
            <ChevronLeft className="size-3" />
            Back to explore
          </Link>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-3">
              {recipe.category} ·{" "}
              {recipe.tags?.join(
                " · "
              )}
            </div>

            <h1 className="font-serif text-6xl md:text-8xl leading-[0.95]">
              {recipe.title}
            </h1>

            <p className="mt-4 text-xl text-muted-foreground max-w-2xl">
              {recipe.tagline}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 -mt-10 relative">
        {/* STATS */}
        <div className="glass-strong rounded-2xl p-6 grid grid-cols-2 md:grid-cols-5 gap-4 shadow-elegant">
          {[
            {
              i: Clock,
              l: "Time",
              v: `${recipe.time} min`,
            },

            {
              i: Flame,
              l: "Difficulty",
              v: recipe.difficulty,
            },

            {
              i: Star,
              l: "Rating",
              v: `${recipe.rating}`,
            },

            {
              i: Users,
              l: "Serves",
              v: "4 people",
            },

            {
              i: Heart,
              l: "Saved by",
              v: "12.4k",
            },
          ].map((s) => (
            <div
              key={s.l}
              className="flex items-center gap-3"
            >
              <div className="size-10 rounded-xl bg-primary/10 grid place-items-center">
                <s.i className="size-4 text-primary" />
              </div>

              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                  {s.l}
                </div>

                <div className="text-sm font-medium">
                  {s.v}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BODY */}
        <div className="mt-12 grid lg:grid-cols-3 gap-10">
          {/* INGREDIENTS */}
          <aside className="lg:col-span-1">
            <div className="glass rounded-2xl p-7 sticky top-28">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-4">
                Ingredients
              </div>

              <ul className="space-y-3">
                {recipe.ingredients?.map(
                  (
                    ing: any,
                    i: number
                  ) => (
                    <li
                      key={i}
                      className="flex items-baseline justify-between gap-4 pb-3 border-b border-border/40 last:border-0"
                    >
                      <span className="text-sm">
                        {ing.name}
                      </span>

                      <span className="text-xs font-mono text-muted-foreground">
                        {ing.qty}
                      </span>
                    </li>
                  )
                )}
              </ul>

              <button
                onClick={
                  handleFavorite
                }
                className="mt-6 w-full rounded-xl bg-gradient-primary py-3 text-sm font-medium text-primary-foreground shadow-glow"
              >
                Save to favorites
              </button>
            </div>
          </aside>

          {/* METHOD */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="font-serif text-4xl mb-6">
                Method
              </h2>

              <ol className="space-y-5">
                {recipe.steps?.map(
                  (
                    s: string,
                    i: number
                  ) => (
                    <motion.li
                      key={i}
                      initial={{
                        opacity: 0,
                        x: -10,
                      }}
                      whileInView={{
                        opacity: 1,
                        x: 0,
                      }}
                      viewport={{
                        once: true,
                      }}
                      transition={{
                        delay:
                          i * 0.08,
                      }}
                      className="flex gap-5 glass rounded-2xl p-5"
                    >
                      <div className="font-serif text-4xl text-gradient leading-none w-12 shrink-0">
                        0{i + 1}
                      </div>

                      <p className="text-base leading-relaxed pt-1">
                        {s}
                      </p>
                    </motion.li>
                  )
                )}
              </ol>
            </section>

            {/* RELATED */}
            {related.length > 0 && (
              <section>
                <h2 className="font-serif text-4xl mb-6">
                  You'll also love
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {related.map(
                    (r) => (
                      <Link
                        key={r.id}
                        to="/recipe/$slug"
                        params={{
                          slug: r.slug,
                        }}
                        className="group glass rounded-2xl overflow-hidden block"
                      >
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={
                              r.image
                            }
                            alt={
                              r.title
                            }
                            className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        <div className="p-5">
                          <div className="font-serif text-2xl">
                            {r.title}
                          </div>

                          <div className="text-xs text-muted-foreground mt-1">
                            {r.time} min
                            ·{" "}
                            {
                              r.difficulty
                            }
                          </div>
                        </div>
                      </Link>
                    )
                  )}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}