import { projects as work, links } from '../../content';
import React from 'react';
import { useStackedCards } from './useStackedCards';
import { motion } from 'framer-motion';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  modules: string[][];
  githubUrl: string;
  tech: string[];
  metrics: { label: string; value: string }[];
}

const projects: Project[] = work.map((p, i) => ({
  number: '0' + (i + 1), title: p.name, category: p.domain,
  description: p.intro, modules: p.modules,
  githubUrl: links.email, tech: p.stack.split('  /  '),
  metrics: [{label: p.unit, value: p.metric}]
}));

export const ProjectsSection: React.FC = () => {
  const list = useStackedCards();

  return (
    <section
      id="work"
      className="relative w-full bg-black text-[#f3f2fc] font-sans selection:bg-[#dcd9f1] selection:text-black pt-20 pb-32 px-6 sm:px-12 lg:px-20"
    >
      {/* Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-[36rem] h-[36rem] bg-[#baabff]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#9993b8]/5 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-5"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#baabff]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            02 / FEATURED WORK
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#baabff]/80 via-[#9993b8]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#dcd9f1] to-[#b3a1d5] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              SELECTED
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#ece9ff] via-[#d4c2ff] to-[#b3a1d5] drop-shadow-[0_8px_25px_rgba(155,128,214,0.35)]">
              PROJECTS.
            </span>
          </h2>

          <p
            className="text-xs sm:text-sm font-light text-[#cccede] max-w-sm mt-4 md:mt-0 leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Follow a sale through BackOffice, then see how Alpen keeps the till balance in step with store activity.
          </p>
        </motion.div>

        <div className="project-list" ref={list}>
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="relative w-full rounded-2xl border border-[#9993b8]/50 bg-[#212239] p-8 sm:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.98)] group overflow-hidden transition-colors duration-500 hover:border-[#baabff]">
                
                {/* Top Gold Border Light Flare */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#baabff]/80 to-transparent" />

                {/* Corner Minimal L-Brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#baabff]/60 group-hover:border-[#baabff] transition-colors" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#baabff]/60 group-hover:border-[#baabff] transition-colors" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#baabff]/60 group-hover:border-[#baabff] transition-colors" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#baabff]/60 group-hover:border-[#baabff] transition-colors" />

                {/* Big Background Watermark Number */}
                <span
                  className="absolute -bottom-6 -right-3 text-8xl sm:text-9xl font-bold text-[#f3f2fc]/5 select-none pointer-events-none leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {project.number}
                </span>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                  
                  {/* Left Column (7 Cols) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-xs font-mono font-bold text-[#baabff]">
                          {project.number} //
                        </span>
                        <span className="text-[10.5px] font-mono tracking-[0.25em] uppercase text-[#cccede]">
                          {project.category}
                        </span>
                      </div>

                      <h3
                        className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4 group-hover:text-[#ece9ff] transition-colors uppercase leading-[0.9]"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="text-xs sm:text-sm md:text-[14px] font-light text-[#cccede] leading-[1.85] tracking-wide mb-8 max-w-2xl"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {project.description}
                      </p>
                      <details onToggle={event => {
                        const details = event.currentTarget;
                        const header = document.querySelector('.site-header');
                        if (details.open && details.getBoundingClientRect().top < (header?.getBoundingClientRect().bottom ?? 0)) {
                          details.scrollIntoView({ block: 'start' });
                        }
                      }}>
                        <summary>Engineering details</summary>
                        <dl>{project.modules.map(([title, detail]) => (
                          <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
                        ))}</dl>
                      </details>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-6 border-t border-[#9993b8]/25">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#9993b8]/40 bg-[#212239] text-[#dcd9f1] group-hover:border-[#baabff]/50 transition-all duration-300"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (5 Cols) */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 lg:pl-6 lg:border-l lg:border-[#9993b8]/25">
                    <div className="space-y-3">
                      <span className="text-[9.5px] font-mono tracking-[0.25em] uppercase text-[#9993b8] block mb-2">
                        // ARCHITECTURE METRICS
                      </span>
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-sm border border-[#9993b8]/25 bg-[#141729] flex items-center justify-between"
                        >
                          <span className="text-[10px] font-mono text-[#cccede]">
                            {m.label}
                          </span>
                          <span className="text-[11px] font-mono font-medium text-[#ece9ff]">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-3 px-6 py-3.5 border border-[#9993b8] bg-[#212239] hover:border-[#baabff] hover:bg-[#baabff] text-[#f3f2fc] hover:text-black text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(186,171,255,0.1)]"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      <span>ASK ABOUT THIS PROJECT</span>
                      <span className="text-xs">↗</span>
                    </a>
                  </div>

                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;