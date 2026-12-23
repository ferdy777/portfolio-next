"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface CaseStudy {
  company: string;
  title: string;
  description: string;
  outcome: string;
  link: string;
  tags: string[];
}

const containerVariants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const caseStudies: CaseStudy[] = [
  {
    "company": "QuickMechs",
    "title": "Vehicle booking and marketplace",
    "description": "Automotive platform for booking verified mechanics and buying and selling vehicles; built the multi-step booking flow with VIN decoding.",
    "outcome": "Vehicle booking and marketplace",
    "link": "https://www.quickmechs.com/",
    "tags": [
      "React",
      "Redux",
      "Context API",
      "Material UI",
      "Tailwind CSS",
      "Cypress"
    ]
  },
  {
    "company": "Utility Hub",
    "title": "Nationwide utility bill payments",
    "description": "Nationwide bill payment platform for utilities across Nigeria; built the responsive services and landing pages.",
    "outcome": "Nationwide utility bill payments",
    "link": "https://utilityhub.ng/",
    "tags": [
      "React",
      "TypeScript",
      "Context API",
      "Tailwind CSS",
      "REST APIs"
    ]
  },
  {
    "company": "Gmedics",
    "title": "Pharmaceutical trade network",
    "description": "Pharmaceutical trading company website connecting manufacturers with healthcare providers, distributors, and pharmacies across Nigeria; built the Home, About Us, Services, and Contact pages.",
    "outcome": "Pharmaceutical trade network",
    "link": "https://gmedics.com.ng/",
    "tags": [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs"
    ]
  },
  {
    "company": "Eglobal ICT Hub",
    "title": "IT consulting platform",
    "description": "IT consulting and solutions platform for businesses pursuing digital transformation; built and maintained frontend pages.",
    "outcome": "IT consulting platform",
    "link": "https://eglobalicthub.com/",
    "tags": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "Git"
    ]
  }
];

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <motion.div
      variants={itemVariants}
      className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-0 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02] overflow-hidden"
    >
      {/* Visual panel — live screenshot of the actual site */}
      <div className="relative flex flex-col justify-end p-8 min-h-[220px] overflow-hidden bg-gradient-to-br from-blue-600 to-blue-900">
        <img
          src={`https://api.microlink.io/?url=${encodeURIComponent(study.link)}&screenshot=true&meta=false&embed=screenshot.url`}
          alt={`${study.company} website preview`}
          loading="lazy"
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <span className="relative text-white/90 text-sm font-semibold tracking-widest uppercase">
          {study.company}
        </span>
        <span className="relative text-white/70 text-xs mt-1">
          {study.outcome}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-10 flex flex-col">
        <span className="text-xs font-semibold tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-2">
          {study.company}
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
          {study.title}
        </h3>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
          {study.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href={study.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:gap-3 transition-all"
        >
          Visit Site
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >

          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-16 max-w-2xl"
          >
            Products built and shipped to production.
          </motion.h2>

          <div className="grid grid-cols-1 gap-8">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.company} study={study} />
            ))}
          </div>

          <div className="mt-16 border-t border-blue-200 dark:border-white/10 pt-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Education</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">B.Sc Physics, University of Benin, Benin City, Nigeria</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
