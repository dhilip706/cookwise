import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

import { AuthProvider } from "@/context/AuthContext";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-hero px-4">
      <div className="max-w-md text-center glass-strong rounded-3xl p-10">
        <div className="font-serif text-8xl text-gradient">
          404
        </div>

        <h2 className="mt-4 font-serif text-2xl">
          Recipe not found
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          The dish you're looking for has slipped off the menu.
        </p>

        <Link
          to="/"
          className="mt-6 inline-flex rounded-xl bg-gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-glow"
        >
          Back to kitchen
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  console.error(error);

  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-hero px-4">
      <div className="max-w-md text-center glass-strong rounded-3xl p-10">
        <h1 className="font-serif text-2xl">
          Something burned in the kitchen
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Let's try that again.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-xl bg-gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
          >
            Try again
          </button>

          <a
            href="/"
            className="rounded-xl border border-border px-5 py-2.5 text-sm"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route =
  createRootRouteWithContext<{
    queryClient: QueryClient;
  }>()({
    head: () => ({
      meta: [
        { charSet: "utf-8" },

        {
          name: "viewport",
          content: "width=device-width, initial-scale=1",
        },

        {
          title:
            "CookWise AI — Smart Recipes & AI Cooking Assistant",
        },

        {
          name: "description",
          content:
            "Discover recipes, match ingredients, and cook with an AI sous-chef. A premium full-stack DBMS portfolio project.",
        },

        {
          name: "author",
          content: "CookWise AI",
        },

        {
          property: "og:title",
          content:
            "CookWise AI — Smart Recipes & AI Cooking Assistant",
        },

        {
          property: "og:description",
          content:
            "Discover recipes, match ingredients, and cook with an AI sous-chef.",
        },

        {
          property: "og:type",
          content: "website",
        },
      ],

      links: [
        {
          rel: "stylesheet",
          href: appCss,
        },
      ],
    }),

    shellComponent: RootShell,

    component: RootComponent,

    notFoundComponent: NotFoundComponent,

    errorComponent: ErrorComponent,
  });

function RootShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>

      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } =
    Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <div className="min-h-screen bg-background text-foreground">
          <Nav />

          <main className="pt-24">
            <Outlet />
          </main>

          <Footer />
        </div>
      </AuthProvider>
    </QueryClientProvider>
  );
}