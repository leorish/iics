import { PageTransition } from "../components/PageTransition";
import { motion, AnimatePresence } from "framer-motion";
import { courses } from "../data/mockData";
import { Code2, Palette, Shield, Database, Megaphone, TrendingUp, GraduationCap, ArrowRight, Clock, CheckCircle2, Search, X } from "lucide-react";
import { cn } from "../lib/utils";
import { Link } from "react-router-dom";
import { useState, useMemo } from "react";

const IconMap: Record<string, React.ComponentType<{ size: number; strokeWidth?: number }>> = {
  Megaphone, Code2, Palette, Shield, Database, TrendingUp, GraduationCap
};

const highlights = [
  "Industry-expert trainers with real-world experience",
  "Practical, project-based learning approach",
  "Flexible batch timings — morning, afternoon & evening",
  "Government-recognized NIELIT certification available",
  "100% placement assistance after course completion",
  "Modern labs with individual computer systems",
];

const ALL_CATEGORY = "All";

export default function Courses() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(courses.map(c => c.category)));
    return [ALL_CATEGORY, ...cats.sort()];
  }, []);

  const filtered = useMemo(() => {
    return courses.filter(course => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q);
      const matchesCategory =
        activeCategory === ALL_CATEGORY || course.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto pt-8 pb-14">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-700 text-sm font-semibold mb-6 uppercase tracking-wider">
            Course Catalog
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif font-medium text-[var(--color-ink)] mb-6 leading-tight">
            Career-Focused <span className="italic text-orange-600">Programs</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xl text-gray-500 font-light leading-relaxed">
            Discover our range of industry-oriented courses designed to launch and accelerate your IT career in 2026.
          </motion.p>
        </div>

        {/* Search + Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="mb-10 space-y-5">
          {/* Search bar */}
          <div className="relative max-w-xl mx-auto">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search courses by title or description…"
              className="w-full pl-11 pr-11 py-4 rounded-2xl border border-gray-200 bg-white text-[var(--color-ink)] placeholder-gray-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all shadow-sm text-sm"
            />
            {search && (
              <button onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                <X size={18} />
              </button>
            )}
          </div>

          {/* Category filter pills */}
          <div className="flex gap-2 flex-wrap justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-medium transition-all border",
                  activeCategory === cat
                    ? "bg-orange-600 text-white border-orange-600 shadow-md shadow-orange-600/20"
                    : "bg-white text-gray-600 border-gray-200 hover:border-orange-500 hover:text-orange-600"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Result count */}
          {(search || activeCategory !== ALL_CATEGORY) && (
            <p className="text-center text-sm text-gray-400">
              {filtered.length === 0
                ? "No courses match your search."
                : `Showing ${filtered.length} of ${courses.length} course${filtered.length !== 1 ? "s" : ""}`}
            </p>
          )}
        </motion.div>

        {/* Courses Grid */}
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            <motion.div
              layout
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24"
            >
              {filtered.map((course, idx) => {
                const Icon = IconMap[course.icon] || Code2;
                return (
                  <motion.div
                    key={course.id}
                    layout
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92, y: 20 }}
                    transition={{ delay: idx * 0.06, duration: 0.4 }}
                    whileHover={{ y: -10, scale: 1.03, boxShadow: "0 30px 60px -10px rgba(234,88,12,0.28)" }}
                    className="group bg-white rounded-[32px] overflow-hidden border border-gray-100 flex flex-col cursor-pointer"
                    style={{ transformOrigin: "center bottom" }}
                  >
                    <Link to={`/courses/${course.id}`} className="flex flex-col flex-1">
                      <div className="relative h-52 overflow-hidden">
                        <img src={course.image} alt={course.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                        <div className={cn("absolute top-4 left-4 w-12 h-12 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br shadow-lg transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110", course.color)}>
                          <Icon size={24} strokeWidth={1.5} />
                        </div>
                        <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-gray-700 border border-white">
                          {course.category}
                        </div>
                        <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--color-ink)]">
                          <Clock size={12} /> {course.duration}
                        </div>
                      </div>
                      <div className="p-8 flex flex-col flex-1">
                        <h3 className="text-2xl font-serif font-medium text-[var(--color-ink)] mb-3 group-hover:text-orange-600 transition-colors">{course.title}</h3>
                        <p className="text-gray-500 leading-relaxed flex-1 mb-6 text-sm">{course.description}</p>
                        <div className="flex items-center gap-2 text-orange-600 font-semibold text-sm group/link">
                          View Details <ArrowRight size={15} className="group-hover/link:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-24 mb-24"
            >
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-2xl font-serif font-medium text-[var(--color-ink)] mb-2">No courses found</h3>
              <p className="text-gray-400 mb-6">Try adjusting your search or selecting a different category.</p>
              <button
                onClick={() => { setSearch(""); setActiveCategory(ALL_CATEGORY); }}
                className="px-6 py-3 rounded-full bg-orange-600 text-white font-medium hover:bg-orange-700 transition-colors text-sm"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Why IICS highlight */}
        <div className="bg-[var(--color-ink)] rounded-[40px] p-10 md:p-16 mb-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none" />
          <div className="grid lg:grid-cols-2 gap-12 relative z-10 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif font-medium text-white mb-6">Why Train at <span className="italic text-orange-400">IICS?</span></h2>
              <p className="text-zinc-400 text-lg font-light leading-relaxed mb-8">Every IICS course is designed with a single goal: to get you job-ready in the fastest, most practical way possible.</p>
              <Link to="/register" className="inline-flex items-center gap-2 bg-orange-600 text-white px-8 py-4 rounded-full font-medium hover:bg-orange-700 transition-all">
                Apply for Admission <ArrowRight size={18} />
              </Link>
            </div>
            <div className="space-y-4">
              {highlights.map((h, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 text-zinc-300">
                  <CheckCircle2 size={20} className="text-orange-400 flex-shrink-0" />
                  <span>{h}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Strip */}
        <div className="text-center pb-24">
          <h2 className="text-3xl font-serif font-medium mb-4">Not sure which course is right for you?</h2>
          <p className="text-gray-500 mb-8 text-lg font-light">Talk to our admission counselor for a free career guidance session.</p>
          <a href="tel:09540299944" className="inline-flex items-center gap-2 bg-orange-600 text-white px-8 py-4 rounded-full font-medium hover:bg-orange-700 transition-all text-lg">
            Call +91 9540 299 944
          </a>
        </div>
      </div>
    </PageTransition>
  );
}
