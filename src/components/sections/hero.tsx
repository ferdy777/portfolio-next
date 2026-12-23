"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const ghost =
  "rounded-lg border border-white/30 px-5 py-3 font-semibold text-white hover:bg-white/10 transition-colors";

export function Hero() {
  return (
    <section id="home" className="hero-field pt-24 pb-16 sm:pt-32 sm:pb-24 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="order-2 lg:order-1 text-center lg:text-left"
        >
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
            Ferdinard Stephen
          </h1>
          <p className="mt-4 text-xl sm:text-2xl font-semibold text-cyan-400">Frontend Engineer</p>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/85 max-w-2xl mx-auto lg:mx-0">
            Frontend Engineer with 4 years of experience building production web applications with React, Next.js, TypeScript and JavaScript across education, fintech, automotive, healthcare and SaaS.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3 justify-center lg:justify-start">
            <a href="#projects" className="rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-blue-950 hover:bg-cyan-300 transition-colors">View my work</a>
            <a href="/Ferdinard_Stephen_Frontend_Resume_Skuulnex.pdf" download="Ferdinard_Stephen_Frontend_Resume.pdf" className={ghost}>Download CV</a>
            <a href="https://github.com/ferdy777" target="_blank" rel="noopener noreferrer" className={ghost}>GitHub</a>
          </div>
        </motion.div>
        <div className="order-1 lg:order-2 relative mx-auto w-44 h-44 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] bg-cyan-400" />
          <div className="relative h-full w-full overflow-hidden rounded-[2rem]">
            <Image src="/images/profile.jpeg" alt="Ferdinard Stephen" fill sizes="320px" className="object-cover" priority />
          </div>
        </div>
      </div>
    </section>
  );
}
