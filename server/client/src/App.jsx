import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github, Linkedin, Mail, Phone, MapPin, ExternalLink, GraduationCap,
  Briefcase, Trophy, Code, Smartphone, ShieldCheck, Music, Images,
  Menu, X, Send, ArrowRight, Star, Award, Clock, CheckCircle
} from 'lucide-react';

// --- API Service ---
const api = {
  getProfile: () => fetch('/api/profile').then(res => res.json()),
  sendContact: (data) => fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json())
};

// --- Components ---
const Section = ({ id, title, subtitle, children }) => (
  <section id={id} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
        {subtitle}
      </p>
    )}
    <div className="mt-12">{children}</div>
  </section>
);

const Badge = ({ children, variant = "default" }) => {
  const variants = {
    default: "bg-white/60 dark:bg-white/5 backdrop-blur shadow-sm border border-gray-200 dark:border-gray-700",
    primary: "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg",
    secondary: "bg-gradient-to-r from-gray-500 to-gray-600 text-white"
  };
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
};

const Card = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="rounded-2xl border bg-white/70 dark:bg-gray-800/50 backdrop-blur shadow-sm overflow-hidden hover:shadow-xl transition-all"
  >
    {children}
  </motion.div>
);

// --- Main App ---
export default function Portfolio() {
  const [profile, setProfile] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  useEffect(() => {
    // Fetch profile data
    api.getProfile().then(data => setProfile(data));
    
    // Dark mode
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDarkMode(prefersDark);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.sendContact(formData);
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      alert('Failed to send message. Please try again.');
    }
  };

  if (!profile) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-950 dark:to-black text-slate-900 dark:text-slate-100">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/90 dark:bg-black/70 border-b border-gray-200 dark:border-gray-800">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {profile.name}
          </a>
          
          <div className="hidden md:flex gap-6">
            {['about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
              <a key={item} href={`#${item}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors capitalize">
                {item}
              </a>
            ))}
          </div>
          
          <div className="flex items-center gap-3">
            <a href={profile.github} target="_blank" rel="noreferrer" className="p-2 rounded-full border hover:shadow">
              <Github className="w-5 h-5" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-full border hover:shadow">
              <Linkedin className="w-5 h-5" />
            </a>
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full border">
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="py-20 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="uppercase tracking-wide text-sm text-blue-600 dark:text-blue-400 font-semibold">Hello, I'm</p>
            <h1 className="mt-2 text-4xl md:text-6xl font-extrabold tracking-tight">{profile.name}</h1>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">{profile.role}</p>
            
            <div className="mt-8 flex flex-wrap gap-4">
              <Badge variant="primary">
                <MapPin className="w-4 h-4 mr-1" /> {profile.location}
              </Badge>
              <Badge variant="secondary">
                <Mail className="w-4 h-4 mr-1" /> {profile.email}
              </Badge>
              <Badge>
                <Phone className="w-4 h-4 mr-1" /> {profile.phone}
              </Badge>
            </div>
            
            <div className="mt-10 flex gap-4">
              <a href="#projects" className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium shadow hover:opacity-90">
                View Projects
              </a>
              <a href="#contact" className="px-6 py-3 rounded-xl border font-medium hover:shadow">
                Contact Me
              </a>
            </div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <Card>
              <div className="p-8 text-center">
                <div className="text-8xl mb-4">👨‍💻</div>
                <h3 className="text-2xl font-bold mb-2">Final-year B.Tech (CSE)</h3>
                <p className="text-gray-600 dark:text-gray-300">Focused on Android & Full-Stack</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <Section id="about" title="About" subtitle="Final-year B.Tech student aiming to become a professional Android and Full-Stack Developer. I love building real-world products with clean code, strong security, and great UX — and I’m actively preparing to join a top tech company.">
        <Card>
          <div className="p-6">
            <p className="text-lg leading-relaxed">
              I'm constantly learning and pushing myself to stay at the forefront of technology. 
              When I'm not coding, you'll find me contributing to open-source projects, 
              participating in hackathons, or exploring new frameworks and tools to expand my skill set.
            </p>
          </div>
        </Card>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Skills" subtitle="Technologies and strengths I work with.">
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 font-semibold"><Code className="w-5 h-5" /> Technical</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {['C++', 'Java', 'Kotlin', 'Python', 'Android', 'SQL', 'Full-Stack'].map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </div>
          </Card>
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 font-semibold"><Smartphone className="w-5 h-5" /> Tools</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Git & GitHub', 'REST APIs', 'Firebase', 'CI/CD'].map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </div>
          </Card>
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 font-semibold"><Briefcase className="w-5 h-5" /> Soft Skills</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Teamwork', 'Problem-Solving'].map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects" subtitle="Selected work demonstrating impact and craft.">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "DigitalTrustVote",
              icon: <ShieldCheck className="w-5 h-5" />,
              tagline: "End-to-end encrypted, blockchain-backed digital voting platform.",
              bullets: [
                "Secure identity verification, encrypted ballots, auditable ledger",
                "Tech: Kotlin/Android, Node.js, Firebase, Smart-contract ready"
              ]
            },
            {
              title: "ZenBeats",
              icon: <Music className="w-5 h-5" />,
              tagline: "Music streaming app with playlists, offline cache, and clean UI.",
              bullets: [
                "Adaptive streaming, search, and user libraries",
                "Tech: Java/Kotlin, ExoPlayer, Firebase, REST"
              ]
            },
            {
              title: "My Online Photo Album",
              icon: <Images className="w-5 h-5" />,
              tagline: "Responsive photo gallery with upload, tags, and sharing.",
              bullets: [
                "Auth, image compression, and album permissions",
                "Tech: HTML/CSS/JS, PHP, MySQL (or Firebase)"
              ]
            }
          ].map((p, i) => (
            <Card key={p.title} delay={i * 0.1}>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {p.icon}
                    <h3 className="font-semibold text-lg">{p.title}</h3>
                  </div>
                </div>
                <p className="mt-2 text-gray-600 dark:text-gray-300">{p.tagline}</p>
                <ul className="mt-4 space-y-2 list-disc list-inside">
                  {p.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="mt-4 flex gap-2">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm px-3 py-1.5 rounded-xl border hover:shadow"
                  >
                    <Github className="w-4 h-4" /> GitHub
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" title="Experience" subtitle="Internships and relevant exposure.">
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              org: "AICTE",
              role: "Intern",
              period: "Summer 2023",
              details: ["Participated in national-level initiatives and hands-on learning."]
            },
            {
              org: "Cisco",
              role: "Intern / Trainee",
              period: "Winter 2022",
              details: ["Completed industry-oriented modules and practical labs."]
            }
          ].map((i, idx) => (
            <Card key={i.org} delay={idx * 0.1}>
              <div className="p-6">
                <div className="flex items-center gap-2 font-semibold"><Briefcase className="w-5 h-5" /> {i.org}</div>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{i.role} <span className="mx-1">•</span> {i.period}</p>
                <ul className="mt-3 space-y-2 list-disc list-inside">
                  {i.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact" subtitle="I’m open to internships, SDE roles, and Android/Full-Stack opportunities.">
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <div className="p-6">
              <div className="space-y-3">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-2">
                  <Mail className="w-5 h-5" /> {profile.email}
                </a>
                <a href={`tel:${profile.phone}`} className="flex items-center gap-2">
                  <Phone className="w-5 h-5" /> {profile.phone}
                </a>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" /> {profile.location}
                </div>
              </div>
            </div>
          </Card>
          <Card>
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-3">
                <input 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full border rounded-xl px-3 py-2 bg-transparent" 
                  placeholder="Your name" 
                  required 
                />
                <input 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  type="email"
                  className="w-full border rounded-xl px-3 py-2 bg-transparent" 
                  placeholder="Your email" 
                  required 
                />
                <input 
                  value={formData.subject}
                  onChange={e => setFormData({...formData, subject: e.target.value})}
                  className="w-full border rounded-xl px-3 py-2 bg-transparent" 
                  placeholder="Subject" 
                  required 
                />
                <textarea 
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full border rounded-xl px-3 py-2 bg-transparent min-h-[120px]" 
                  placeholder="Message" 
                  required 
                />
                <button 
                  type="submit" 
                  className="w-full px-5 py-2.5 rounded-2xl bg-black text-white dark:bg-white dark:text-black font-medium shadow hover:opacity-90"
                >
                  Send
                </button>
              </form>
            </div>
          </Card>
        </div>
      </Section>

      <footer className="border-t py-8 text-center text-gray-600 dark:text-gray-400">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </footer>
    </div>
  );
}