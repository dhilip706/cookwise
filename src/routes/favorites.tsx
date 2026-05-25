import { createFileRoute } from "@tanstack/react-router";

import { RecipeCard } from "@/components/site/RecipeCard";

import { motion } from "motion/react";

import { Heart } from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import { auth } from "@/lib/firebase";

export const Route =
  createFileRoute("/favorites")({
    head: () => ({
      meta: [
        {
          title:
            "Favorites · CookWise AI",
        },
      ],
    }),

    component: Favorites,
  });

function Favorites() {
  const [faves, setFaves] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchFavorites =
      async () => {
        try {
          const currentUser =
            auth.currentUser;

          if (!currentUser) {
            setLoading(false);
            return;
          }

          // GET USERS
          const usersRes =
            await fetch(
              "http://localhost:5000/api/users"
            );

          const users =
            await usersRes.json();

          // FIND MYSQL USER
          const dbUser =
            users.find(
              (u: any) =>
                u.email ===
                currentUser.email
            );

          if (!dbUser) {
            setLoading(false);
            return;
          }

          // GET FAVORITES
          const favRes =
            await fetch(
              `http://localhost:5000/api/favorites/${dbUser.id}`
            );

          const data =
            await favRes.json();

          const formatted =
            data.map(
              (r: any) => ({
                id: r.id,

                title:
                  r.title,

                slug:
                  r.slug,

                image:
                  r.image,

                description:
                  r.description,

                time:
                  r.cooking_time,

                difficulty:
                  r.difficulty,

                category:
                  r.category,

                calories:
                  r.calories,

                country:
                  r.country,

                rating: 4.8,

                tags: [
                  r.country,
                  r.category,
                ],
              })
            );

          setFaves(formatted);
        } catch (error) {
          console.log(error);
        } finally {
          setLoading(false);
        }
      };

    fetchFavorites();
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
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
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-2 flex items-center gap-2">
          <Heart className="size-3 fill-primary" />

          Your collection
        </div>

        <h1 className="font-serif text-6xl md:text-7xl">
          Favorites
        </h1>

        <p className="mt-3 text-muted-foreground">
          {faves.length} recipes
          saved for later.
        </p>
      </motion.div>

      {/* LOADING */}
      {loading && (
        <div className="text-center py-20 text-muted-foreground">
          Loading favorites...
        </div>
      )}

      {/* FAVORITES */}
      {!loading && (
        <>
          {faves.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {faves.map(
                (r, i) => (
                  <RecipeCard
                    key={r.id}
                    recipe={r}
                    index={i}
                  />
                )
              )}
            </div>
          ) : (
            <div className="text-center py-24 text-muted-foreground">
              No favorite recipes yet.
            </div>
          )}
        </>
      )}
    </div>
  );
}