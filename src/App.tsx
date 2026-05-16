import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Code, 
  Cloud, 
  Brain, 
  ChevronRight, 
  Menu, 
  X, 
  Download,
  Terminal,
  Layers,
  Layout,
  Globe,
  Zap,
  CheckCircle2,
  Quote,
  Target
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';

import AIAssistant from './components/AIAssistant';

// Typing Animation Component
const TypingText = ({ texts }: { texts: string[] }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    if (subIndex === texts[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 75 : 150);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, texts]);

  useEffect(() => {
    const timeout2 = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  return (
    <span className="font-mono text-blue-400">
      {`${texts[index].substring(0, subIndex)}${blink ? '|' : ' '}`}
    </span>
  );
};

// Section Header Component
const SectionHeader = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="mb-16 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight"
    >
      {title}
    </motion.h2>
    <motion.div 
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      className="h-1 w-24 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 mx-auto mb-6 rounded-full"
    />
    <motion.p 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="text-slate-400 max-w-2xl mx-auto text-lg"
    >
      {subtitle}
    </motion.p>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  const skills = [
    { name: 'HTML5', icon: <Code className="w-6 h-6" />, level: 95 },
    { name: 'CSS3', icon: <Layers className="w-6 h-6" />, level: 90 },
    { name: 'JavaScript', icon: <Terminal className="w-6 h-6" />, level: 85 },
    { name: 'Git & GitHub', icon: <Github className="w-6 h-6" />, level: 80 },
    { name: 'Responsive Design', icon: <Layout className="w-6 h-6" />, level: 95 },
    { name: 'AI & ML', icon: <Brain className="w-6 h-6" />, level: 75 },
    { name: 'Cloud Computing', icon: <Cloud className="w-6 h-6" />, level: 70 },
    { name: 'Web Dev', icon: <Globe className="w-6 h-6" />, level: 90 },
    { name: 'Problem Solving', icon: <Zap className="w-6 h-6" />, level: 85 },
  ];

  const projects = [
    {
      title: "Online Learning System",
      desc: "A comprehensive platform for future-ready education with interactive modules.",
      tech: ["React", "Firebase", "Tailwind"],
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800",
      github: "#",
      demo: "#"
    },
    {
      title: "Premium Portfolio v1",
      desc: "A high-performance personal brand showcase with glassmorphism design.",
      tech: ["React", "Motion", "Tailwind"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      github: "#",
      demo: "#"
    },
    {
      title: "Future Gondar Project",
      desc: "Smart city initiative concept focusing on sustainable tech integration.",
      tech: ["IoT", "Cloud", "Analytics"],
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800",
      github: "#",
      demo: "#"
    },
    {
      title: "AI Analysis Engine",
      desc: "A machine learning tool for predictive data modeling in development.",
      tech: ["Python", "TensorFlow", "API"],
      image: "https://images.unsplash.com/photo-1555255707-c07966488bc7?auto=format&fit=crop&q=80&w=800",
      github: "#",
      demo: "#"
    }
  ];

  const services = [
    { title: "Frontend Development", desc: "Building high-performance, accessible, and beautiful user interfaces using modern frameworks.", icon: <Code /> },
    { title: "Responsive Design", desc: "Ensuring your website looks incredible on every device, from mobile to ultra-wide monitors.", icon: <Layout /> },
    { title: "Portfolio Creation", desc: "Crafting unique digital identities for professionals that leave a lasting impression.", icon: <Target /> },
    { title: "Tech Research", desc: "In-depth exploration of AI, ML, and Cloud trends to solve complex business problems.", icon: <Brain /> }
  ];

  const testimonials = [
    { name: "Sami K.", role: "Project Manager", text: "Assefa creates modern and responsive professional websites with an eye for detail." },
    { name: "Sara T.", role: "IT Lead", text: "A fast learner who understands the balance between aesthetics and functionality." }
  ];

  return (
    <div className="relative font-sans">
      <AIAssistant />
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-blue-500 origin-left z-50 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${!scrolled ? 'bg-transparent py-6' : 'bg-slate-950/80 backdrop-blur-lg border-b border-white/5 py-4'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-display font-bold text-gradient"
          >
            ASSEFA<span className="text-white">.C</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-sm font-medium hover:text-blue-400 transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" className="px-5 py-2 rounded-full border border-blue-500/50 hover:bg-blue-500/10 transition-all text-sm font-medium block">
              Hire Me
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute top-full left-0 w-full bg-slate-900/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
            >
              <div className="flex flex-col p-6 space-y-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium hover:text-blue-400 py-2 border-b border-white/5"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Floating Social Icons */}
      <div className="fixed left-6 bottom-0 hidden lg:flex flex-col items-center space-y-6 after:w-[1px] after:h-24 after:bg-blue-500/50 z-30">
        <a href="#" className="hover:text-blue-400 hover:-translate-y-1 transition-all"><Github className="w-5 h-5" /></a>
        <a href="#" className="hover:text-blue-400 hover:-translate-y-1 transition-all"><Linkedin className="w-5 h-5" /></a>
        <a href="#" className="hover:text-blue-400 hover:-translate-y-1 transition-all"><Mail className="w-5 h-5" /></a>
      </div>

      <main>
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10 animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[100px] -z-10" />
          
          <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h5 className="text-blue-400 font-mono mb-4 tracking-widest uppercase">Hi, I'm Assefa Chalie</h5>
              <h1 className="text-5xl lg:text-7xl font-display font-bold mb-6 leading-tight">
                Empowering the Future Through <span className="text-gradient">Technology</span>
              </h1>
              <div className="text-xl md:text-2xl text-slate-300 mb-8 font-light h-8">
                I am a <TypingText texts={["Future Developer", "IT Specialist", "AI Enthusiast", "Cloud Researcher"]} />
              </div>
              <p className="text-slate-400 mb-10 leading-relaxed text-lg max-w-md">
                I am an Information Technology student passionate about solving real-world problems through innovative web solutions and intelligent systems.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="px-8 py-4 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all flex items-center gap-2 group">
                  Hire Me <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#projects" className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl font-bold hover:bg-white/10 transition-all block">
                  View Projects
                </a>
              </div>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8 }}
               className="relative lg:col-start-2 flex justify-center"
            >
              <div className="relative w-72 h-72 md:w-96 md:h-96">
                <div className="absolute inset-0 bg-blue-500 rounded-[2rem] rotate-6 blur-2xl opacity-20 animate-pulse" />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-[2rem] -rotate-3 overflow-hidden border-2 border-white/10 shadow-2xl">
                   <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
                    alt="Assefa Chalie" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader 
              title="About Me" 
              subtitle="Passionate IT student and developer dedicated to crafting digital excellence." 
            />
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-square rounded-3xl overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 p-4">
                  <img 
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" 
                    alt="Work space" 
                    className="w-full h-full object-cover rounded-2xl" 
                  />
                  <div className="absolute -bottom-8 -right-8 bg-slate-900/40 backdrop-blur-lg border border-slate-800/50 p-8 rounded-3xl hidden lg:block shadow-2xl">
                     <p className="text-4xl font-bold text-blue-400">2+</p>
                     <p className="text-sm text-slate-400">Years Learning</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold mb-6">Innovative IT Student & Tech Enthusiast</h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  I am currently pursuing my degree in Information Technology, where I've developed a deep fascination for the intersection of web development and advanced computing technologies. My journey is fueled by a desire to master the tools that shape our future.
                </p>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  My career goal is to become a top-tier Software Architect, bridging the gap between human needs and artificial intelligence. I focus on creating scalable, user-centric applications that solve real-world problems.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-10">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-blue-400 w-5 h-5" />
                    <span>University Student</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-blue-400 w-5 h-5" />
                    <span>Full-Stack Focus</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-blue-400 w-5 h-5" />
                    <span>AI Researcher</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-blue-400 w-5 h-5" />
                    <span>Quick Learner</span>
                  </div>
                </div>
                <button className="px-6 py-3 border border-blue-500/50 rounded-xl hover:bg-blue-500/10 transition-all flex items-center gap-2 font-bold">
                  <Download className="w-5 h-5" /> Download CV
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader 
              title="Technical Arsenal" 
              subtitle="The technologies and tools I use to bring ideas to life." 
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-slate-900/40 backdrop-blur-lg border border-slate-800/50 hover:border-blue-500/30 transition-all duration-300 p-6 rounded-2xl group"
                >
                  <div className="flex justify-between items-center mb-4">
                    <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                      {skill.icon}
                    </div>
                    <span className="text-sm font-mono text-blue-400 font-bold">{skill.level}%</span>
                  </div>
                  <h4 className="text-lg font-bold mb-4">{skill.name}</h4>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      viewport={{ once: true }}
                      className="h-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader 
              title="Featured Projects" 
              subtitle="A selection of my recent works and future-shaping concepts." 
            />
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, i) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-slate-900/40 backdrop-blur-lg border border-slate-800/50 hover:border-blue-500/30 transition-all duration-300 rounded-3xl overflow-hidden flex flex-col h-full group"
                >
                  <div className="relative overflow-hidden aspect-video">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map(t => (
                        <span key={t} className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
                          {t}
                        </span>
                      ))}
                    </div>
                    <h4 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors tracking-tight">{project.title}</h4>
                    <p className="text-slate-400 mb-8 leading-relaxed text-sm">
                      {project.desc}
                    </p>
                    <div className="mt-auto flex items-center gap-6">
                      <a href={project.github} className="flex items-center gap-2 text-sm font-bold hover:text-blue-400 transition-all uppercase tracking-widest">
                        <Github className="w-4 h-4" /> Code
                      </a>
                      <a href={project.demo} className="flex items-center gap-2 text-sm font-bold hover:text-blue-400 transition-all uppercase tracking-widest">
                        <ExternalLink className="w-4 h-4" /> Demo
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader 
              title="Expertise" 
              subtitle="Specialized services built on cutting-edge technology standards." 
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, i) => (
                <motion.div
                   key={service.title}
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.1 }}
                   viewport={{ once: true }}
                   className="p-8 bg-slate-900/40 backdrop-blur-lg border border-slate-800/50 hover:border-blue-500/30 transition-all duration-300 rounded-2xl text-center flex flex-col items-center group"
                >
                  <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all">
                    {service.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {service.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Me Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
             <div className="bg-slate-900/40 backdrop-blur-lg border border-slate-800/50 p-12 lg:p-20 rounded-[3rem] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[80px] -z-10" />
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <div>
                    <h2 className="text-4xl font-display font-bold mb-8">Why Work With Me?</h2>
                    <div className="space-y-6">
                      {[
                        { title: "Creative Thinking", desc: "Approaching problems from unique angles to find optimal solutions." },
                        { title: "Fast Learner", desc: "Rapidly adapting to new stacks and industry-leading standards." },
                        { title: "Strong Mindset", desc: "Built for resilience and high-stakes problem resolution." }
                      ].map((item, i) => (
                        <div key={i} className="flex gap-6">
                          <div className="w-10 h-10 shrink-0 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center border border-blue-500/30 font-bold">
                            {i + 1}
                          </div>
                          <div>
                            <h5 className="font-bold text-lg mb-1">{item.title}</h5>
                            <p className="text-slate-400 text-sm">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                    {[
                      { label: "Projects Done", value: "15+" },
                      { label: "Happy Clients", value: "20+" },
                      { label: "Experience", value: "2+ Yrs" },
                      { label: "Technologies", value: "10+" }
                    ].map((stat, i) => (
                      <div key={i} className="text-center p-8 bg-white/5 rounded-3xl border border-white/5 shadow-inner">
                        <p className="text-4xl font-display font-bold text-gradient mb-2">{stat.value}</p>
                        <p className="text-xs uppercase tracking-widest text-slate-500 font-bold whitespace-nowrap">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
             </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader title="Words from Peers" subtitle="Kind words from people I've collaborated with." />
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {testimonials.map((t) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-slate-900/40 backdrop-blur-lg border border-slate-800/50 p-10 rounded-3xl relative"
                >
                  <Quote className="absolute top-6 right-8 w-12 h-12 text-blue-500/10" />
                  <p className="text-lg italic text-slate-300 mb-8 leading-relaxed">
                   "{t.text}"
                  </p>
                  <div>
                    <h5 className="font-bold">{t.name}</h5>
                    <p className="text-sm text-blue-400">{t.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader title="Let's Connect" subtitle="Ready to start a new project or explore possibilities together." />
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1 space-y-8">
                <div className="bg-slate-900/40 backdrop-blur-lg border border-slate-800/50 p-8 rounded-2xl">
                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                      <Mail />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Email Me</p>
                      <p className="font-bold text-sm md:text-base">assefachalie183@gmail.com</p>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-900/40 backdrop-blur-lg border border-slate-800/50 p-8 rounded-2xl">
                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                      <Phone />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Call Me</p>
                      <p className="font-bold">+251 900 000 000</p>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-900/40 backdrop-blur-lg border border-slate-800/50 p-8 rounded-2xl">
                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                      <MapPin />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Location</p>
                      <p className="font-bold">Addis Ababa, Ethiopia</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2">
                <form className="bg-slate-900/40 backdrop-blur-lg border border-slate-800/50 p-10 rounded-3xl space-y-6" onSubmit={async (e: React.FormEvent<HTMLFormElement>) => {
                  e.preventDefault();
                  const target = e.target as HTMLFormElement;
                  const formData = new FormData(target);
                  const data = Object.fromEntries(formData.entries());
                  
                  try {
                    const response = await fetch('/api/contact', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(data),
                    });
                    const result = await response.json();
                    if (result.success) {
                      alert(result.message);
                      target.reset();
                    }
                  } catch (err) {
                    console.error('Submission failed', err);
                    alert('Something went wrong. Please try again.');
                  }
                }}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold ml-1">Full Name</label>
                      <input name="name" type="text" required className="w-full bg-slate-950/50 border border-white/10 rounded-xl p-4 focus:border-blue-500 outline-none transition-all placeholder:text-slate-700" placeholder="Enter your name" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold ml-1">Email Address</label>
                      <input name="email" type="email" required className="w-full bg-slate-950/50 border border-white/10 rounded-xl p-4 focus:border-blue-500 outline-none transition-all placeholder:text-slate-700" placeholder="you@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold ml-1">Subject</label>
                    <input name="subject" type="text" className="w-full bg-slate-950/50 border border-white/10 rounded-xl p-4 focus:border-blue-500 outline-none transition-all placeholder:text-slate-700" placeholder="Project Inquiry" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold ml-1">Your Message</label>
                    <textarea name="message" required rows={5} className="w-full bg-slate-950/50 border border-white/10 rounded-xl p-4 focus:border-blue-500 outline-none transition-all resize-none placeholder:text-slate-700" placeholder="Let's talk about your vision..."></textarea>
                  </div>
                  <button type="submit" className="w-full py-4 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all">
                    Send Message <ChevronRight className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="text-2xl font-display font-bold text-gradient">
              ASSEFA<span className="text-white">.C</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
              {navLinks.map(l => (
                <a key={l.name} href={l.href} className="text-sm text-slate-500 hover:text-white transition-colors">{l.name}</a>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all"><Github className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all"><Mail className="w-5 h-5" /></a>
            </div>
          </div>
          <div className="text-center text-slate-600 text-sm">
             © {new Date().getFullYear()} Assefa Chalie | All Rights Reserved
          </div>
        </div>
      </footer>
    </div>
  );
}
