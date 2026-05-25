import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

import { useAuth } from "@/context/AuthContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/assistant", label: "AI Assistant" },
  { to: "/favorites", label: "Favorites" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/about", label: "About" },
];

export function Nav() {
  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });

  const { user, logout } = useAuth();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className="fixed top-0 left-0 right-0 z-50 px-4 pt-4"
    >
      <div className="mx-auto max-w-7xl glass-strong rounded-2xl px-5 py-3 flex items-center justify-between shadow-elegant">
        {/* LOGO */}
        <Link
          to="/"
          className="flex items-center gap-2 group"
        >
          <div className="size-9 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
            <Sparkles className="size-4 text-primary-foreground" />
          </div>

          <div className="leading-tight">
            <div className="font-serif text-xl tracking-tight">
              CookWise
            </div>

            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              AI · v1.0
            </div>
          </div>
        </Link>

        {/* NAV LINKS */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.to;

            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative px-3.5 py-2 text-sm rounded-lg transition-colors ${
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg bg-primary/10 border border-primary/20"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                <span className="relative">
                  {l.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {/* USER IMAGE */}
              <div className="hidden sm:flex items-center gap-3">
                <img
  src={
    user.photoURL ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user.displayName || "User"
    )}&background=ff9800&color=fff`
  }
  alt="profile"
  onError={(e) => {
    e.currentTarget.src =
      `https://ui-avatars.com/api/?name=${encodeURIComponent(
        user.displayName || "User"
      )}&background=ff9800&color=fff`;
  }}
  className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-primary/20 object-cover bg-black"
/>

                <div className="hidden lg:block">
                  <p className="text-sm font-medium">
                    {user.displayName || "Chef"}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* LOGOUT */}
              <button
                onClick={logout}
                className="text-sm px-4 py-2 rounded-xl border border-border hover:bg-primary/10 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {/* SIGN IN */}
              <Link
                to="/auth"
                className="hidden sm:inline-flex text-sm px-4 py-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                Sign in
              </Link>

              {/* GET STARTED */}
              <Link
                to="/auth"
                className="text-sm px-4 py-2 rounded-xl bg-gradient-primary text-primary-foreground font-medium shadow-glow hover:opacity-90 transition-opacity"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.header>
  );
}