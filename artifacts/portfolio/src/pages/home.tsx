import { motion } from "framer-motion";
import { SiInstagram, SiSnapchat, SiX, SiFacebook } from "react-icons/si";
import { Code, Terminal, Cpu, Layers, ArrowDown, ExternalLink, Github, Mail, GraduationCap, Briefcase } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

const HeroSection = () => (
  <section className="min-h-screen flex flex-col justify-center px-6 md:px-16 pt-8 pb-16 relative overflow-hidden">
    <div className="nb-dot-grid absolute inset-0 opacity-40 pointer-events-none" />

    <div className="max-w-6xl w-full mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 items-center">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="space-y-8"
      >
        <div className="nb-tag">BCA Student</div>

        <div>
          <p className="font-mono text-base uppercase tracking-[0.3em] text-black/50 mb-2">Hi, I am</p>
          <h1 className="font-black text-[clamp(4rem,12vw,9rem)] leading-none tracking-tighter text-black uppercase">
            Adithyan
          </h1>
        </div>

        <p className="text-lg md:text-xl text-black/60 max-w-xl font-mono leading-relaxed border-l-4 border-black pl-5">
          Crafting digital experiences where logic meets design. BCA student building the web one line at a time.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#contact"
            className="nb-btn-black px-8 py-4 text-base uppercase tracking-wider"
          >
            Let's Talk
          </a>
          <a
            href="#projects"
            className="nb-btn px-8 py-4 text-base uppercase tracking-wider"
          >
            View Work
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        className="hidden lg:block"
      >
        <div className="relative w-64 h-80">
          <div className="absolute inset-0 bg-black translate-x-3 translate-y-3" />
          <div className="relative border-4 border-black w-full h-full overflow-hidden bg-white">
            <img
              src="/avatar.png"
              alt="Adithyan"
              className="w-full h-full object-cover grayscale"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80";
              }}
            />
            <div className="nb-stripe absolute bottom-0 left-0 right-0 h-16 opacity-30" />
          </div>
          <div className="absolute -bottom-5 -right-5 border-3 border-black bg-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider" style={{ border: "3px solid #000", boxShadow: "3px 3px 0 #000" }}>
            Currently: BCA Student
          </div>
        </div>
      </motion.div>
    </div>

    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2"
    >
      <ArrowDown className="w-6 h-6 text-black" strokeWidth={3} />
    </motion.div>

    <div className="nb-divider absolute bottom-0 left-0 right-0" />
  </section>
);

const AboutSection = () => (
  <section id="about" className="py-24 px-6 md:px-16 relative">
    <div className="nb-divider mb-0" />
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start pt-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="nb-section-title mb-10">About Me</h2>
          <div className="space-y-5 text-base text-black/70 font-mono leading-relaxed">
            <p>
              I'm a Bachelor of Computer Applications student with an obsessive curiosity for how things work behind the screen. My journey started with simple scripts and has evolved into building full-fledged applications.
            </p>
            <p>
              I believe in writing code that not only functions flawlessly but also feels alive. Every project is a chance to push boundaries, break conventions, and build something real.
            </p>
            <p className="text-black font-bold">
              Design + Code + Attitude.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={1}
          className="grid grid-cols-2 gap-5 pt-4"
        >
          {[
            { icon: Code, title: "Frontend", desc: "React, Tailwind, Motion" },
            { icon: Terminal, title: "Backend", desc: "Node.js, Databases" },
            { icon: Layers, title: "Design", desc: "UI/UX, Figma" },
            { icon: Cpu, title: "Core CS", desc: "DSA, Algorithms" },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              custom={idx * 0.5}
              variants={fadeUp}
              className="nb-card p-6"
            >
              <item.icon className="w-7 h-7 mb-4" strokeWidth={2.5} />
              <h3 className="font-black text-lg uppercase tracking-tight">{item.title}</h3>
              <p className="text-sm font-mono text-black/50 mt-1">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
    <div className="nb-divider mt-16" />
  </section>
);

const JourneySection = () => {
  const entries = [
    {
      year: "2023–Now",
      title: "BCA Student",
      place: "University",
      icon: GraduationCap,
      desc: "Deep diving into CS fundamentals, software engineering, and modern web tech. Hackathons, open source, and relentless learning.",
    },
    {
      year: "2022–2023",
      title: "Freelance Developer",
      place: "Self Employed",
      icon: Briefcase,
      desc: "Built responsive websites and landing pages for local clients using React and Tailwind. Real deadlines, real clients, real growth.",
    },
    {
      year: "2021–2022",
      title: "Self-Taught Coder",
      place: "The Internet",
      icon: Code,
      desc: "Started with HTML, CSS, and vanilla JS. Built useless but beautiful things. Learned Git. Never looked back.",
    },
  ];

  return (
    <section id="journey" className="py-24 px-6 md:px-16 bg-black text-white relative">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-black text-[clamp(2rem,5vw,3.5rem)] uppercase tracking-tighter border-b-4 border-white pb-3 mb-14 inline-block">
          Journey So Far
        </h2>

        <div className="space-y-8">
          {entries.map((e, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={idx}
              variants={fadeUp}
              className="border-3 border-white bg-black hover:bg-white hover:text-black transition-colors duration-200 group"
              style={{ border: "3px solid white", boxShadow: "6px 6px 0 white" }}
            >
              <div className="flex flex-col sm:flex-row items-start gap-6 p-7">
                <div className="shrink-0">
                  <div className="border-3 border-white group-hover:border-black p-3 transition-colors" style={{ border: "3px solid white" }}>
                    <e.icon className="w-7 h-7" strokeWidth={2.5} />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-4 mb-2">
                    <span className="font-mono text-sm font-bold bg-white text-black group-hover:bg-black group-hover:text-white px-2 py-0.5 transition-colors">
                      {e.year}
                    </span>
                    <span className="font-mono text-xs opacity-50 uppercase tracking-widest">{e.place}</span>
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight mb-2">{e.title}</h3>
                  <p className="font-mono text-sm opacity-70 leading-relaxed">{e.desc}</p>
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
    { name: "Figma", level: 85 },
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-16 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="nb-section-title mb-14">Skills</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={idx}
              variants={fadeUp}
              className="space-y-2"
            >
              <div className="flex justify-between items-center">
                <span className="font-black uppercase tracking-tight text-sm">{skill.name}</span>
                <span className="font-mono text-sm font-bold">{skill.level}%</span>
              </div>
              <div className="h-5 w-full border-3 border-black bg-white overflow-hidden" style={{ border: "3px solid #000" }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: idx * 0.08, ease: "easeOut" }}
                  className="h-full bg-black nb-stripe opacity-90"
                />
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
      category: "Web App",
      desc: "A futuristic dashboard with real-time data visualization and dark-mode customization.",
      tags: ["React", "Tailwind", "Charts"],
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80",
    },
    {
      title: "Pulse Analytics",
      category: "Data Platform",
      desc: "Student metrics tracker with interactive charts, filters, and clean UX.",
      tags: ["JavaScript", "Chart.js", "CSS"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    },
    {
      title: "Cipher System",
      category: "Utility Tool",
      desc: "Secure text encryption and decryption utility with a clean, no-fuss interface.",
      tags: ["Python", "Algorithms", "UI"],
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-16 bg-black text-white relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-black text-[clamp(2rem,5vw,3.5rem)] uppercase tracking-tighter border-b-4 border-white pb-3 mb-14 inline-block">
          Featured Work
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={idx}
              variants={fadeUp}
              className="bg-black border-3 border-white group transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1"
              style={{ border: "3px solid white", boxShadow: "6px 6px 0 white" }}
            >
              <div className="h-44 overflow-hidden border-b-3 border-white relative" style={{ borderBottom: "3px solid white" }}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute top-3 left-3">
                  <span className="font-mono text-xs font-bold bg-white text-black px-2 py-1 uppercase tracking-widest">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-black uppercase tracking-tight mb-2">{project.title}</h3>
                <p className="font-mono text-sm text-white/60 mb-5 leading-relaxed">{project.desc}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="font-mono text-xs border border-white/40 px-2 py-0.5 text-white/60 uppercase">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href="#"
                    className="flex items-center gap-2 border-2 border-white text-white px-3 py-1.5 text-xs font-black uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                  >
                    <Github className="w-3 h-3" /> Code
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-2 border-2 border-white text-white px-3 py-1.5 text-xs font-black uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" /> Live
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialSection = () => {
  const socials = [
    {
      name: "Instagram",
      handle: "@adhi_.x__",
      icon: SiInstagram,
      href: "https://www.instagram.com/adhi_.x__?igsh=Zm5nMG9remZnZDE4",
    },
    {
      name: "Snapchat",
      handle: "adhii_4x",
      icon: SiSnapchat,
      href: "https://www.snapchat.com/add/adhii_4x",
    },
    {
      name: "X / Twitter",
      handle: "@adhix_x",
      icon: SiX,
      href: "https://x.com/@adhix_x",
    },
    {
      name: "Facebook",
      handle: "Adithyan",
      icon: SiFacebook,
      href: "https://www.facebook.com/aadityas.aadityas?mibextid=LQQJ4d",
    },
  ];

  return (
    <section id="contact" className="py-24 px-6 md:px-16 relative">
      <div className="nb-divider mb-16" />
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="nb-section-title mb-6">Let's Connect</h2>
            <p className="font-mono text-base text-black/60 max-w-md leading-relaxed mb-8">
              Open to new opportunities, collabs, or just a conversation about tech and design. Find me on any of these platforms.
            </p>
            <a
              href="mailto:contact@adithyan.dev"
              className="nb-btn px-6 py-3 font-mono text-sm uppercase tracking-widest inline-flex items-center gap-3"
            >
              <Mail className="w-4 h-4" />
              Send Email
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {socials.map((social, idx) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={idx}
                variants={fadeUp}
                className="nb-card flex items-center gap-4 p-5 group"
                data-testid={`link-social-${social.name.toLowerCase().replace(/\s/g, "-")}`}
              >
                <div className="border-3 border-black p-3 group-hover:bg-black group-hover:text-white transition-colors" style={{ border: "3px solid #000" }}>
                  <social.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-black uppercase text-sm tracking-tight">{social.name}</p>
                  <p className="font-mono text-xs text-black/50">{social.handle}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="border-t-4 border-black bg-black text-white py-6 px-6 md:px-16">
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <span className="font-black text-xl uppercase tracking-tighter">Adithyan</span>
      <span className="font-mono text-xs text-white/40 uppercase tracking-widest">
        © {new Date().getFullYear()} — BCA Student
      </span>
    </div>
  </footer>
);

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[#f7f7f7] selection:bg-black selection:text-white">
      <HeroSection />
      <AboutSection />
      <JourneySection />
      <SkillsSection />
      <ProjectsSection />
      <SocialSection />
      <Footer />
    </main>
  );
}
