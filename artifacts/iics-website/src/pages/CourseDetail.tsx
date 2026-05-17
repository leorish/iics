import { useParams, Link, useNavigate } from "react-router-dom";
import { PageTransition } from "../components/PageTransition";
import { motion } from "framer-motion";
import { courses } from "../data/mockData";
import {
  Code2, Palette, Shield, Database, Megaphone, TrendingUp, GraduationCap,
  Clock, ArrowRight, ChevronLeft, CheckCircle2, Briefcase, BookOpen, Star, Layers
} from "lucide-react";
import { cn } from "../lib/utils";

const IconMap: Record<string, React.ComponentType<{ size: number; strokeWidth?: number }>> = {
  Megaphone, Code2, Palette, Shield, Database, TrendingUp, GraduationCap
};

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const course = courses.find(c => c.id === id);

  if (!course) {
    return (
      <PageTransition>
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-32">
          <div className="text-6xl mb-6">📭</div>
          <h1 className="text-3xl font-serif font-medium text-[var(--color-ink)] mb-3">Course Not Found</h1>
          <p className="text-gray-400 mb-8">The course you're looking for doesn't exist or may have moved.</p>
          <Link to="/courses" className="inline-flex items-center gap-2 bg-orange-600 text-white px-8 py-4 rounded-full font-medium hover:bg-orange-700 transition-all">
            <ChevronLeft size={18} /> Back to Courses
          </Link>
        </div>
      </PageTransition>
    );
  }

  const Icon = IconMap[course.icon] || Code2;

  const relatedCourses = courses
    .filter(c => c.id !== course.id && c.category === course.category)
    .slice(0, 3);

  return (
    <PageTransition>
      {/* Hero */}
      <div className="relative h-[55vh] md:h-[65vh] overflow-hidden">
        <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)] via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-28 left-6 md:left-12 flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-medium group"
        >
          <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          All Courses
        </button>

        {/* Course meta */}
        <div className="absolute bottom-0 left-0 right-0 px-6 md:px-12 pb-12">
          <div className="max-w-7xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap items-center gap-3 mb-4">
              <span className={cn("inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-white text-xs font-bold uppercase tracking-wider bg-gradient-to-r", course.color)}>
                <Icon size={14} strokeWidth={2} /> {course.category}
              </span>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold border border-white/20">
                <Clock size={14} /> {course.duration}
              </span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-serif font-medium text-white leading-tight mb-2">
              {course.title}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-white/70 text-lg font-light max-w-2xl">
              {course.description}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid lg:grid-cols-3 gap-12">

          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-12">

            {/* Curriculum */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="flex items-center gap-3 mb-8">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br", course.color)}>
                  <BookOpen size={22} strokeWidth={1.5} />
                </div>
                <h2 className="text-3xl font-serif font-medium text-[var(--color-ink)]">Course Curriculum</h2>
              </div>
              <div className="space-y-3">
                {course.modules.map((mod, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 hover:border-orange-200 hover:shadow-md hover:shadow-orange-500/5 transition-all group"
                  >
                    <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm flex-shrink-0 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                      {idx + 1}
                    </div>
                    <span className="text-gray-700 font-medium pt-0.5">{mod}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Skills */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="flex items-center gap-3 mb-8">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br", course.color)}>
                  <Star size={22} strokeWidth={1.5} />
                </div>
                <h2 className="text-3xl font-serif font-medium text-[var(--color-ink)]">Skills You'll Gain</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {course.skills.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.07 }}
                    className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 hover:shadow-md transition-all"
                  >
                    <CheckCircle2 size={20} className="text-orange-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium text-sm">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Career Paths */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="flex items-center gap-3 mb-8">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br", course.color)}>
                  <Briefcase size={22} strokeWidth={1.5} />
                </div>
                <h2 className="text-3xl font-serif font-medium text-[var(--color-ink)]">Career Opportunities</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {course.careers.map((career, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.07 }}
                    className="px-5 py-2.5 rounded-full bg-white border border-gray-200 text-gray-700 font-medium text-sm hover:border-orange-500 hover:text-orange-600 hover:bg-orange-50 transition-all cursor-default"
                  >
                    {career}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Sticky sidebar */}
          <div className="space-y-6">
            <div className="sticky top-28">
              {/* CTA Card */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="bg-white rounded-[32px] border border-gray-100 shadow-xl shadow-gray-200/60 p-8 mb-6">
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 bg-gradient-to-br", course.color)}>
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Duration</span>
                    <span className="font-semibold text-[var(--color-ink)]">{course.duration}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Category</span>
                    <span className="font-semibold text-[var(--color-ink)]">{course.category}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Modules</span>
                    <span className="font-semibold text-[var(--color-ink)]">{course.modules.length} Topics</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Certificate</span>
                    <span className="font-semibold text-green-600">✓ Included</span>
                  </div>
                </div>
                <Link to="/register"
                  className="w-full bg-orange-600 text-white py-4 rounded-2xl font-semibold hover:bg-orange-700 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-orange-600/20 mb-3">
                  Apply Now <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a href="tel:09540299944"
                  className="w-full border-2 border-gray-200 py-3.5 rounded-2xl font-medium text-gray-600 hover:border-orange-500 hover:text-orange-600 transition-all flex items-center justify-center gap-2 text-sm">
                  Call for Free Counseling
                </a>
              </motion.div>

              {/* Highlights Card */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="bg-[var(--color-ink)] rounded-[32px] p-8">
                <h3 className="text-white font-serif font-medium text-xl mb-6 flex items-center gap-2">
                  <Layers size={20} className="text-orange-400" /> Why Choose This Course
                </h3>
                <div className="space-y-4">
                  {course.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-3 text-zinc-300 text-sm">
                      <CheckCircle2 size={16} className="text-orange-400 flex-shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Related courses */}
        {relatedCourses.length > 0 && (
          <div className="mt-24">
            <h2 className="text-3xl font-serif font-medium text-[var(--color-ink)] mb-10">
              Related <span className="italic text-orange-600">Courses</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedCourses.map((c, idx) => {
                const RelIcon = IconMap[c.icon] || Code2;
                return (
                  <motion.div key={c.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                    whileHover={{ y: -8, scale: 1.03 }}
                    className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-orange-500/10 transition-shadow duration-300">
                    <Link to={`/courses/${c.id}`}>
                      <div className="relative h-40 overflow-hidden">
                        <img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className={cn("absolute top-3 left-3 w-10 h-10 rounded-xl flex items-center justify-center text-white bg-gradient-to-br", c.color)}>
                          <RelIcon size={20} strokeWidth={1.5} />
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="font-serif font-medium text-lg text-[var(--color-ink)] group-hover:text-orange-600 transition-colors mb-1">{c.title}</h3>
                        <p className="text-gray-400 text-xs flex items-center gap-1.5"><Clock size={12} /> {c.duration}</p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 bg-orange-600 rounded-[40px] p-10 md:p-14 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4">Ready to Enroll in {course.title}?</h2>
          <p className="text-orange-100 font-light mb-8 max-w-xl mx-auto">
            Join hundreds of students who have already transformed their careers with this course. Admissions open for 2026.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="bg-white text-orange-600 px-8 py-4 rounded-full font-semibold hover:bg-orange-50 transition-all inline-flex items-center justify-center gap-2">
              Apply Now <ArrowRight size={18} />
            </Link>
            <Link to="/courses" className="border-2 border-white/40 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-all inline-flex items-center justify-center">
              Browse More Courses
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
