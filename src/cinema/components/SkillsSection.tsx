import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

const bentoCategories = [
  {
    "title": "RETAIL APIs",
    "badge": "BACKOFFICE",
    "items": [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Data"
    ],
    "description": "Order creation, discounts, tax calculation, multiple payments and receipt printing.",
    "stat": "20+ APIs",
    "colSpan": "lg:col-span-7"
  },
  {
    "title": "ACCESS CONTROL",
    "badge": "SECURITY",
    "items": [
      "Spring Security",
      "JWT"
    ],
    "description": "End-to-end authentication for protected BackOffice endpoints.",
    "stat": "500+ USERS",
    "colSpan": "lg:col-span-5"
  },
  {
    "title": "DATA INTERCHANGE",
    "badge": "ALPEN",
    "items": [
      "AWS S3",
      "CSV",
      "TXT"
    ],
    "description": "Bulk imports and exports between store databases and file storage.",
    "stat": "1M+ RECORDS",
    "colSpan": "lg:col-span-5"
  },
  {
    "title": "AI DEVELOPMENT",
    "badge": "WORKFLOW",
    "items": [
      "Spring AI",
      "LLMs",
      "Claude"
    ],
    "description": "I use Spring AI for model integration and Claude for specification-driven implementation and tests on BackOffice.",
    "stat": "SPEC-DRIVEN",
    "colSpan": "lg:col-span-7"
  },
  {
    "title": "DATA & MESSAGING",
    "badge": "ARCHITECTURE",
    "items": [
      "RabbitMQ",
      "MySQL",
      "MongoDB"
    ],
    "description": "RabbitMQ carries asynchronous events between services. My database work spans relational tables and document collections.",
    "stat": "SQL / NoSQL",
    "colSpan": "lg:col-span-7"
  },
  {
    "title": "BUILD & DELIVERY",
    "badge": "TOOLING",
    "items": [
      "Maven",
      "JUnit",
      "Postman",
      "SonarQube",
      "Docker",
      "GitLab CI/CD",
      "AWS EC2"
    ],
    "description": "Maven packages the services. JUnit and Postman verify API behavior, and SonarQube flags issues before release.",
    "stat": "CI/CD",
    "colSpan": "lg:col-span-5"
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const SkillsSection: React.FC = () => {
  const [, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="skills"
      className="relative w-screen bg-black text-[#f3f2fc] font-sans selection:bg-[#dcd9f1] selection:text-black pt-8 pb-24 px-6 sm:px-12 lg:px-20 overflow-hidden flex flex-col justify-center"
    >
      {/* Ambient Glows */}
      <div className="absolute top-1/3 left-1/4 w-[34rem] h-[34rem] bg-[#baabff]/5 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[28rem] h-[28rem] bg-[#9993b8]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-7"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#baabff]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            03 / SKILLS
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#baabff]/80 via-[#9993b8]/40 to-transparent" />
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#dcd9f1] to-[#b3a1d5] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              BACKEND
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#ece9ff] via-[#d4c2ff] to-[#b3a1d5] drop-shadow-[0_8px_25px_rgba(155,128,214,0.35)]">
              ENGINEERING STACK.
            </span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {bentoCategories.map((block, idx) => (
            <motion.div
              key={block.title}
              variants={cardVariants}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className={`${block.colSpan} relative p-8 sm:p-9 rounded-sm border border-[#9993b8]/35 bg-[#212239]/85 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-[#baabff]/80 hover:shadow-[0_16px_45px_rgba(186,171,255,0.14)] cursor-pointer group`}
            >
              {/* Top Subtle Border Highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#baabff]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Corner Minimal Pins */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#baabff]/40 group-hover:border-[#baabff] transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#baabff]/40 group-hover:border-[#baabff] transition-colors duration-300" />

              {/* Card Meta Header */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#baabff] group-hover:text-[#ece9ff] transition-colors">
                  {block.badge}
                </span>
                <span className="text-[10px] font-mono px-2.5 py-0.5 border border-[#9993b8]/40 text-[#cccede] bg-[#212239] group-hover:border-[#baabff]/50 group-hover:text-white transition-all">
                  {block.stat}
                </span>
              </div>

              {/* Title */}
              <h3
                className="text-3xl sm:text-4xl font-normal tracking-wide text-white mb-3 group-hover:text-[#ece9ff] transition-colors"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {block.title}
              </h3>

              {/* Description */}
              <p
                className="text-xs sm:text-sm text-[#cccede] font-light leading-relaxed mb-7 max-w-xl group-hover:text-[#dcd9f1] transition-colors"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {block.description}
              </p>

              {/* Interactive Tag Chips */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#9993b8]/20">
                {block.items.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 text-[10.5px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#9993b8]/35 bg-[#212239] text-[#dcd9f1] group-hover:border-[#baabff]/50 group-hover:bg-[#504762] group-hover:text-white transition-all duration-300"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default SkillsSection;