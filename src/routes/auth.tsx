import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { Sparkles } from "lucide-react";

import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import { auth, googleProvider } from "@/lib/firebase";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [{ title: "Sign in · CookWise AI" }],
  }),
  component: Auth,
});

function Auth() {
  const navigate = useNavigate();

  const [mode, setMode] =
    useState<"signin" | "signup">("signin");

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // GOOGLE LOGIN
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      const result =
        await signInWithPopup(
          auth,
          googleProvider
        );

      const user = result.user;

      // SAVE USER TO MYSQL
      await fetch(
        "http://localhost:5000/api/users",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            firebase_uid: user.uid,
            name: user.displayName,
            email: user.email,
            profile_image: user.photoURL,
            auth_provider: "google",
          }),
        }
      );

      alert(
        `Welcome ${user.displayName}`
      );

      navigate({
        to: "/dashboard",
      });
    } catch (error: any) {
      console.error(error);

      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // EMAIL LOGIN / SIGNUP
  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      // SIGNUP
      if (mode === "signup") {
        const userCredential =
          await createUserWithEmailAndPassword(
            auth,
            email,
            password
          );

        await updateProfile(
          userCredential.user,
          {
            displayName: name,
          }
        );

        // SAVE USER TO MYSQL
        await fetch(
          "http://localhost:5000/api/users",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              firebase_uid:
                userCredential.user.uid,

              name,

              email,

              profile_image: "",

              auth_provider:
                "email",
            }),
          }
        );

        alert(
          "Account created successfully"
        );

        navigate({
          to: "/dashboard",
        });
      }

      // LOGIN
      else {
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

        alert("Login successful");

        navigate({
          to: "/dashboard",
        });
      }
    } catch (error: any) {
      console.error(error);

      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] bg-hero flex items-center justify-center px-6 py-16">
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="w-full max-w-md glass-strong rounded-3xl p-8 shadow-elegant"
      >
        <div className="flex items-center gap-2 mb-6">
          <div className="size-10 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
            <Sparkles className="size-4 text-primary-foreground" />
          </div>

          <div className="font-serif text-2xl">
            CookWise AI
          </div>
        </div>

        <h1 className="font-serif text-4xl mb-2">
          {mode === "signin"
            ? "Welcome back"
            : "Create account"}
        </h1>

        <p className="text-sm text-muted-foreground mb-6">
          {mode === "signin"
            ? "Sign in to access your recipes and AI assistant."
            : "Join CookWise — recipes, AI, and a smarter kitchen."}
        </p>

        <form
          className="space-y-3"
          onSubmit={handleSubmit}
        >
          {mode === "signup" && (
            <input
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              placeholder="Full name"
              className="w-full rounded-xl bg-input/40 border border-border px-4 py-3 text-sm outline-none focus:border-primary/50"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full rounded-xl bg-input/40 border border-border px-4 py-3 text-sm outline-none focus:border-primary/50"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full rounded-xl bg-input/40 border border-border px-4 py-3 text-sm outline-none focus:border-primary/50"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-primary py-3 text-sm font-medium text-primary-foreground shadow-glow"
          >
            {loading
              ? "Please wait..."
              : mode === "signin"
              ? "Sign in"
              : "Create account"}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
          <div className="flex-1 h-px bg-border" />
          OR
          <div className="flex-1 h-px bg-border" />
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full rounded-xl glass py-3 text-sm hover:bg-primary/5 transition-colors"
        >
          Continue with Google
        </button>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          {mode === "signin"
            ? "Don't have an account? "
            : "Already have an account? "}

          <button
            onClick={() =>
              setMode(
                mode === "signin"
                  ? "signup"
                  : "signin"
              )
            }
            className="text-primary hover:underline"
          >
            {mode === "signin"
              ? "Sign up"
              : "Sign in"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}