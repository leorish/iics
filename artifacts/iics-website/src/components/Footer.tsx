import { Link } from "react-router-dom";
import { BookOpen, Facebook, Instagram, Linkedin, Twitter, MapPin, Mail, Phone, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-ink)] text-zinc-300 pt-20 pb-10 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center md:text-left mb-16 pb-10 border-b border-zinc-800/60">
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-white mb-4">
            IICS Computer Education
          </h2>
          <p className="text-zinc-400 max-w-3xl text-lg font-light">Empowering Future Tech Professionals with Industry-Focused Training & Career-Oriented Computer Courses in Delhi.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-1 md:border-r border-zinc-800/60 md:pr-8">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="bg-orange-500 text-white rounded-xl p-2">
                <BookOpen size={24} strokeWidth={2.5} />
              </div>
              <span className="font-serif font-bold text-2xl tracking-tight text-white">
                IICS<span className="text-orange-500">.</span>
              </span>
            </Link>
            <p className="text-sm text-zinc-400 mb-8 leading-relaxed">
              Expert career tips, technology updates, and professional training insights from India's leading IT institute.
            </p>
            <div className="flex gap-4 flex-wrap">
              <a href="https://www.facebook.com/IndianInstituteofComputerScience.IICS" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors border border-zinc-700 rounded-full p-2 hover:bg-zinc-800">
                <Facebook size={18} />
              </a>
              <a href="https://www.instagram.com/IICSINDIA" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors border border-zinc-700 rounded-full p-2 hover:bg-zinc-800">
                <Instagram size={18} />
              </a>
              <a href="https://www.youtube.com/channel/UCgzms-uL2N0HH5UnJUC1xGA" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors border border-zinc-700 rounded-full p-2 hover:bg-zinc-800">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
              </a>
              <a href="https://www.linkedin.com/company/iicsindia" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors border border-zinc-700 rounded-full p-2 hover:bg-zinc-800">
                <Linkedin size={18} />
              </a>
              <a href="https://x.com/IICSIndia" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors border border-zinc-700 rounded-full p-2 hover:bg-zinc-800">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-sm hover:text-orange-400 transition-colors">IICS India Home</Link></li>
              <li><Link to="/about" className="text-sm hover:text-orange-400 transition-colors">About Us</Link></li>
              <li><Link to="/courses" className="text-sm hover:text-orange-400 transition-colors">Course Catalog</Link></li>
              <li><Link to="/blog" className="text-sm hover:text-orange-400 transition-colors">IICS Blog</Link></li>
              <li><Link to="/register" className="text-sm hover:text-orange-400 transition-colors">Apply Now</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm">Top Courses</h3>
            <ul className="space-y-4">
              <li><Link to="/courses" className="text-sm hover:text-orange-400 transition-colors">Advanced Web Development</Link></li>
              <li><Link to="/courses" className="text-sm hover:text-orange-400 transition-colors">Data Science & Python</Link></li>
              <li><Link to="/courses" className="text-sm hover:text-orange-400 transition-colors">Animation & Multimedia</Link></li>
              <li><Link to="/courses" className="text-sm hover:text-orange-400 transition-colors">NIELIT / DOEACC</Link></li>
              <li><Link to="/courses" className="text-sm hover:text-orange-400 transition-colors">Ethical Hacking</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm">Contact</h3>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li className="flex gap-3 leading-relaxed">
                <MapPin size={18} className="flex-shrink-0 text-orange-500 mt-1" />
                <span>E-360, Second Floor, Nirman Vihar, Main Vikas Marg, Near Metro Station Gate No. 03, Delhi – 110092</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={18} className="flex-shrink-0 text-orange-500" />
                <span>+91-9540299944 | +91-9355930930</span>
              </li>
              <li className="flex gap-3 items-center break-all">
                <Mail size={18} className="flex-shrink-0 text-orange-500" />
                <span>iicscomputereducation@gmail.com</span>
              </li>
              <li className="flex gap-3 items-center">
                <Clock size={18} className="flex-shrink-0 text-orange-500" />
                <span>7:30 AM – 6:30 PM (Mon-Sat)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500 border-t border-zinc-800">
          <p>© {new Date().getFullYear()} IICS – Indian Institute of Computer Sciences. All Rights Reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0 items-center">
            <span className="text-zinc-600">Designed & Developed by IICS India.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
