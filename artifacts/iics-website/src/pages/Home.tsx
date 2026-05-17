import { Link } from "react-router-dom";
import { ArrowRight, Code2, Database, Megaphone, Star, CheckCircle2, ChevronLeft, ChevronRight, Palette, Shield, TrendingUp, Trophy, Plus, Minus, GraduationCap } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { motion, useScroll, useTransform, AnimatePresence, useInView, animate } from "framer-motion";
import { courses, testmonials as testimonials } from "../data/mockData";
import { cn } from "../lib/utils";
import { useState, useEffect, useRef } from "react";

import awardCertificate from "@assets/WhatsApp-Image-2024-11-30-at-11.58.36-AM-1-1_1778990740643.webp";
import awardCeremony1 from "@assets/cf402925-74f0-4445-8b0d-5edc2eb138a2_1778990740643.webp";
import awardCeremony2 from "@assets/iics-india-award_1778990740644.webp";
import awardCeremony3 from "@assets/iics-india-award1_1778990740644.webp";

const awards = [
  {
    img: awardCertificate,
    title: "Pride Bharat Awards 2024",
    desc: "Certificate of Achievement — Most Trusted Computer Training Institute of the Year (Delhi/NCR). Presented by Bollywood Actor Mr. Arjun Kapoor at ITC Welcome Hotel, New Delhi.",
  },
  {
    img: awardCeremony1,
    title: "Best Computer Education in Delhi-NCR",
    desc: "IICS honoured with the prestigious 'Best Computer Education in Delhi-NCR' award, presented by a senior dignitary recognizing our excellence in IT education.",
  },
  {
    img: awardCeremony2,
    title: "Best Computer Education in North India",
    desc: "IICS recognised as the Best Institute for Computer Science Education in North India, awarded at a national ceremony attended by educational leaders.",
  },
  {
    img: awardCeremony3,
    title: "Most Valuable Educational Institution",
    desc: "IICS presented with the Most Valuable Educational Institution award, acknowledging our commitment to quality computer education across Delhi NCR.",
  },
];

const placementRow1 = [
  { name: "TCS", sector: "IT Services" },
  { name: "Infosys", sector: "IT Services" },
  { name: "Wipro", sector: "Technology" },
  { name: "HCL Technologies", sector: "IT Services" },
  { name: "Tech Mahindra", sector: "IT & BPO" },
  { name: "Accenture", sector: "Consulting" },
  { name: "Cognizant", sector: "IT Services" },
  { name: "IBM India", sector: "Technology" },
  { name: "Capgemini", sector: "IT Services" },
  { name: "Mphasis", sector: "Software" },
  { name: "NIIT Technologies", sector: "IT Training" },
  { name: "Concentrix", sector: "BPO" },
];

const placementRow2 = [
  { name: "Amazon India", sector: "E-Commerce" },
  { name: "Flipkart", sector: "E-Commerce" },
  { name: "Paytm", sector: "Fintech" },
  { name: "Zomato", sector: "Tech Startup" },
  { name: "MakeMyTrip", sector: "Travel Tech" },
  { name: "HDFC Bank", sector: "Banking" },
  { name: "ICICI Bank", sector: "Banking" },
  { name: "Airtel", sector: "Telecom" },
  { name: "Reliance Jio", sector: "Telecom" },
  { name: "NIC (Govt.)", sector: "Government" },
  { name: "BSNL", sector: "Government" },
  { name: "Byju's", sector: "EdTech" },
];

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, to, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        const rounded = Math.round(latest);
        setDisplay(to >= 1000 ? rounded.toLocaleString("en-IN") : rounded.toString());
      },
    });
    return controls.stop;
  }, [isInView, to]);

  return <span ref={ref}>{display}{suffix}</span>;
}

function PlacementTicker({ direction, companies }: { direction: "left" | "right"; companies: { name: string; sector: string }[] }) {
  const duplicated = [...companies, ...companies, ...companies];
  return (
    <div className="relative w-full overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
      <motion.div
        className="flex gap-4 w-max"
        animate={{ x: direction === "left" ? ["0%", "-33.33%"] : ["-33.33%", "0%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {duplicated.map((company, idx) => (
          <div key={idx}
            className="flex items-center gap-3 px-6 py-4 bg-[var(--color-paper)] rounded-2xl border border-gray-100 hover:border-orange-300 hover:bg-orange-50 hover:shadow-md transition-all duration-300 group flex-shrink-0 cursor-default select-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0 group-hover:scale-110 transition-transform">
              {company.name.charAt(0)}
            </div>
            <div>
              <div className="font-semibold text-[var(--color-ink)] text-sm whitespace-nowrap group-hover:text-orange-600 transition-colors">{company.name}</div>
              <div className="text-xs text-gray-400 whitespace-nowrap">{company.sector}</div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const faqs = [
  {
    q: "What courses does IICS offer?",
    a: "IICS offers a wide range of IT and computer courses including Software Engineering, Web Development, Data Science & AI, Digital Marketing, Ethical Hacking, Animation & Multimedia, Tally, NIELIT/DOEACC certification programs, and many more."
  },
  {
    q: "Is IICS a government recognized institute?",
    a: "Yes, IICS is recognized as a NIELIT and DOEACC accredited training center. We are government certified and offer nationally recognized certification programs."
  },
  {
    q: "Does IICS provide placement assistance?",
    a: "Yes, IICS provides 100% placement assistance to all students. We have a dedicated placement cell with 500+ hiring partners who actively recruit IICS graduates."
  },
  {
    q: "How many branches does IICS have?",
    a: "IICS has 10+ branches across Delhi and NCR, making quality IT education accessible to students across the region."
  },
  {
    q: "What are the timings and fee structure?",
    a: "We operate Monday to Saturday from 7:30 AM to 6:30 PM. Our fee structure is highly affordable and we offer flexible payment options. Contact us for the latest course fee details."
  },
];

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeAward, setActiveAward] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative px-6 md:px-12 py-20 min-h-[95vh] flex items-center overflow-hidden">
        <motion.div style={{ y: y2 }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000')] bg-cover bg-center opacity-[0.03]" />
        </motion.div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-400/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 mix-blend-multiply pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 mix-blend-multiply pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10 w-full mt-10 md:mt-0">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm text-[var(--color-ink)] text-sm font-semibold mb-6 tracking-wide border border-orange-200 shadow-sm">
              Delhi's Trusted IT & NIELIT Training Institute
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.22, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl lg:text-7xl font-serif font-medium leading-[1.1] mb-6 text-[var(--color-ink)] tracking-tight">
              Transforming Students Into <span className="italic text-orange-600 block">Tech Professionals.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.38, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-xl font-light">
              Industry-focused IT & NIELIT training programs designed for real careers, practical skills, and placement success.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.52, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row flex-wrap gap-4 mb-10">
              <Link to="/courses" className="bg-orange-600 text-white px-8 py-4 rounded-full font-medium hover:bg-orange-700 shadow-sm shadow-orange-600/20 transition-all flex items-center justify-center gap-2 group w-full sm:w-auto">
                Apply Now <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/courses" className="bg-white text-[var(--color-ink)] border border-gray-200 px-8 py-4 rounded-full font-medium hover:bg-gray-50 transition-all flex items-center justify-center w-full sm:w-auto shadow-sm">
                Explore Courses
              </Link>
              <a href="tel:09540299944" className="bg-[var(--color-ink)] text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-all flex items-center justify-center w-full sm:w-auto">
                Call Admission Counselor
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.68, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-3 text-[var(--color-ink)]/80 font-medium text-xs md:text-sm">
              {["Government Certified Institute", "NIELIT / DOEACC Accredited Programs", "10+ Branches Across Delhi NCR", "Placement Assistance & Career Guidance"].map(badge => (
                <span key={badge} className="flex items-center gap-2 bg-white/60 backdrop-blur-md px-3 py-2 rounded-full border border-gray-200 shadow-sm">
                  <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" /> {badge}
                </span>
              ))}
            </motion.div>
          </div>

          <div className="relative h-[600px] hidden lg:block">
            <motion.div style={{ y: y1 }} className="absolute top-10 right-0 w-[400px] h-[500px] rounded-[32px] overflow-hidden shadow-2xl z-10 border-8 border-white/50">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1800&auto=format&fit=crop" alt="Students learning" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-600/20 to-transparent mix-blend-overlay"></div>
            </motion.div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-500/20 rounded-full blur-[80px] z-0" />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-sm font-semibold text-orange-600 uppercase tracking-widest mb-6">Best Computer Education Institute in Delhi</h2>
          <p className="text-xl md:text-3xl font-serif font-medium leading-relaxed text-[var(--color-ink)] mb-8">
            Welcome to IICS Computer Education — one of Delhi's leading computer training institutes offering industry-oriented courses for students, professionals, and job seekers.
          </p>
          <p className="text-gray-500 text-lg leading-relaxed">
            With 10+ branches, expert trainers, and practical learning modules, IICS provides career-focused training in Digital Marketing, Python, Data Science, AI, Tally, Web Design, Full Stack Development, Software Engineering, Cyber Security, and many more professional courses.
          </p>
        </div>
      </section>

      {/* Affiliations */}
      <section className="border-y border-gray-200 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 text-center">
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-10">Our Affiliations & Certifications</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 items-center">
            {['NIELIT', 'Skill India', 'Tally', 'ISO 9001', 'NASSCOM', 'NSDC'].map((logo, idx) => (
              <motion.span key={idx} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                className="text-2xl md:text-3xl font-serif font-bold text-gray-400 hover:text-[var(--color-ink)] transition-colors cursor-default">
                {logo}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-32 px-6 md:px-12 bg-[var(--color-paper)] relative">
        <div className="max-w-7xl mx-auto z-10 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-serif font-medium leading-tight mb-4">
                High-Demand <span className="italic text-orange-600">Career Programs.</span>
              </h2>
              <p className="text-gray-600 text-lg sm:max-w-md">Our most popular curriculum designed for industry readiness, practical skills and rapid career growth.</p>
            </div>
            <Link to="/courses" className="inline-flex items-center gap-2 font-medium border-b-2 border-[var(--color-ink)] pb-1 hover:text-orange-600 hover:border-orange-600 transition-colors self-start md:self-end">
              View All Courses <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0, 6).map((course, idx) => {
              const IconMap: Record<string, React.ComponentType<{size: number; strokeWidth: number}>> = {
                Megaphone, Code2, Palette, Shield, Database, TrendingUp
              };
              const Icon = IconMap[course.icon] || Code2;
              return (
                <motion.div key={course.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }} whileHover={{ y: -8, scale: 1.02 }}
                  className="group relative overflow-hidden rounded-[32px] bg-white p-8 border border-gray-100 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 flex flex-col h-full cursor-pointer">
                  <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-8 bg-gradient-to-br shadow-inner", course.color)}>
                    <Icon size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-serif font-medium mb-3 group-hover:text-orange-600 transition-colors">{course.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-8 flex-1">{course.description}</p>
                  <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-auto">
                    <span className="text-sm font-semibold uppercase tracking-wider text-gray-400">{course.duration}</span>
                    <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-6 md:px-12 bg-[var(--color-ink)] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { to: 25, suffix: "+", label: "Years of Excellence" },
              { to: 50000, suffix: "+", label: "Students Trained" },
              { to: 10, suffix: "+", label: "Branches in Delhi NCR" },
              { to: 500, suffix: "+", label: "Hiring Partners" },
            ].map((stat, idx) => (
              <motion.div key={idx}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-center">
                <div className="text-4xl md:text-5xl font-serif font-bold text-orange-400 mb-3">
                  <CountUp to={stat.to} suffix={stat.suffix} />
                </div>
                <div className="text-zinc-400 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Placement Wall */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-semibold mb-4 uppercase tracking-wider">
            <GraduationCap size={16} />
            Our Graduates Work At
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-medium mb-4">
            500+ Hiring <span className="italic text-orange-600">Partners & Companies</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg font-light max-w-2xl mx-auto">
            IICS graduates are placed at India's top IT firms, MNCs, startups, and government organisations.
          </motion.p>
        </div>

        {/* Row 1 — scrolls left */}
        <PlacementTicker direction="left" companies={placementRow1} />

        {/* Row 2 — scrolls right */}
        <div className="mt-4">
          <PlacementTicker direction="right" companies={placementRow2} />
        </div>

        <div className="mt-12 text-center">
          <Link to="/courses" className="inline-flex items-center gap-2 bg-orange-600 text-white px-8 py-4 rounded-full font-medium hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20">
            Join Our Placed Students <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-32 px-6 md:px-12 bg-[var(--color-paper)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-700 text-sm font-semibold mb-6 uppercase tracking-wider">
              <Trophy size={16} />
              Awards & Recognition
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-medium mb-6">
              Nationally <span className="italic text-orange-600">Recognised Excellence</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="text-gray-500 text-lg max-w-2xl mx-auto font-light">
              IICS has been honoured with prestigious national awards recognizing our commitment to delivering the best computer education in India.
            </motion.p>
          </div>

          {/* Large featured award */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="relative">
              <div className="absolute inset-0 bg-orange-200/40 rounded-[40px] rotate-2 scale-105" />
              <img
                src={awards[activeAward].img}
                alt={awards[activeAward].title}
                className="relative z-10 rounded-[32px] w-full object-contain max-h-[500px] shadow-2xl border-4 border-white bg-white"
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 text-orange-600 font-semibold text-sm uppercase tracking-wider mb-4">
                <Trophy size={16} /> Award {activeAward + 1} of {awards.length}
              </div>
              <h3 className="text-3xl md:text-4xl font-serif font-medium text-[var(--color-ink)] mb-6">
                {awards[activeAward].title}
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed font-light mb-8">
                {awards[activeAward].desc}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setActiveAward((prev) => (prev - 1 + awards.length) % awards.length)}
                  className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-orange-600 hover:text-orange-600 transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => setActiveAward((prev) => (prev + 1) % awards.length)}
                  className="w-12 h-12 rounded-full bg-orange-600 text-white flex items-center justify-center hover:bg-orange-700 transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
                <div className="flex items-center gap-2 ml-4">
                  {awards.map((_, i) => (
                    <button key={i} onClick={() => setActiveAward(i)}
                      className={cn("w-2.5 h-2.5 rounded-full transition-all", i === activeAward ? "bg-orange-600 w-6" : "bg-gray-300")}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Thumbnail grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {awards.map((award, idx) => (
              <motion.button
                key={idx}
                onClick={() => setActiveAward(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  "rounded-2xl overflow-hidden border-4 transition-all hover:scale-105",
                  idx === activeAward ? "border-orange-600 shadow-xl shadow-orange-500/20" : "border-white shadow-md"
                )}
              >
                <img src={award.img} alt={award.title} className="w-full h-40 object-contain bg-white p-2" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-orange-600 uppercase tracking-widest mb-4">Student Stories</p>
            <h2 className="text-4xl md:text-5xl font-serif font-medium">What Our Students <span className="italic text-orange-600">Say About Us</span></h2>
          </div>

          <div className="relative max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-[var(--color-paper)] rounded-[40px] p-10 md:p-16 text-center"
              >
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-orange-500 fill-orange-500" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-serif font-medium text-[var(--color-ink)] leading-relaxed mb-10 italic">
                  "{testimonials[activeTestimonial].text}"
                </p>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {testimonials[activeTestimonial].avatar}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-[var(--color-ink)]">{testimonials[activeTestimonial].name}</div>
                    <div className="text-sm text-gray-500">{testimonials[activeTestimonial].role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-3 mt-8">
              <button onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-orange-600 hover:text-orange-600 transition-colors">
                <ChevronLeft size={18} />
              </button>
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setActiveTestimonial(i)}
                  className={cn("w-2.5 h-2.5 rounded-full transition-all self-center", i === activeTestimonial ? "bg-orange-600 w-5" : "bg-gray-300")} />
              ))}
              <button onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-orange-600 hover:text-orange-600 transition-colors">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 md:px-12 bg-[var(--color-paper)]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-medium mb-4">Frequently Asked <span className="italic text-orange-600">Questions</span></h2>
            <p className="text-gray-500 text-lg font-light">Everything you need to know about IICS Computer Education.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <button className="w-full flex items-center justify-between p-6 text-left font-medium text-[var(--color-ink)] hover:text-orange-600 transition-colors"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                  <span>{faq.q}</span>
                  {openFaq === idx ? <Minus size={20} className="flex-shrink-0 text-orange-600" /> : <Plus size={20} className="flex-shrink-0 text-gray-400" />}
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }} className="overflow-hidden">
                      <p className="px-6 pb-6 text-gray-600 leading-relaxed font-light">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 md:px-12 bg-orange-600 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000')] bg-cover bg-center opacity-10" />
        {/* Animated glow orb */}
        <motion.div
          className="absolute w-[700px] h-[500px] bg-white/10 rounded-full blur-[100px] pointer-events-none"
          animate={{ x: ["-15%", "15%", "-15%"], y: ["-10%", "10%", "-10%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl font-serif font-medium mb-6 leading-tight">
            Ready to Transform Your Career?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-orange-100 text-xl mb-10 font-light max-w-2xl mx-auto">
            Join thousands of successful IT professionals who started their journey at IICS. Admissions open for 2026.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.28, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Pulse-glow wrapper on primary button */}
            <motion.div
              className="rounded-full"
              animate={{ boxShadow: ["0 0 0 0 rgba(255,255,255,0.4)", "0 0 0 14px rgba(255,255,255,0.08)", "0 0 0 0 rgba(255,255,255,0.0)"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Link to="/courses" className="bg-white text-orange-600 px-8 py-4 rounded-full font-semibold hover:bg-orange-50 transition-all flex items-center justify-center gap-2 group">
                Explore Courses <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <a href="tel:09540299944" className="border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all flex items-center justify-center">
              Call +91 9540 299 944
            </a>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
