export type Course = {
  id: string;
  title: string;
  description: string;
  icon: string;
  duration: string;
  image: string;
  color: string;
  category: string;
  modules: string[];
  skills: string[];
  careers: string[];
  highlights: string[];
};

export const courses: Course[] = [
  {
    id: "software-engineering",
    title: "Software Engineering",
    description: "Master programming, development, databases, and real-world software projects.",
    icon: "Code2",
    duration: "12 Months",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
    color: "from-blue-500 to-indigo-500",
    category: "Software",
    modules: ["Programming Fundamentals (C, C++)", "Object-Oriented Programming with Java", "Database Management (MySQL, Oracle)", "Web Technologies (HTML, CSS, JS)", "Software Development Life Cycle", "Project Work & Internship"],
    skills: ["Java & Python Programming", "Database Design & SQL", "Version Control (Git)", "REST APIs & Microservices", "Agile & Scrum Methodologies"],
    careers: ["Software Developer", "Backend Engineer", "Full Stack Developer", "System Analyst", "Junior Programmer"],
    highlights: ["Live project experience", "Interview preparation included", "Industry mentors", "Placement assistance"],
  },
  {
    id: "multimedia-animation",
    title: "Multimedia & Animation",
    description: "Learn graphic design, video editing, VFX, 3D animation, and creative tools.",
    icon: "Palette",
    duration: "12 Months",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop",
    color: "from-emerald-500 to-teal-500",
    category: "Creative",
    modules: ["Adobe Photoshop & Illustrator", "Adobe Premiere Pro & After Effects", "Autodesk Maya & 3Ds Max", "Motion Graphics & VFX", "Rigging, Texturing & Rendering", "Portfolio Development"],
    skills: ["3D Modeling & Animation", "Video Editing & Color Grading", "Motion Graphics Design", "Visual Effects (VFX)", "Brand Identity Design"],
    careers: ["3D Animator", "VFX Artist", "Motion Designer", "Video Editor", "Graphic Designer", "Game Designer"],
    highlights: ["Industry-standard software training", "Portfolio building sessions", "Internship support", "Creative live projects"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description: "Become an expert in SEO, social media marketing, Google Ads, and content strategy.",
    icon: "Megaphone",
    duration: "6 Months",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=2074&auto=format&fit=crop",
    color: "from-orange-500 to-rose-500",
    category: "Business",
    modules: ["Search Engine Optimization (SEO)", "Google Ads & PPC Campaigns", "Social Media Marketing", "Content Marketing & Blogging", "Email & Affiliate Marketing", "Analytics & Reporting"],
    skills: ["SEO & SEM Strategy", "Google Ads & Meta Ads", "Social Media Management", "Content Creation", "Data Analytics with GA4"],
    careers: ["Digital Marketing Manager", "SEO Specialist", "Social Media Manager", "PPC Analyst", "Content Strategist"],
    highlights: ["Google certification prep", "Live campaign management", "Agency-level tools access", "Freelancing guidance"],
  },
  {
    id: "ethical-hacking",
    title: "Ethical Hacking",
    description: "Learn cybersecurity, penetration testing, and ethical hacking techniques.",
    icon: "Shield",
    duration: "6 Months",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    color: "from-red-500 to-rose-700",
    category: "Technology",
    modules: ["Networking Fundamentals & Protocols", "Linux for Security Professionals", "Vulnerability Assessment & Pen Testing", "Web Application Security", "Malware Analysis & Forensics", "CEH Exam Preparation"],
    skills: ["Penetration Testing (Kali Linux)", "Network Scanning & Exploitation", "OWASP Top 10 Web Vulnerabilities", "Digital Forensics Basics", "Security Auditing & Compliance"],
    careers: ["Cybersecurity Analyst", "Penetration Tester", "Security Consultant", "SOC Analyst", "Network Security Engineer"],
    highlights: ["Hands-on labs with Kali Linux", "CEH certification prep", "Real-world attack simulations", "Bug bounty guidance"],
  },
  {
    id: "data-science",
    title: "Data Science & AI",
    description: "Build analytical and AI skills using Python, machine learning, and Power BI.",
    icon: "Database",
    duration: "8 Months",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    color: "from-purple-500 to-violet-500",
    category: "Technology",
    modules: ["Python for Data Science", "Statistics & Mathematics for AI", "Machine Learning Algorithms", "Deep Learning & Neural Networks", "Power BI & Tableau Dashboards", "Capstone Projects"],
    skills: ["Python (NumPy, Pandas, Scikit-learn)", "Machine Learning & Deep Learning", "Data Visualization (Power BI, Matplotlib)", "SQL & Big Data Concepts", "Model Deployment Basics"],
    careers: ["Data Analyst", "Data Scientist", "ML Engineer", "Business Intelligence Analyst", "AI Research Associate"],
    highlights: ["Industry dataset projects", "Kaggle competition guidance", "Mentorship by data professionals", "Portfolio of 5+ projects"],
  },
  {
    id: "stock-market",
    title: "Stock Market Training",
    description: "Understand trading strategies, investment planning, and financial analysis.",
    icon: "TrendingUp",
    duration: "4 Months",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop",
    color: "from-green-500 to-emerald-600",
    category: "Business",
    modules: ["Basics of Stock Markets & SEBI", "Technical Analysis & Chart Reading", "Fundamental Analysis", "Options & Futures Trading", "Mutual Funds & Portfolio Management", "Paper Trading Practice"],
    skills: ["Technical Chart Analysis", "Fundamental Valuation", "Risk Management Strategies", "Options & Derivatives", "Portfolio Construction"],
    careers: ["Stock Trader", "Financial Advisor", "Investment Analyst", "Portfolio Manager", "Wealth Management Associate"],
    highlights: ["Live market simulation", "Expert trader mentors", "Demat account guidance", "Research report writing"],
  },
  {
    id: "web-development",
    title: "Web Development",
    description: "Build modern full-stack websites using HTML, CSS, JavaScript, React, and Node.js.",
    icon: "Code2",
    duration: "6 Months",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2064&auto=format&fit=crop",
    color: "from-sky-500 to-blue-600",
    category: "Technology",
    modules: ["HTML5, CSS3 & Responsive Design", "JavaScript ES6+ & DOM Manipulation", "React.js & Component Architecture", "Node.js & Express Backend", "MongoDB & REST APIs", "Deployment & DevOps Basics"],
    skills: ["Frontend: React, Tailwind CSS", "Backend: Node.js, Express", "Database: MongoDB, MySQL", "Version Control (Git & GitHub)", "Deployment (Vercel, Netlify)"],
    careers: ["Frontend Developer", "Full Stack Developer", "React Developer", "UI Engineer", "Freelance Web Developer"],
    highlights: ["Build 3 full-stack projects", "GitHub portfolio setup", "Freelancing strategies", "Interview mock sessions"],
  },
  {
    id: "tally",
    title: "Tally & Accounting",
    description: "Master Tally ERP, GST, financial accounting, and business management software.",
    icon: "TrendingUp",
    duration: "3 Months",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2011&auto=format&fit=crop",
    color: "from-yellow-500 to-orange-500",
    category: "Business",
    modules: ["Basics of Accounting & Finance", "Tally Prime Setup & Navigation", "Inventory Management in Tally", "GST Filing & Taxation", "Payroll Processing", "MIS Reports & Final Accounts"],
    skills: ["Tally Prime Proficiency", "GST Return Filing", "Inventory & Stock Management", "Financial Statement Preparation", "Payroll & TDS Management"],
    careers: ["Accounts Executive", "Tally Operator", "GST Consultant", "Finance Assistant", "Tax Accountant"],
    highlights: ["Tally Prime certified training", "GST & taxation focus", "Practical billing exercises", "Job-ready in 3 months"],
  },
  {
    id: "nielit",
    title: "NIELIT / DOEACC",
    description: "Government certified O, A, B, C level courses recognized nationally.",
    icon: "GraduationCap",
    duration: "Varies",
    image: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=1974&auto=format&fit=crop",
    color: "from-indigo-500 to-purple-600",
    category: "Software",
    modules: ["O Level: IT Tools & Network Basics", "A Level: Programming & DBMS", "B Level: Advanced CS Topics", "C Level: Postgraduate Equivalent", "Exam Preparation & Mock Tests", "Government Job Awareness"],
    skills: ["Programming (C, C++, Python)", "Database Management", "Networking Fundamentals", "Office Productivity Tools", "IT Security Basics"],
    careers: ["Government IT Jobs", "PSU Data Entry Operator", "Software Developer", "Technical Support Engineer", "Computer Instructor"],
    highlights: ["Nationally recognized certification", "Government job eligibility", "IICS is NIELIT accredited centre", "Coaching for all levels O/A/B/C"],
  },
];

export const blogPosts = [
  {
    id: "leverage-course-content",
    title: "How to Leverage Your Course Content for Career Growth",
    excerpt: "Maximize the value of everything you learn at IICS to build a stunning portfolio and accelerate your job search.",
    date: "Oct 12, 2023",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop",
    category: "Career"
  },
  {
    id: "future-of-ai",
    title: "The Future of AI in Digital Marketing",
    excerpt: "Discover how artificial intelligence is reshaping the marketing landscape and what skills you need to stay ahead.",
    date: "Sep 28, 2023",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fc7f2fd?q=80&w=2070&auto=format&fit=crop",
    category: "Technology"
  },
  {
    id: "cybersecurity-careers",
    title: "Cybersecurity Careers: Why Ethical Hacking is Booming",
    excerpt: "India's cybersecurity sector is growing at 45% annually. Here's how to enter this lucrative field.",
    date: "Sep 14, 2023",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    category: "Career"
  },
  {
    id: "animation-career",
    title: "Building a Career in Animation & Multimedia",
    excerpt: "From gaming to Bollywood VFX — learn how IICS graduates are making it big in the creative industry.",
    date: "Aug 30, 2023",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop",
    category: "Industry"
  },
  {
    id: "python-data-science",
    title: "Python & Data Science: The Most In-Demand Skill of 2026",
    excerpt: "Why data professionals are the fastest growing job category and how to get started with a structured course.",
    date: "Aug 15, 2023",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    category: "Technology"
  },
  {
    id: "nielit-certification",
    title: "NIELIT Certification: Your Gateway to Government Jobs",
    excerpt: "How NIELIT O, A, B Level certifications from IICS open doors to prestigious government and PSU roles.",
    date: "Jul 20, 2023",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=1974&auto=format&fit=crop",
    category: "Certification"
  },
];

export const testmonials = [
  {
    name: "Priya Sharma",
    role: "Web Developer at TCS",
    avatar: "PS",
    text: "IICS transformed my career. The practical training in web development was world-class, and the placement support helped me land a job at TCS within 2 months of completing my course.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Graphic Designer, Freelance",
    avatar: "RV",
    text: "The Animation & Multimedia course at IICS was life-changing. I learned tools like Maya, 3Ds Max and Adobe Suite from industry experts. Now I run my own design studio.",
    rating: 5,
  },
  {
    name: "Anjali Singh",
    role: "Digital Marketing Manager",
    avatar: "AS",
    text: "I enrolled in the Digital Marketing course after graduation and within 6 months I was placed at a leading agency. IICS gave me both the skills and the confidence to succeed.",
    rating: 5,
  },
  {
    name: "Mohit Kumar",
    role: "Cybersecurity Analyst",
    avatar: "MK",
    text: "The Ethical Hacking course at IICS is incredibly detailed and hands-on. My trainer had real-world penetration testing experience and mentored us throughout. Highly recommended!",
    rating: 5,
  },
  {
    name: "Neha Gupta",
    role: "Data Analyst at Infosys",
    avatar: "NG",
    text: "Best decision of my life was joining IICS for Data Science. The Python and Power BI training is thorough and project-based. I got placed before I even completed the course!",
    rating: 5,
  },
];
