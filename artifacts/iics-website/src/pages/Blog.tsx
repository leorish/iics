import { PageTransition } from "../components/PageTransition";
import { motion } from "framer-motion";
import { blogPosts } from "../data/mockData";
import { Clock, ArrowRight, Tag } from "lucide-react";
import { cn } from "../lib/utils";

const categories = ["All", "Career", "Technology", "Industry", "Certification"];

export default function Blog() {
  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto pt-8 pb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-700 text-sm font-semibold mb-6 uppercase tracking-wider">
            IICS Blog
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif font-medium text-[var(--color-ink)] mb-6 leading-tight">
            Insights & <span className="italic text-orange-600">Career Tips</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xl text-gray-500 font-light">
            Expert articles on career growth, technology trends, and IT education from the IICS team.
          </motion.p>
        </div>

        {/* Category Pills */}
        <div className="flex gap-3 flex-wrap justify-center mb-16">
          {categories.map((cat, i) => (
            <button key={cat} className={cn("px-5 py-2 rounded-full text-sm font-medium transition-all border",
              i === 0 ? "bg-orange-600 text-white border-orange-600" : "bg-white text-gray-600 border-gray-200 hover:border-orange-600 hover:text-orange-600")}>
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {blogPosts[0] && (
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="group grid lg:grid-cols-2 gap-8 bg-white rounded-[40px] overflow-hidden border border-gray-100 shadow-md hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 mb-16 cursor-pointer">
            <div className="h-72 lg:h-auto overflow-hidden">
              <img src={blogPosts[0].image} alt={blogPosts[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-10 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold uppercase tracking-wide">
                  <Tag size={10} /> {blogPosts[0].category}
                </span>
                <span className="text-gray-400 text-sm flex items-center gap-1.5"><Clock size={14} /> {blogPosts[0].readTime}</span>
              </div>
              <h2 className="text-3xl font-serif font-medium text-[var(--color-ink)] mb-4 group-hover:text-orange-600 transition-colors leading-tight">
                {blogPosts[0].title}
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8 font-light">{blogPosts[0].excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">{blogPosts[0].date}</span>
                <button className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 group/btn">
                  Read More <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {blogPosts.slice(1).map((post, idx) => (
            <motion.div key={post.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: idx * 0.1 }} whileHover={{ y: -6 }}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 cursor-pointer flex flex-col">
              <div className="h-52 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold">
                    <Tag size={10} /> {post.category}
                  </span>
                  <span className="text-gray-400 text-xs flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                </div>
                <h3 className="text-xl font-serif font-medium text-[var(--color-ink)] mb-3 group-hover:text-orange-600 transition-colors leading-snug flex-1">{post.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 font-light">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-400">{post.date}</span>
                  <button className="inline-flex items-center gap-1.5 text-sm text-orange-600 font-semibold hover:text-orange-700 group/link">
                    Read <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="bg-orange-600 rounded-[40px] p-10 md:p-16 text-center text-white mb-24">
          <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4">Stay Updated with IICS</h2>
          <p className="text-orange-100 text-lg font-light mb-8 max-w-xl mx-auto">Get the latest career tips, course updates, and IT industry insights delivered to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" className="flex-1 px-5 py-3.5 rounded-full text-[var(--color-ink)] outline-none font-medium" />
            <button className="bg-[var(--color-ink)] text-white px-6 py-3.5 rounded-full font-medium hover:bg-gray-800 transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
