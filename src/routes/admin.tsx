import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Edit, Trash2, Plus, Users, BookOpen, BarChart3, Shield } from "lucide-react";
import { recipes } from "@/lib/recipes";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin · CookWise AI" }] }),
  component: Admin,
});

function Admin() {
  const kpis = [
    { l: "Total recipes", v: recipes.length * 178, i: BookOpen },
    { l: "Active users", v: "4,210", i: Users },
    { l: "Avg rating", v: "4.8 ★", i: BarChart3 },
    { l: "Admin role", v: "Owner", i: Shield },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex items-center justify-between mb-10">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-2">Control room</div>
          <h1 className="font-serif text-6xl">Admin dashboard</h1>
        </motion.div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow">
          <Plus className="size-4" /> Add recipe
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {kpis.map(k => (
          <div key={k.l} className="glass-strong rounded-2xl p-6">
            <k.i className="size-5 text-primary mb-3" />
            <div className="font-serif text-4xl text-gradient">{k.v}</div>
            <div className="text-xs text-muted-foreground mt-1">{k.l}</div>
          </div>
        ))}
      </div>

      <div className="glass-strong rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-border/40">
          <h2 className="font-serif text-3xl">Recipes</h2>
          <p className="text-xs text-muted-foreground mt-1">Manage the catalog. Edit, delete, or feature any dish.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs font-mono uppercase tracking-[0.15em] text-muted-foreground bg-muted/20">
              <tr>
                <th className="text-left px-6 py-3">Recipe</th>
                <th className="text-left px-6 py-3">Category</th>
                <th className="text-left px-6 py-3">Difficulty</th>
                <th className="text-left px-6 py-3">Time</th>
                <th className="text-left px-6 py-3">Rating</th>
                <th className="text-right px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recipes.map(r => (
                <tr key={r.id} className="border-t border-border/30 hover:bg-primary/5 transition-colors">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <img src={r.image} alt={r.title} className="size-10 rounded-lg object-cover" />
                      <span className="font-medium">{r.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-muted-foreground">{r.category}</td>
                  <td className="px-6 py-3 text-muted-foreground">{r.difficulty}</td>
                  <td className="px-6 py-3 font-mono text-xs">{r.time}m</td>
                  <td className="px-6 py-3">{r.rating} ★</td>
                  <td className="px-6 py-3 text-right">
                    <button className="size-8 rounded-lg hover:bg-primary/10 inline-grid place-items-center mr-1"><Edit className="size-3.5" /></button>
                    <button className="size-8 rounded-lg hover:bg-destructive/10 inline-grid place-items-center"><Trash2 className="size-3.5 text-destructive" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
