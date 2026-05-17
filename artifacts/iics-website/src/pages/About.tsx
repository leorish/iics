import { PageTransition } from "../components/PageTransition";
import { motion } from "framer-motion";
import { Award, Users, Laptop, Briefcase, GraduationCap, CheckCircle2, ChevronRight, Monitor, Building2, Code, Megaphone, Smartphone, BookOpen, Layers, Globe, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import awardCertificate from "@assets/WhatsApp-Image-2024-11-30-at-11.58.36-AM-1-1_1778990740643.webp";
import awardCeremony1 from "@assets/cf402925-74f0-4445-8b0d-5edc2eb138a2_1778990740643.webp";
import awardCeremony2 from "@assets/iics-india-award_1778990740644.webp";
import awardCeremony3 from "@assets/iics-india-award1_1778990740644.webp";

export default function About() {
  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 lg:py-24">
        {/* Intro Section */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-32">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100/80 text-orange-700 text-sm font-semibold mb-6 uppercase tracking-wider">
              <Award size={16} />
              About IICS India
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-7xl font-serif font-medium mb-8 leading-[1.1] text-[var(--color-ink)]">
              Empowering the <span className="italic text-orange-600 block">IT Leaders</span> of Tomorrow.
            </motion.h1>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="space-y-6 text-lg text-gray-600 font-light leading-relaxed">
              <p>
                <strong className="text-[var(--color-ink)] font-semibold">IICS (Indian Institute of Computer Sciences)</strong> is one of Delhi's leading IT training institutes, offering high-quality computer education and professional training at affordable fees.
              </p>
              <p>
                Recognized as a trusted <strong className="text-orange-600 font-semibold">NIELIT and DOEACC training institute in Delhi</strong>, our programs include Diploma, Advanced Diploma, and Master Diploma courses, carefully designed according to the latest industry standards.
              </p>
            </motion.div>
          </div>
          <div className="relative">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.8 }}
              className="absolute inset-0 bg-blue-100 rounded-[40px] rotate-3 scale-105 mix-blend-multiply" />
            <motion.img initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.8 }}
              src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop"
              alt="IICS Campus Learning"
              className="relative z-10 rounded-[40px] w-full h-[500px] object-cover shadow-2xl border-8 border-white"
            />
          </div>
        </div>

        {/* Awards Section */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-medium mb-6">Awards & <span className="italic text-orange-500">Recognition</span></h2>
            <p className="text-lg text-gray-500 font-light">Nationally honoured for excellence in computer education across India.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { img: awardCertificate, title: "Pride Bharat Awards 2024", subtitle: "Most Trusted Computer Training Institute (Delhi/NCR)" },
              { img: awardCeremony1, title: "Best Computer Education", subtitle: "Best Computer Education in Delhi-NCR" },
              { img: awardCeremony2, title: "North India Award", subtitle: "Best Computer Education in North India" },
              { img: awardCeremony3, title: "Most Valuable Institution", subtitle: "Most Valuable Educational Institution" },
            ].map((award, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                className="group rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-md hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-2 transition-all duration-300">
                <div className="overflow-hidden bg-gray-50 flex items-center justify-center p-4" style={{ height: "220px" }}>
                  <img src={award.img} alt={award.title} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="font-serif font-semibold text-[var(--color-ink)] text-lg mb-1">{award.title}</h3>
                  <p className="text-sm text-gray-500 font-light">{award.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Areas of Training */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-medium mb-6">Expertise & <span className="italic text-orange-500">Core Training</span></h2>
            <p className="text-lg text-gray-500 font-light">Comprehensive training across multiple specialized domains to equip you with high-demand tech skills.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { title: "Software Development", icon: Code },
              { title: "Web Design & Dev", icon: Monitor },
              { title: "Multimedia & Animation", icon: Layers },
              { title: "Hardware & Networking", icon: Laptop },
              { title: "Digital Marketing", icon: Megaphone },
              { title: "E-Accounting", icon: Briefcase },
              { title: "Data Analytics", icon: Users },
              { title: "Programming Languages", icon: Smartphone },
              { title: "Digital Literacy", icon: BookOpen },
              { title: "Corporate Training", icon: Building2 }
            ].map((program, idx) => (
              <motion.div key={program.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}
                className="bg-white border border-gray-100 rounded-3xl p-6 text-center hover:shadow-xl hover:shadow-orange-500/5 hover:-translate-y-1 transition-all group flex flex-col items-center justify-center aspect-square">
                <div className="w-12 h-12 bg-gray-50 group-hover:bg-orange-50 group-hover:text-orange-500 rounded-full flex items-center justify-center text-gray-500 mb-4 transition-colors">
                  <program.icon size={24} />
                </div>
                <h3 className="font-medium text-[var(--color-ink)] group-hover:text-orange-600 transition-colors text-sm">{program.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Why Choose IICS */}
        <div className="bg-[var(--color-ink)] text-zinc-300 rounded-[40px] md:rounded-[80px] p-8 md:p-16 lg:p-24 mb-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="grid lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-medium text-white mb-6">Why Choose <span className="italic text-orange-400">IICS?</span></h2>
              <p className="text-xl text-zinc-400 mb-10 font-light">Learn from Industry Experts. Our experienced trainers focus on technical education, personality development, communication skills, and career growth.</p>
              <div className="p-6 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm">
                <h3 className="text-xl font-medium text-white mb-4 flex items-center gap-3">
                  <Award className="text-orange-400" /> Specialized Excellence
                </h3>
                <p className="text-zinc-400 leading-relaxed font-light">We are especially known for professional training in Animation, Maya, 3Ds Max, Web Development, and Digital Technologies.</p>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-serif font-medium text-white mb-8">What Makes Us Different?</h3>
              <div className="space-y-5">
                {["Modern Computer Labs with Individual Systems", "Practical & Hands-on Training", "Updated Curriculum Based on Industry Needs", "Placement Assistance & Career Guidance", "Affordable Fee Structure", "Multiple Branches Across Delhi", "Friendly Learning Environment"].map((point, idx) => (
                  <motion.div key={idx} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-orange-400">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="text-lg">{point}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Career + Placement */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative h-[500px] rounded-[40px] overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop" alt="IICS Infrastructure"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-x-8 bottom-8 bg-white/95 backdrop-blur shadow-2xl rounded-3xl p-8">
              <h3 className="text-2xl font-serif font-medium mb-3">Infrastructure & Learning</h3>
              <p className="text-gray-600 font-light text-sm leading-relaxed">State-of-the-art computer labs with dedicated systems for every student, equipped with the latest software and technologies.</p>
            </div>
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6">Placement & <span className="italic text-orange-500">Career Support</span></h2>
            <p className="text-lg text-gray-500 font-light mb-10 leading-relaxed">Our courses are designed with a placement-oriented approach. Students gain the confidence and practical knowledge required for excellent career opportunities.</p>
            <h3 className="text-xl font-medium mb-6">Students Receive:</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {[{ title: "Resume Building", icon: BookOpen }, { title: "Interview Preparation", icon: Users }, { title: "Personality Development", icon: Award }, { title: "Placement Assistance", icon: Globe }, { title: "Industry Exposure", icon: Briefcase }, { title: "NIELIT Certification", icon: GraduationCap }].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start p-4 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-colors">
                  <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--color-ink)]">{item.title}</h4>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Link to="/courses" className="inline-flex items-center gap-2 bg-orange-600 text-white px-8 py-4 rounded-full font-medium hover:bg-orange-700 transition-all">
                Explore Courses <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
