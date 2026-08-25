/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import profileImage from './assets/images/Tamilps.png';
import project1Img from './assets/images/project1.gif';
import project2Img from './assets/images/project2.gif';
import project3Img from './assets/images/project3.jpg';
import project4Img from './assets/images/project4.gif';
import project5Img from './assets/images/project5.gif';
const projectImages = [
  project1Img,
  project2Img,
  project3Img,
  project4Img,
  project5Img
];
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronRight, 
  Languages,
  Code2,
  Database,
  Layout,
  Brain,
  Clock,
  Zap,
  GraduationCap,
  Briefcase,
  Globe,
  X,
  Target,
  Cpu,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { CONTENT, SKILLS, Language, Project, Internship, Education } from './constants';

const SectionTitle = ({ children, japanese }: { children: string, japanese?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="mb-12"
  >
    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-2">
      {children}
    </h2>
    {japanese && (
      <span className="text-emerald-500 font-mono text-sm uppercase tracking-widest opacity-80">
        {japanese}
      </span>
    )}
    <div className="h-1 w-20 bg-emerald-500 mt-4 rounded-full" />
  </motion.div>
);

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const toggleLang = () => setLang(prev => prev === 'en' ? 'jp' : 'en');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-400 font-sans overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-emerald-500 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 px-6 py-6 flex justify-between items-center mix-blend-difference">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold tracking-tighter text-white"
        >
          TC<span className="text-emerald-500">.</span>
        </motion.div>
        
        <div className="flex items-center gap-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleLang}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-colors"
          >
            <Languages size={18} className="text-emerald-500" />
            <span className="text-sm font-medium uppercase tracking-wider">
              {lang === 'en' ? '日本語' : 'English'}
            </span>
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-5xl w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span 
              className="inline-block text-emerald-500 font-mono text-sm tracking-[0.3em] uppercase mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {lang === 'en' ? "Welcome to my portfolio" : "ポートフォリオへようこそ"}
            </motion.span>
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white mb-8 leading-[0.9]">
              {CONTENT.hero.name.split(' ').map((word, i) => (
                <motion.span
                  key={i}
                  className="inline-block mr-4"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + (i * 0.1), duration: 0.8 }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p 
              className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 font-light tracking-wide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {CONTENT.hero.title[lang]}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col md:flex-row items-center justify-center gap-4"
            >
              <a 
                href="#projects"
                className="group relative px-8 py-4 bg-emerald-500 text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {CONTENT.hero.cta[lang]}
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </a>
              
              <div className="flex gap-4">
                {[
                  { icon: Github, href: CONTENT.contact.github },
                  { icon: Linkedin, href: CONTENT.contact.linkedin },
                  { icon: Mail, href: `mailto:${CONTENT.contact.email}` }
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4, color: '#10b981' }}
                    className="p-4 rounded-full border border-white/10 bg-white/5 text-zinc-400 transition-colors"
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-px h-12 bg-gradient-to-b from-emerald-500 to-transparent" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle japanese={lang === 'en' ? '自己紹介' : undefined}>
              {CONTENT.about.title[lang]}
            </SectionTitle>
            <p className="text-xl text-zinc-400 leading-relaxed font-light">
              {CONTENT.about.text[lang]}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square rounded-3xl overflow-hidden group"
          >
            <img 
              src={profileImage} 
              alt="Profile" 
              className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 border-2 border-emerald-500/20 rounded-3xl m-4 pointer-events-none group-hover:m-2 transition-all duration-500" />
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <SectionTitle japanese={lang === 'en' ? 'プロジェクト' : undefined}>
            {CONTENT.projects.title[lang]}
          </SectionTitle>
          
          <div className="grid md:grid-cols-1 gap-12">
            {CONTENT.projects.items.map((project: Project, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-zinc-900 border border-white/5 rounded-[2rem] overflow-hidden hover:border-emerald-500/30 transition-all duration-500 shadow-2xl"
              >
                <div className="grid lg:grid-cols-12 gap-0">
                  {/* Image Side */}
                  <div className="lg:col-span-5 h-72 lg:h-auto relative overflow-hidden">
                    <img 
                      src={projectImages[i]}
                      alt={project.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent lg:bg-gradient-to-r" />
                  </div>

                  {/* Content Side */}
                  <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center relative">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, j) => (
                        <span key={j} className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors tracking-tight">
                      {project.title[lang]}
                    </h3>

                    <p className="text-emerald-500/90 font-mono text-xs mb-6 italic">
                      {project.resumeSummary[lang]}
                    </p>

                    <p className="text-zinc-400 mb-8 leading-relaxed line-clamp-3">
                      {project.description[lang]}
                    </p>

                    {/* Hover Reveal Content */}
                    <div className="hidden lg:block absolute inset-0 bg-zinc-900/95 p-12 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-10">
                      <div className="h-full flex flex-col justify-center">
                        <div className="mb-6">
                          <h4 className="text-emerald-500 font-mono text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                            <Target size={14} /> {lang === 'en' ? 'Problem Solved' : '解決した課題'}
                          </h4>
                          <p className="text-zinc-300 text-sm leading-relaxed">
                            {project.problemSolved[lang]}
                          </p>
                        </div>
                        <div className="mb-8">
                          <h4 className="text-emerald-500 font-mono text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                            <Cpu size={14} /> {lang === 'en' ? 'Technical Highlights' : '技術的ハイライト'}
                          </h4>
                          <p className="text-zinc-300 text-sm leading-relaxed">
                            {project.technicalHighlights[lang]}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          <button 
                            onClick={() => setSelectedProject(project)}
                            className="w-fit flex items-center gap-2 px-6 py-3 bg-emerald-500 text-black font-bold rounded-full hover:scale-105 active:scale-95 transition-all"
                          >
                            {lang === 'en' ? 'View Full Case Study' : 'ケーススタディを見る'}
                            <ExternalLink size={16} />
                          </button>
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noreferrer"
                              title="Dental Clinic Management System"
                              aria-label="Dental Clinic Management System"
                              className="w-fit flex items-center gap-2 px-6 py-3 bg-white/5 text-white border border-white/10 font-bold rounded-full hover:bg-white/10 hover:scale-105 active:scale-95 transition-all"
                            >
                              visit web
                              <ExternalLink size={16} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Mobile Button */}
                    <div className="lg:hidden flex flex-col gap-3">
                      <button 
                        onClick={() => setSelectedProject(project)}
                        className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-bold rounded-2xl hover:bg-emerald-500 hover:text-black transition-all"
                      >
                        {lang === 'en' ? 'View Case Study' : 'ケーススタディを見る'}
                        <ExternalLink size={16} />
                      </button>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          title="Dental Clinic Management System"
                          aria-label="Dental Clinic Management System"
                          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white/5 text-white border border-white/10 font-bold rounded-2xl hover:bg-white/10 transition-all"
                        >
                          visit web
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-5xl max-h-[90vh] bg-zinc-900 rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-6 md:p-8 border-b border-white/5 flex justify-between items-center bg-zinc-900/50 backdrop-blur-md sticky top-0 z-10">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                    {selectedProject.title[lang]}
                  </h3>
                  <p className="text-emerald-500 font-mono text-xs mt-1 uppercase tracking-widest">
                    {lang === 'en' ? 'Project Case Study' : 'プロジェクト・ケーススタディ'}
                  </p>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto p-6 md:p-12 custom-scrollbar">
                <div className="grid lg:grid-cols-3 gap-12">
                  {/* Main Info */}
                  <div className="lg:col-span-2 space-y-10">
                    <section>
                      <h4 className="text-white font-bold text-xl mb-4 flex items-center gap-2">
                        <FileText className="text-emerald-500" size={20} />
                        {lang === 'en' ? 'Overview' : '概要'}
                      </h4>
                      <p className="text-zinc-400 leading-relaxed text-lg">
                        {selectedProject.description[lang]}
                      </p>
                    </section>

                    <section className="grid md:grid-cols-2 gap-8">
                      <div className="p-6 rounded-3xl bg-white/5 border border-white/5">
                        <h4 className="text-emerald-500 font-mono text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                          <Target size={14} /> {lang === 'en' ? 'Problem Solved' : '解決した課題'}
                        </h4>
                        <p className="text-zinc-300 text-sm leading-relaxed">
                          {selectedProject.problemSolved[lang]}
                        </p>
                      </div>
                      <div className="p-6 rounded-3xl bg-white/5 border border-white/5">
                        <h4 className="text-emerald-500 font-mono text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                          <Cpu size={14} /> {lang === 'en' ? 'Technical Highlights' : '技術的ハイライト'}
                        </h4>
                        <p className="text-zinc-300 text-sm leading-relaxed">
                          {selectedProject.technicalHighlights[lang]}
                        </p>
                      </div>
                    </section>

                    <section>
                      <h4 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
                        <CheckCircle2 className="text-emerald-500" size={20} />
                        {lang === 'en' ? 'Core Features' : '主な機能'}
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {selectedProject.coreFeatures[lang].map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-3 p-4 rounded-2xl bg-zinc-800/50 border border-white/5">
                            <div className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                            <span className="text-zinc-300 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>

                  {/* Sidebar Info */}
                  <div className="space-y-8">
                    <div className="p-8 rounded-[2rem] bg-emerald-500/5 border border-emerald-500/10">
                      <h4 className="text-emerald-500 font-mono text-xs uppercase tracking-widest mb-6">
                        {lang === 'en' ? 'What this demonstrates' : 'このプロジェクトが示す能力'}
                      </h4>
                      <p className="text-zinc-300 text-sm leading-relaxed italic">
                        "{selectedProject.demonstrates[lang]}"
                      </p>
                    </div>

                    <div>
                      <h4 className="text-zinc-500 font-mono text-xs uppercase tracking-widest mb-4 px-2">
                        {lang === 'en' ? 'Stack' : '使用技術'}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tags.map((tag, idx) => (
                          <span key={idx} className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-medium border border-white/5">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6">
                      <h4 className="text-zinc-500 font-mono text-xs uppercase tracking-widest mb-4 px-2">
                        {lang === 'en' ? 'Resume Summary' : 'レジュメ要約'}
                      </h4>
                      <div className="p-4 rounded-2xl bg-zinc-800/30 border border-dashed border-white/10">
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          {selectedProject.resumeSummary[lang]}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Experience & Education */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Internship */}
          <div>
            <SectionTitle japanese={lang === 'en' ? '職務経験' : undefined}>
              {CONTENT.internships.title[lang]}
            </SectionTitle>
            <div className="space-y-12">
              {CONTENT.internships.items.map((item: Internship, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l border-white/10"
                >
                  <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                  <span className="text-emerald-500 font-mono text-xs tracking-widest mb-2 block">
                    {item.period}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-1">{item.company}</h3>
                  <p className="text-emerald-500/80 font-medium mb-4">{item.role[lang]}</p>
                  <p className="text-zinc-400 leading-relaxed font-light">
                    {item.description[lang]}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <SectionTitle japanese={lang === 'en' ? '学歴' : undefined}>
              {CONTENT.education.title[lang]}
            </SectionTitle>
            <div className="space-y-12">
              {CONTENT.education.items.map((item: Education, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l border-white/10"
                >
                  <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                  <span className="text-blue-500 font-mono text-xs tracking-widest mb-2 block">
                    {item.period}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-1">{item.degree[lang]}</h3>
                  <p className="text-zinc-400 font-medium mb-2">{item.institution}</p>
                  <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300">
                    {item.score}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-32 px-6 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto text-center">
          <SectionTitle japanese={lang === 'en' ? 'スキル' : undefined}>
            {CONTENT.skills.title[lang]}
          </SectionTitle>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {SKILLS.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -5, borderColor: 'rgba(16,185,129,0.3)' }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-zinc-900 border border-white/5 flex flex-col items-center gap-4 group transition-all"
              >
                <div className="p-4 rounded-2xl bg-emerald-500/5 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-black transition-all duration-300">
                  <skill.icon size={32} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">{skill.name}</h4>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                    {CONTENT.skills.categories[skill.category][lang]}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-8">
              {CONTENT.contact.title[lang]}
            </h2>
            <p className="text-xl text-zinc-400 mb-12 font-light">
              {CONTENT.contact.text[lang]}
            </p>
            
            <div className="flex flex-wrap justify-center gap-6">
              <a 
                href={`mailto:${CONTENT.contact.email}`}
                className="flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform"
              >
                <Mail size={20} />
                {lang === 'en' ? 'Email Me' : 'メールを送る'}
              </a>
              <div className="flex gap-4">
                <a 
                  href={CONTENT.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors"
                >
                  <Github size={24} />
                </a>
                <a 
                  href={CONTENT.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors"
                >
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center">
        <p className="text-zinc-500 text-sm font-mono tracking-widest">
          © {new Date().getFullYear()} TAMILINIYAN CHANDRASEKAR. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </div>
  );
}
