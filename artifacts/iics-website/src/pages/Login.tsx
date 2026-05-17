import { PageTransition } from "../components/PageTransition";
import { motion } from "framer-motion";
import { BookOpen, Lock, Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center px-6 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--color-paper)]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-400/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-400/15 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="relative z-10 w-full max-w-md">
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
              <h1 className="text-3xl font-serif font-medium text-[var(--color-ink)] mb-2">Welcome Back</h1>
              <p className="text-gray-500 font-light">Login to your student portal</p>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-[var(--color-ink)] mb-2">Email Address</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 text-[var(--color-ink)] placeholder-gray-400 outline-none focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/10 transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-ink)] mb-2">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password"
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 text-[var(--color-ink)] placeholder-gray-400 outline-none focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/10 transition-all" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <button type="button" className="text-sm text-orange-600 hover:text-orange-700 font-medium">Forgot password?</button>
              </div>
              <button type="submit" className="w-full bg-orange-600 text-white py-4 rounded-2xl font-semibold hover:bg-orange-700 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-orange-600/20">
                Sign In <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-8">
              New to IICS?{" "}
              <Link to="/register" className="text-orange-600 font-semibold hover:text-orange-700">Create an account</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
}
