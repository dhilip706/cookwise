import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Database, Cpu, Layers, GitBranch } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the project · CookWise AI" },
      { name: "description", content: "CookWise AI — a full-stack DBMS portfolio project. Architecture, schema, and design philosophy." },
    ],
  }),
  component: About,
});

const tables = [
  { name: "users", cols: ["id PK", "email UQ", "name", "password_hash", "created_at"] },
  { name: "recipes", cols: ["id PK", "title", "slug UQ", "category_id FK", "difficulty", "time_min", "calories", "created_by FK"] },
  { name: "ingredients", cols: ["id PK", "name UQ", "unit", "calories_per_unit"] },
  { name: "recipe_ingredients", cols: ["recipe_id FK", "ingredient_id FK", "qty", "PK(recipe_id,ingredient_id)"] },
  { name: "categories", cols: ["id PK", "name UQ", "icon"] },
  { name: "favorites", cols: ["user_id FK", "recipe_id FK", "PK(user_id,recipe_id)"] },
  { name: "ratings", cols: ["id PK", "user_id FK", "recipe_id FK", "stars", "UQ(user_id,recipe_id)"] },
  { name: "reviews", cols: ["id PK", "user_id FK", "recipe_id FK", "body", "created_at"] },
  { name: "search_history", cols: ["id PK", "user_id FK", "query", "searched_at"] },
];

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-12 max-w-3xl">
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-2">About the project</div>
        <h1 className="font-serif text-6xl md:text-7xl leading-[0.95]">A DBMS project, served <span className="italic text-gradient">à la carte</span>.</h1>
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
          CookWise AI is a full-stack recipe recommendation platform built as a college Database Management Systems
          portfolio project. It demonstrates normalized relational design, foreign-key integrity, indexed queries,
          and a clean separation between React + TanStack Start on the frontend and a Node/Express + PostgreSQL
          stack on the backend — with optional Prisma ORM and an OpenAI placeholder for the AI assistant.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-4 gap-4 mb-16">
        {[
          { i: Cpu, l: "Frontend", v: "React · TanStack · Tailwind · Motion" },
          { i: Database, l: "Database", v: "PostgreSQL · 3NF · Prisma" },
          { i: Layers, l: "Backend", v: "Node.js · Express · REST" },
          { i: GitBranch, l: "AI", v: "OpenAI placeholder via gateway" },
        ].map(s => (
          <div key={s.l} className="glass-strong rounded-2xl p-6">
            <s.i className="size-5 text-primary mb-3" />
            <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">{s.l}</div>
            <div className="font-medium mt-1 text-sm leading-snug">{s.v}</div>
          </div>
        ))}
      </div>

      {/* Schema */}
      <section className="mb-16">
        <h2 className="font-serif text-5xl mb-3">Database schema</h2>
        <p className="text-muted-foreground max-w-2xl mb-8">
          9 normalized tables. Junction tables for many-to-many relations.
          Composite primary keys where it matters. Indexed on every foreign key and slug.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tables.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="glass rounded-2xl p-5 font-mono text-xs"
            >
              <div className="flex items-center gap-2 mb-3 pb-3 border-b border-border/40">
                <Database className="size-3.5 text-primary" />
                <span className="font-medium tracking-wide">{t.name}</span>
              </div>
              <ul className="space-y-1 text-muted-foreground">
                {t.cols.map(c => <li key={c}>· {c}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sample SQL */}
      <section className="mb-16">
        <h2 className="font-serif text-5xl mb-3">Sample queries</h2>
        <p className="text-muted-foreground max-w-2xl mb-8">
          The recommendation engine ranks recipes by ingredient overlap percentage, using a single CTE + GROUP BY.
        </p>
        <pre className="glass-strong rounded-2xl p-6 overflow-x-auto text-xs font-mono leading-relaxed">
{`-- Top recipes matching a user's pantry
WITH pantry AS (
  SELECT ingredient_id FROM user_pantry WHERE user_id = $1
)
SELECT
  r.id, r.title, r.slug,
  COUNT(ri.ingredient_id) FILTER (WHERE ri.ingredient_id IN (SELECT * FROM pantry))::float
    / COUNT(ri.ingredient_id) * 100 AS match_pct
FROM recipes r
JOIN recipe_ingredients ri ON ri.recipe_id = r.id
GROUP BY r.id
HAVING COUNT(ri.ingredient_id) FILTER (WHERE ri.ingredient_id IN (SELECT * FROM pantry)) > 0
ORDER BY match_pct DESC
LIMIT 10;

-- Trigger: increment review count + update avg rating
CREATE OR REPLACE FUNCTION update_recipe_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE recipes SET
    avg_rating = (SELECT AVG(stars) FROM ratings WHERE recipe_id = NEW.recipe_id),
    review_count = review_count + 1
  WHERE id = NEW.recipe_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_rating_update
AFTER INSERT ON ratings
FOR EACH ROW EXECUTE FUNCTION update_recipe_rating();`}
        </pre>
      </section>

      <section className="glass-strong rounded-3xl p-10 text-center">
        <h2 className="font-serif text-4xl mb-3">Built with ❤️ for DBMS class</h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Frontend is fully wired. Connect Lovable Cloud to provision PostgreSQL,
          enable auth, and turn the AI assistant into a real one — all without leaving the editor.
        </p>
      </section>
    </div>
  );
}
