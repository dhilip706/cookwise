import { createFileRoute } from "@tanstack/react-router";

import {
  motion,
  AnimatePresence,
} from "motion/react";

import {
  useState,
} from "react";

import {
  Send,
  Sparkles,
  ChefHat,
  X,
} from "lucide-react";

import { recipes } from "@/lib/recipes";

export const Route =
  createFileRoute("/assistant")({
    head: () => ({
      meta: [
        {
          title:
            "AI Assistant · CookWise AI",
        },

        {
          name: "description",

          content:
            "Chat with a real AI assistant powered by Gemini AI.",
        },
      ],
    }),

    component: Assistant,
  });

type Msg = {
  role: "user" | "ai";
  text: string;
};

const seed: Msg[] = [
  {
    role: "ai",

    text:
      "Hi! I'm CookWise AI. Ask me anything — cooking, coding, study help, productivity, health, recipes, or general knowledge.",
  },
];

const suggested = [
  "I have chicken, garlic, and cream — what should I make?",

  "Best frontend framework in 2026?",

  "Healthy high protein breakfast ideas",

  "How do I make crispy fries?",

  "Quick vegetarian dinner under 30 minutes?",

  "Explain React hooks simply",
];

export default function Assistant() {
  const [msgs, setMsgs] =
    useState<Msg[]>(seed);

  const [input, setInput] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [ingredients, setIngredients] =
    useState<string[]>([
      "chicken",
      "garlic",
      "cream",
      "saffron",
    ]);

  const [newIng, setNewIng] =
    useState("");

  // INGREDIENT MATCHING
  const matches = recipes
    .map((r) => {
      const have =
        r.ingredients.filter(
          (i) =>
            ingredients.some(
              (ing) =>
                i.name
                  .toLowerCase()
                  .includes(
                    ing.toLowerCase()
                  )
            )
        ).length;

      return {
        r,

        pct: Math.round(
          (have /
            r.ingredients.length) *
            100
        ),
      };
    })

    .filter((m) => m.pct > 10)

    .sort((a, b) => b.pct - a.pct)

    .slice(0, 3);

  // SEND MESSAGE
  const send = async (
    text: string
  ) => {
    if (!text.trim()) return;

    // USER MESSAGE
    setMsgs((m) => [
      ...m,
      {
        role: "user",
        text,
      },
    ]);

    setInput("");

    setLoading(true);

    try {
      // CALL AI BACKEND
      const res = await fetch(
        "http://localhost:5000/api/assistant",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            message: text,
          }),
        }
      );

      const data =
        await res.json();

      // AI RESPONSE
      setMsgs((m) => [
        ...m,
        {
          role: "ai",

          text:
            data.reply ||
            "No response from AI.",
        },
      ]);
    } catch (error) {
      console.log(error);

      setMsgs((m) => [
        ...m,
        {
          role: "ai",

          text:
            "AI server failed. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // ADD INGREDIENT
  const addIng = () => {
    if (
      newIng.trim() &&
      !ingredients.includes(
        newIng.trim()
      )
    ) {
      setIngredients([
        ...ingredients,
        newIng
          .trim()
          .toLowerCase(),
      ]);

      setNewIng("");
    }
  };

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
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-2 flex items-center gap-2">
          <Sparkles className="size-3" />

          Gemini AI Assistant
        </div>

        <h1 className="font-serif text-6xl md:text-7xl">
          Cook with AI
        </h1>

        <p className="mt-3 text-muted-foreground max-w-2xl">
          Ask anything — AI powered
          recipes, coding help,
          productivity, health,
          nutrition, and more.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* CHAT */}
        <div className="lg:col-span-2 glass-strong rounded-3xl flex flex-col h-[70vh] overflow-hidden">
          {/* TOP BAR */}
          <div className="flex items-center gap-3 px-6 py-4 border-b border-border/40">
            <div className="size-9 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
              <ChefHat className="size-4 text-primary-foreground" />
            </div>

            <div>
              <div className="font-medium">
                CookWise AI
              </div>

              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-sage animate-pulse" />

                Online · Gemini AI
                Powered
              </div>
            </div>
          </div>

          {/* MESSAGES */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
            <AnimatePresence initial={false}>
              {msgs.map(
                (m, i) => (
                  <motion.div
                    key={i}
                    initial={{
                      opacity: 0,
                      y: 10,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    className={`flex ${
                      m.role ===
                      "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        m.role ===
                        "user"
                          ? "bg-gradient-primary text-primary-foreground"
                          : "glass"
                      }`}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                )
              )}

              {/* LOADING */}
              {loading && (
                <motion.div
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  className="flex justify-start"
                >
                  <div className="glass rounded-2xl px-4 py-3 text-sm">
                    Thinking...
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* SUGGESTIONS */}
          <div className="px-6 pb-3 flex flex-wrap gap-2">
            {suggested.map(
              (s) => (
                <button
                  key={s}
                  onClick={() =>
                    send(s)
                  }
                  className="text-xs glass rounded-full px-3 py-1.5 hover:bg-primary/10 transition-colors"
                >
                  {s}
                </button>
              )
            )}
          </div>

          {/* INPUT */}
          <form
            onSubmit={(e) => {
              e.preventDefault();

              send(input);
            }}
            className="px-6 pb-6 pt-2 flex gap-2"
          >
            <input
              value={input}
              onChange={(e) =>
                setInput(
                  e.target.value
                )
              }
              placeholder="Ask me anything..."
              className="flex-1 rounded-xl bg-input/40 border border-border px-4 py-3 text-sm outline-none focus:border-primary/50"
            />

            <button
              type="submit"
              disabled={loading}
              className="size-12 rounded-xl bg-gradient-primary grid place-items-center shadow-glow hover:opacity-90 disabled:opacity-50"
            >
              <Send className="size-4 text-primary-foreground" />
            </button>
          </form>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-5">
          {/* PANTRY */}
          <div className="glass-strong rounded-2xl p-6">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-3">
              Pantry
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {ingredients.map(
                (i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 glass rounded-full px-3 py-1 text-xs"
                  >
                    {i}

                    <button
                      onClick={() =>
                        setIngredients(
                          ingredients.filter(
                            (x) =>
                              x !== i
                          )
                        )
                      }
                    >
                      <X className="size-3 text-muted-foreground hover:text-destructive" />
                    </button>
                  </span>
                )
              )}
            </div>

            <div className="flex gap-2">
              <input
                value={newIng}
                onChange={(e) =>
                  setNewIng(
                    e.target.value
                  )
                }
                onKeyDown={(e) =>
                  e.key ===
                    "Enter" &&
                  (e.preventDefault(),
                  addIng())
                }
                placeholder="Add ingredient..."
                className="flex-1 rounded-lg bg-input/40 border border-border px-3 py-2 text-sm outline-none"
              />

              <button
                onClick={addIng}
                className="px-3 rounded-lg bg-primary/10 text-primary text-sm"
              >
                Add
              </button>
            </div>
          </div>

          {/* SMART MATCHES */}
          <div className="glass-strong rounded-2xl p-6">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-3">
              Smart matches
            </div>

            <div className="space-y-2.5">
              {matches.map(
                (m) => (
                  <a
                    key={m.r.id}
                    href={`/recipe/${m.r.slug}`}
                    className="flex items-center gap-3 glass rounded-xl p-3 hover:bg-primary/5 transition-colors"
                  >
                    <img
                      src={
                        m.r.image
                      }
                      alt={
                        m.r.title
                      }
                      width={56}
                      height={56}
                      className="size-14 rounded-lg object-cover"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">
                        {
                          m.r.title
                        }
                      </div>

                      <div className="text-xs text-muted-foreground">
                        {m.r.time} min
                        ·{" "}
                        {
                          m.r
                            .difficulty
                        }
                      </div>
                    </div>

                    <div className="font-mono text-sm text-primary">
                      {m.pct}%
                    </div>
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}