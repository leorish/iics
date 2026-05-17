import { PageTransition } from "../components/PageTransition";
import { motion } from "framer-motion";
import { BookOpen, User, Mail, Phone, ArrowRight, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { courses } from "../data/mockData";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", course: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center px-6 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--color-paper)]" />
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-400/15 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-orange-400/20 rounded-full blur-[100px] translate-y-1/3 translate-x-1/3 pointer-events-none" />

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="relative z-10 w-full max-w-lg">
          <div className="bg-white rounded-[40px] shadow-2xl shadow-gray-200/80 p-10 border border-gray-100">
            <div className="text-center mb-10">
              <Link to="/" className="inline-flex items-center gap-2 mb-8 group">
                <div className="bg-orange-500 text-white rounded-xl p-2">
                  <BookOpen size={24} strokeWidth={2.5} />
                </div>
                <span className="font-serif font-bold text-2xl tracking-tight text-[var(--color-ink)]">
                  IICS<span className="text-orange-500">.</span>
                </span>
              </Link>
              <h1 className="text-3xl font-serif font-medium text-[var(--color-ink)] mb-2">Start Your Journey</h1>
              <p className="text-gray-500 font-light">Apply for admission to IICS 2026</p>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-[var(--color-ink)] mb-2">Full Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your full name"
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 text-[var(--color-ink)] placeholder-gray-400 outline-none focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/10 transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-ink)] mb-2">Email Address</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com"
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 text-[var(--color-ink)] placeholder-gray-400 outline-none focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/10 transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-ink)] mb-2">Phone Number</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 99999 99999"
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 text-[var(--color-ink)] placeholder-gray-400 outline-none focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/10 transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-ink)] mb-2">Course of Interest</label>
                <div className="relative">
                  <GraduationCap size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <select name="course" value={form.course} onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 text-[var(--color-ink)] outline-none focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/10 transition-all appearance-none">
                    <option value="">Select a course</option>
                    {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full bg-orange-600 text-white py-4 rounded-2xl font-semibold hover:bg-orange-700 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-orange-600/20">
                Submit Application <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-8">
              Already a student?{" "}
              <Link to="/login" className="text-orange-600 font-semibold hover:text-orange-700">Sign in</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
}
