"use client";

import { motion } from "framer-motion";

interface Role {
  company: string;
  title: string;
  duration: string;
  location: string;
  bullets: string[];
  tags: string[];
}

const containerVariants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const roles: Role[] = [
  {
    "company": "Skuulnex",
    "title": "Frontend Engineer",
    "duration": "Oct 2025 - Present",
    "location": "Nigeria (Remote)",
    "bullets": [
      "Architected and delivered a multi-tenant school management platform using React and TypeScript, enabling isolated data handling and independent onboarding for multiple school clients.",
      "Implemented the platform admin and organization admin applications for managing schools, including school listing and detail views for platform staff and school administrators.",
      "Built secure tenant onboarding and authentication flows, streamlining client activation and enforcing role-based access across platform admins and organization admins.",
      "Developed a reusable component library with Tailwind CSS and Zustand, reducing UI duplication and accelerating feature delivery across platform modules.",
      "Integrated frontend interfaces with Swagger-documented REST APIs for accurate, low-latency data flow between client and server.",
      "Compressed and optimized image and SVG assets, delivering a smoother onboarding experience and faster application performance."
    ],
    "tags": [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "REST APIs"
    ]
  },
  {
    "company": "Quickmech",
    "title": "Frontend Engineer",
    "duration": "Oct 2023 - Sep 2025",
    "location": "United Kingdom (Remote)",
    "bullets": [
      "Engineered a multi-step vehicle booking system with VIN decoding and dynamic form validation using React, Redux, Context API, and Material UI, reducing user input errors and improving booking completion flow.",
      "Integrated AI-powered vehicle pricing and damage assessment services via real-time APIs, enabling instant, data-driven cost estimates.",
      "Streamlined bulk uploads of vehicle damage photos with client-side compression (browser-image-compression), cutting file sizes before upload for a faster, smoother user experience.",
      "Used Cypress to test the Quickmech web application.",
      "Collaborated with backend engineers on VIN lookup and vehicle data API integrations.",
      "Built a scalable, reusable component library with Tailwind CSS and Context API, improving UI consistency and reducing development time.",
      "Worked closely with designers via Figma to deliver responsive, pixel-perfect interfaces across all device sizes."
    ],
    "tags": [
      "React",
      "Redux",
      "Material UI",
      "Cypress"
    ]
  },
  {
    "company": "Eglobal ICT Hub",
    "title": "Frontend Developer",
    "duration": "Jan 2023 - Sep 2023",
    "location": "Nigeria (Remote)",
    "bullets": [
      "Contributed to client-facing projects including the Utility-Hub website and web app.",
      "Boosted Utility-Hub page speed by optimizing image and SVG assets, delivering a faster, smoother browsing experience.",
      "Built the Utility-Hub services page with React, TypeScript, and Context API as a fully responsive, production-ready page.",
      "Developed responsive Login, Signup, and Forgot Password pages for the Utility-Hub web app.",
      "Integrated frontend features with backend APIs using Postman documentation."
    ],
    "tags": [
      "React",
      "TypeScript",
      "Context API"
    ]
  },
  {
    "company": "HNG Internship",
    "title": "Frontend Developer Intern",
    "duration": "Oct 2022 - Nov 2022",
    "location": "Nigeria (Remote)",
    "bullets": [
      "Built responsive, cross-browser interfaces with HTML, CSS, and JavaScript from design specifications.",
      "Collaborated in agile sprints with code reviews and Git/GitHub, completing the Frontend Development Track."
    ],
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Git"
    ]
  }
];

function RoleCard({ role, isLast }: { role: Role; isLast: boolean }) {
  return (
    <motion.div variants={itemVariants} className="relative pl-5 sm:pl-14">
      {/* Timeline rail */}
      <div className="absolute left-0 top-1.5 bottom-0 w-px bg-slate-200 dark:bg-white/10 last:hidden" />
      <span className="absolute left-0 top-1.5 -translate-x-1/2 w-3 h-3 rounded-full bg-blue-500 ring-4 ring-blue-500/20" />

      <div className={`${isLast ? "mb-0" : "mb-12"} rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02] p-6 sm:p-8`}>
        <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
          {role.duration}
        </span>

        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-2 mb-1">
          {role.company}
        </h3>

        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-1">
          {role.title}
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-500 mb-5">{role.location}</p>

        <ul className="space-y-2.5 mb-5">
          {role.bullets.map((bullet, i) => (
            <li key={i} className="flex gap-3 text-slate-600 dark:text-slate-300 leading-relaxed">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {role.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-24 bg-slate-50 dark:bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >

          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-[1.15] mb-16 max-w-3xl"
          >
            4 years of shipping products people rely on.
          </motion.h2>

          <div className="max-w-3xl">
            {roles.map((role, index) => (
              <RoleCard key={role.company} role={role} isLast={index === roles.length - 1} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
