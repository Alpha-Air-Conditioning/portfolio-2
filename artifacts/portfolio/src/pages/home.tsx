import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SiInstagram, SiSnapchat, SiX, SiFacebook } from "react-icons/si";
import { Code, Terminal, Cpu, MonitorPlay, Layers, ArrowRight, ExternalLink, Github, Mail, GraduationCap, Briefcase, Award } from "lucide-react";

// Components
const Background = () => {
  return (
    <div className="blob-container">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-[0.03] mix-blend-overlay"></div>
    </div>
  );
};

const WaveDivider = () => (
  <div className="w-full overflow-hidden leading-none opacity-20 my-12">
    <svg className="relative block w-[calc(100%+1.3px)] h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-primary/50"></path>
    </svg>
  </div>
);

const SectionHeading = ({ children, align = "left" }: { children: React.ReactNode, align?: "left" | "center" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${align === "center" ? "text-center" : ""}`}
    >
      <h2 className="text-3xl md:text-5xl font-bold inline-block relative">
        <span className="relative z-10 text-white">{children}</span>
        <span className="absolute -bottom-2 left-0 w-full h-1 bg-primary/40 rounded-full blur-[1px]"></span>
        <span className="absolute -bottom-2 left-0 w-2/3 h-1 bg-primary rounded-full"></span>
      </h2>
    </motion.div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 md:px-12 overflow-hidden">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start space-y-6"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-sm text-primary-foreground font-medium tracking-wide">BCA Student & Developer</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight tracking-tighter">
            <span className="block text-white">Hi, I am</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#9B30FF] to-[#C084FC] drop-shadow-[0_0_15px_rgba(155,48,255,0.4)]">
              Adithyan
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl font-light leading-relaxed">
            Crafting digital experiences at the intersection of design and logic. Exploring the depths of technology through elegant code and dynamic interfaces.
          </p>
          
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-4 rounded-full bg-primary text-white font-semibold text-lg hover:shadow-[0_0_20px_rgba(155,48,255,0.6)] transition-all duration-300"
            >
              Let's Talk
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-4 rounded-full bg-white/5 text-white font-semibold text-lg border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              View Work
            </motion.a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-primary rounded-full blur-[60px] opacity-40 animate-pulse"></div>
            <div className="absolute inset-4 rounded-full border border-primary/30 z-0"></div>
            <div className="absolute inset-8 rounded-full border border-secondary/20 z-0 border-dashed"></div>
            <div className="relative z-10 w-full h-full rounded-full overflow-hidden border-2 border-primary/50 shadow-[0_0_30px_rgba(155,48,255,0.3)] p-2 backdrop-blur-sm bg-black/40">
              <img 
                src="/avatar.png" 
                alt="Adithyan" 
                className="w-full h-full object-cover rounded-full grayscale-[20%] contrast-125 brightness-110 hover:grayscale-0 transition-all duration-700"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80";
                }}
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-black/60 border border-primary/30 p-4 rounded-2xl z-20 backdrop-blur-xl shadow-xl flex items-center gap-3 hover:scale-105 transition-transform duration-300">
              <Terminal className="text-primary w-6 h-6" />
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Currently</p>
                <p className="text-sm text-white font-medium">BCA Student</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-50"
      >
        <ArrowRight className="w-6 h-6 rotate-90 text-white" />
      </motion.div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 relative z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeading>About Me</SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-lg text-muted-foreground"
          >
            <p>
              I am a Bachelor of Computer Applications (BCA) student with an insatiable curiosity for how things work behind the screen. My journey started with simple scripts and has evolved into building full-fledged applications.
            </p>
            <p>
              I believe in writing code that not only functions flawlessly but also feels alive. The intersection of technical logic and creative design is where I thrive. Every project is an opportunity to learn something new and push the boundaries of what's possible on the web.
            </p>
            <p className="text-white font-medium">
              When I'm not coding, you can find me exploring new tech stacks, designing interfaces, or losing myself in the digital world.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: Code, title: "Frontend", desc: "React, Tailwind, Motion" },
              { icon: Terminal, title: "Backend", desc: "Node.js, Databases" },
              { icon: Layers, title: "Design", desc: "UI/UX, Figma" },
              { icon: Cpu, title: "Core", desc: "Data Structures, Algos" }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 hover:border-primary/30 transition-all duration-300 group">
                <item.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-white font-semibold text-lg">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  const experiences = [
    {
      year: "2023 - Present",
      title: "Bachelor of Computer Applications",
      company: "University",
      icon: GraduationCap,
      desc: "Deep diving into computer science fundamentals, software engineering, and modern web technologies. Participating in hackathons and tech communities."
    },
    {
      year: "2022 - 2023",
      title: "Freelance Web Developer",
      company: "Self Employed",
      icon: Briefcase,
      desc: "Built custom websites and landing pages for local businesses using React and modern CSS frameworks, focusing on performance and responsive design."
    },
    {
      year: "2021 - 2022",
      title: "Self-Taught Programmer",
      company: "The Internet",
      icon: Code,
      desc: "Started the journey with HTML, CSS, and basic JavaScript. Built foundational projects and learned version control with Git."
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 md:px-12 relative z-10 bg-black/20">
      <div className="max-w-4xl mx-auto">
        <SectionHeading align="center">Journey So Far</SectionHeading>
        
        <div className="mt-16 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="relative pl-12 md:pl-0"
            >
              {/* Timeline line */}
              <div className="absolute left-0 top-0 bottom-[-48px] w-px bg-white/10 md:left-1/2 md:-translate-x-1/2 last:bottom-0"></div>
              
              <div className={`md:flex items-center justify-between w-full ${idx % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                {/* Timeline node */}
                <div className="absolute left-[-16px] top-1 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-black border-2 border-primary flex items-center justify-center z-10 shadow-[0_0_15px_rgba(155,48,255,0.4)]">
                  <exp.icon className="w-4 h-4 text-primary" />
                </div>
                
                <div className="md:w-5/12"></div>
                
                <div className={`md:w-5/12 bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-primary/40 transition-colors backdrop-blur-sm relative group ${idx % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                  {/* Subtle glow on hover */}
                  <div className="absolute inset-0 bg-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <span className="text-primary font-mono text-sm font-semibold mb-2 inline-block bg-primary/10 px-3 py-1 rounded-full">{exp.year}</span>
                  <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                  <p className="text-white/60 text-sm font-medium mb-4">{exp.company}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {exp.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SkillsSection = () => {
  const skills = [
    { name: "JavaScript", level: 90 },
    { name: "React.js", level: 85 },
    { name: "HTML & CSS", level: 95 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Node.js", level: 70 },
    { name: "Python", level: 75 },
    { name: "C++", level: 80 },
    { name: "Figma", level: 85 }
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-12 relative z-10 bg-black/40 backdrop-blur-sm border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        <SectionHeading align="center">Technical Arsenal</SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8 mt-12">
          {skills.map((skill, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="space-y-2 group"
            >
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-white group-hover:text-primary transition-colors">{skill.name}</span>
                <span className="text-primary">{skill.level}%</span>
              </div>
              <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + (idx * 0.1), ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full relative"
                >
                  <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/30 blur-[2px]"></div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectsSection = () => {
  const projects = [
    {
      title: "Neon Nexus",
      category: "Web Application",
      desc: "A futuristic dashboard interface with real-time data visualization and customizable dark mode themes.",
      tags: ["React", "Tailwind", "Recharts"],
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80"
    },
    {
      title: "Pulse Analytics",
      category: "Data Platform",
      desc: "A data tracking tool for student metrics with interactive charts and dynamic filtering.",
      tags: ["JavaScript", "Chart.js", "CSS"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
    },
    {
      title: "Cipher System",
      category: "Utility Tool",
      desc: "A secure text encryption and decryption utility built with elegant UI.",
      tags: ["Python", "Algorithms", "UI"],
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 relative z-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeading>Featured Work</SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-500"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-all duration-500"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[30%] group-hover:grayscale-0"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-primary font-bold uppercase tracking-wider mb-2">{project.category}</p>
                <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 line-clamp-3">{project.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs bg-white/10 text-white/80 px-2 py-1 rounded-md border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 relative z-20">
                  <a href="#" className="flex items-center gap-2 text-sm font-semibold text-white hover:text-primary transition-colors bg-white/5 px-3 py-1.5 rounded-lg hover:bg-white/10">
                    <Github className="w-4 h-4" /> Code
                  </a>
                  <a href="#" className="flex items-center gap-2 text-sm font-semibold text-white hover:text-primary transition-colors bg-white/5 px-3 py-1.5 rounded-lg hover:bg-white/10">
                    <ExternalLink className="w-4 h-4" /> Live
                  </a>
                </div>
              </div>
              
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialSection = () => {
  const socials = [
    { name: "Instagram", icon: SiInstagram, href: "https://www.instagram.com/adhi_.x__?igsh=Zm5nMG9remZnZDE4", color: "hover:text-[#E1306C] hover:border-[#E1306C] hover:bg-[#E1306C]/10" },
    { name: "Snapchat", icon: SiSnapchat, href: "https://www.snapchat.com/add/adhii_4x", color: "hover:text-[#FFFC00] hover:border-[#FFFC00] hover:bg-[#FFFC00]/10" },
    { name: "X", icon: SiX, href: "https://x.com/@adhix_x", color: "hover:text-white hover:border-white hover:bg-white/10" },
    { name: "Facebook", icon: SiFacebook, href: "https://www.facebook.com/aadityas.aadityas?mibextid=LQQJ4d", color: "hover:text-[#1877F2] hover:border-[#1877F2] hover:bg-[#1877F2]/10" }
  ];

  return (
    <section id="contact" className="py-24 px-6 md:px-12 relative z-10 flex flex-col items-center">
      <div className="max-w-4xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-12 backdrop-blur-md relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -z-10"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-[80px] -z-10"></div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Let's Connect</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
            Open to new opportunities, collaborations, or just a chat about technology and design. Drop a message on any of these platforms.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {socials.map((social, idx) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className={`flex items-center gap-3 px-6 py-4 rounded-xl bg-black/50 border border-white/10 text-white/70 transition-all duration-300 ${social.color}`}
              >
                <social.icon className="w-6 h-6" />
                <span className="font-medium tracking-wide">{social.name}</span>
              </motion.a>
            ))}
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-center gap-4 text-white/80">
            <Mail className="w-5 h-5 text-primary" />
            <a href="mailto:contact@adithyan.dev" className="font-mono hover:text-primary transition-colors">contact@adithyan.dev</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-8 text-center text-white/40 text-sm font-medium border-t border-white/5 relative z-10 bg-black/60 backdrop-blur-sm">
    <p>© {new Date().getFullYear()} Adithyan. Crafted with precision & dark energy.</p>
  </footer>
);

export default function Home() {
  return (
    <main className="min-h-screen w-full relative selection:bg-primary/30 selection:text-white">
      <Background />
      <HeroSection />
      <WaveDivider />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <WaveDivider />
      <ProjectsSection />
      <SocialSection />
      <Footer />
    </main>
  );
}
