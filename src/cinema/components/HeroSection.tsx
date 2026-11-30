import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { links } from '../../content';
import { useReducedMotion } from 'framer-motion';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.2,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const HeroSection: React.FC = () => {
  const reduced = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  return (
    <section id="home" className="cinema-hero relative w-full h-screen overflow-hidden bg-black text-[#f3f2fc] font-sans selection:bg-[#dcd9f1] selection:text-black">
      {/* ================= 2. FIXED VIDEO LAYER ================= */}
      <div className="hero-film-layer absolute inset-0 z-0 overflow-hidden pointer-events-none bg-black flex items-center justify-end">
        {reduced ? <img className="backend-film" src="Assets/stage/technology-orbit.jpg" alt="Java surrounded by Spring, RabbitMQ, MongoDB, MySQL, Docker and AWS logos"/> : <video ref={video} onPause={() => setPaused(true)} onPlay={() => setPaused(false)} className="backend-film" autoPlay muted loop playsInline poster="Assets/stage/technology-orbit.jpg" src="Assets/stage/technology-orbit.mp4" aria-label="Animated technology stack with Java at the center and six connected technology logos"/>}

      </div>
      {!reduced && <button className="film-toggle" onClick={() => {
        const film = video.current;
        if (film?.paused) void film.play().catch(() => setPaused(true));
        else film?.pause();
      }}>{paused ? 'Play motion' : 'Pause motion'}</button>}
      {/* ================= 4. CONTENT LAYER ================= */}
      <div className="hero-content relative z-10 flex flex-col justify-between h-full w-full px-6 sm:px-12 lg:px-16 pt-6 pb-8 pointer-events-none">
        
        {/* Main Hero Row */}
        <div className="hero-row relative flex flex-col md:flex-row items-center justify-between w-full pt-4 pb-2 my-auto">
          
          {/* LEFT: Balanced Headline & Actions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-sm sm:max-w-md md:max-w-lg lg:max-w-[37rem] xl:max-w-[40rem] pointer-events-auto z-20"
          >
            {/* Massive Condensed Headline */}
            <motion.div variants={fadeUpVariants} className="relative mb-3.5 select-none">
              <h1
                className="text-6xl sm:text-7xl md:text-8xl lg:text-[7.2rem] xl:text-[7.8rem] tracking-tight uppercase leading-[0.83]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {/* Line 1: JAVA */}
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#dcd9f1] to-[#b3a1d5] drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                  JAVA
                </span>

                {/* Line 2: BACKEND */}
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#ece9ff] via-[#d4c2ff] to-[#b3a1d5] drop-shadow-[0_8px_25px_rgba(155,128,214,0.35)]">
                  BACKEND
                </span>

                {/* Line 3: SYSTEMS */}
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#d4c2ff] via-[#b3a1d5] to-[#b3a1d5] drop-shadow-[0_10px_30px_rgba(145,118,195,0.4)]">
                  ENGINEER
                </span>
              </h1>
            </motion.div>

            {/* Subtitle Technologies */}
            <motion.div variants={fadeUpVariants} className="mb-4">
              <p
                className="text-[10px] sm:text-[11px] md:text-xs font-normal tracking-[0.28em] uppercase text-[#cccede]"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                RETAIL PLATFORMS <span className="text-[#9993b8] mx-1">•</span> MICROSERVICES <span className="text-[#9993b8] mx-1">•</span> API DESIGN
              </p>
            </motion.div>

            {/* 3-Line Description */}
            <motion.div
              variants={fadeUpVariants}
              className="text-xs sm:text-sm md:text-[13.5px] font-light text-[#cccede] leading-[1.8] tracking-wide max-w-lg mb-6 space-y-1"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <p>
                Spring Boot services power pricing, payments and orders across 100+ stores.
                <br />
                At Toshiba, I developed the checkout APIs that take a sale from its first item to a printed receipt.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-row items-center gap-4 sm:gap-6"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {/* Explore My Work CTA */}
              <motion.a
                href="#work"
                whileHover={{ scale: 1.02 }}
                className="relative inline-flex items-center space-x-3 px-6 sm:px-7 py-3.5 border border-[#9993b8] bg-[#212239]/80 hover:border-[#baabff] text-[#f3f2fc] hover:text-[#f3f2fc] text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_25px_rgba(186,171,255,0.18)]"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#dcd9f1]/40 to-transparent pointer-events-none" />
                <span>EXPLORE MY WORK</span>
                <span className="transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs">
                  ↗
                </span>
              </motion.a>

              {/* Download Resume Button */}
              <motion.a
                href={links.resume}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                className="relative inline-flex items-center space-x-2 px-6 sm:px-7 py-3.5 border border-[#9993b8]/40 hover:border-[#9993b8] text-[#cccede] hover:text-[#f3f2fc] text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300"
              >
                <span>DOWNLOAD RESUME</span>
                <span className="transform transition-transform duration-300 group-hover:translate-y-0.5 text-xs">
                  ↓
                </span>
              </motion.a>
            </motion.div>
          </motion.div>

        </div>

        {/* Bottom Spacer */}
        <div className="h-2" />
      </div>
    </section>
  );
};

export default HeroSection;