import { NavLink } from "react-router-dom";
import { BookOpen, User, Menu, X, ArrowRight, Phone, Mail, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300 flex flex-col",
          scrolled ? "bg-white/80 backdrop-blur-md shadow-md border-b border-gray-200" : "bg-transparent"
        )}
      >
        <div className={cn("bg-orange-600 text-white font-medium text-xs px-6 md:px-12 py-2 flex flex-col md:flex-row justify-between items-center transition-all duration-300 overflow-hidden", scrolled ? "h-0 py-0 opacity-0" : "h-auto opacity-100")}>
          <div className="flex gap-4 items-center tracking-wide">
            <span className="flex items-center gap-1.5"><Phone size={12}/> +91 9540 299 944 | +91 9355 930 930</span>
            <span className="hidden md:flex items-center gap-1.5"><Mail size={12}/> iicscomputereducation@gmail.com</span>
          </div>
          <div className="hidden lg:flex items-center gap-4 text-white">
            <div className="bg-white/20 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest">Admissions Open 2026</div>
            <span className="flex items-center gap-1.5"><Clock size={12}/> Monday to Saturday | 7:30 AM – 6:30 PM</span>
          </div>
        </div>

        <div className={cn("max-w-7xl w-full mx-auto px-6 md:px-12 flex items-center justify-between transition-all duration-300", scrolled ? "py-3" : "py-4")}>
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="bg-orange-500 text-white rounded-xl p-2 group-hover:scale-105 transition-transform">
              <BookOpen size={24} strokeWidth={2.5} />
            </div>
            <span className="font-serif font-bold text-2xl tracking-tight text-[var(--color-ink)]">
              IICS<span className="text-orange-500">.</span>
            </span>
          </NavLink>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    "text-sm font-medium transition-colors hover:text-orange-600",
                    isActive ? "text-orange-600" : "text-gray-600"
                  )
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <NavLink
              to="/login"
              className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-orange-600 transition-colors"
            >
              <User size={18} />
              Login
            </NavLink>
            <NavLink
              to="/courses"
              className="bg-orange-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-orange-700 shadow-sm shadow-orange-600/20 transition-all flex items-center gap-2"
            >
              Apply Now
              <ArrowRight size={16} />
            </NavLink>
          </div>

          <button
            className="md:hidden text-gray-800"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-white/95 backdrop-blur-xl flex flex-col p-6"
          >
            <div className="flex justify-end">
              <button className="text-gray-800 p-2" onClick={() => setMobileMenuOpen(false)}>
                <X size={32} />
              </button>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <NavLink
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      cn("text-3xl font-serif font-medium", isActive ? "text-orange-600" : "text-gray-900")
                    }
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-8 flex flex-col w-full max-w-sm gap-4"
              >
                <NavLink to="/login" onClick={() => setMobileMenuOpen(false)} className="bg-gray-100 text-center py-4 rounded-full font-medium text-lg">
                  Login to Portal
                </NavLink>
                <NavLink to="/courses" onClick={() => setMobileMenuOpen(false)} className="bg-orange-600 text-white text-center py-4 rounded-full font-medium text-lg">
                  Explore Courses
                </NavLink>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
