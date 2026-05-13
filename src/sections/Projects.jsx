import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const projects = [
  {
    name: "Archon Capital",
    category: "FinTech Startup",
    tag: "Website + Branding",
    story:
      "Rebuilt their entire digital presence in 6 weeks. Positioned them for a Series A raise.",
    metrics: ["+410% organic traffic", "3.2x conversion rate"],
    bgColor: "#0D1117",
    glowColor: "rgba(59,130,246,0.18)",
    accentColor: "#3B82F6",
    shapes: (
      <>
        <rect x="10%" y="15%" width="35%" height="4%" rx="4" fill="rgba(59,130,246,0.5)" />
        <rect x="10%" y="25%" width="80%" height="2.5%" rx="3" fill="rgba(255,255,255,0.08)" />
        <rect x="10%" y="31%" width="65%" height="2.5%" rx="3" fill="rgba(255,255,255,0.06)" />
        <rect x="10%" y="37%" width="75%" height="2.5%" rx="3" fill="rgba(255,255,255,0.05)" />
        <rect x="10%" y="50%" width="38%" height="12%" rx="8" fill="rgba(59,130,246,0.35)" />
        <rect x="52%" y="50%" width="20%" height="12%" rx="8" fill="rgba(255,255,255,0.06)" />
        <rect x="10%" y="70%" width="80%" height="1.5%" rx="2" fill="rgba(255,255,255,0.04)" />
        <rect x="10%" y="75%" width="55%" height="1.5%" rx="2" fill="rgba(255,255,255,0.03)" />
        <circle cx="85%" cy="20%" r="6%" fill="rgba(59,130,246,0.15)" />
      </>
    ),
  },
  {
    name: "Stellr Agency",
    category: "B2B SaaS",
    tag: "AI Automation + Lead Gen",
    story:
      "Built an automated outbound system that books 40+ sales calls per month with zero manual effort.",
    metrics: ["40+ calls/month", "$0 ad spend"],
    bgColor: "#0A0A0A",
    glowColor: "rgba(139,92,246,0.18)",
    accentColor: "#8B5CF6",
    shapes: (
      <>
        <rect x="8%" y="12%" width="84%" height="22%" rx="8" fill="rgba(139,92,246,0.1)" stroke="rgba(139,92,246,0.2)" strokeWidth="1" />
        <rect x="15%" y="18%" width="30%" height="3%" rx="3" fill="rgba(139,92,246,0.5)" />
        <rect x="15%" y="24%" width="50%" height="2%" rx="2" fill="rgba(255,255,255,0.08)" />
        <rect x="8%" y="40%" width="40%" height="18%" rx="8" fill="rgba(139,92,246,0.12)" stroke="rgba(139,92,246,0.15)" strokeWidth="1" />
        <rect x="52%" y="40%" width="40%" height="18%" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <circle cx="20%" cy="49%" r="4%" fill="rgba(139,92,246,0.3)" />
        <circle cx="64%" cy="49%" r="4%" fill="rgba(255,255,255,0.08)" />
        <rect x="8%" y="66%" width="84%" height="2%" rx="2" fill="rgba(255,255,255,0.04)" />
        <rect x="8%" y="72%" width="60%" height="2%" rx="2" fill="rgba(255,255,255,0.03)" />
      </>
    ),
  },
  {
    name: "Kova Wellness",
    category: "DTC Brand",
    tag: "Funnel + Content System",
    story:
      "Designed a full-funnel content engine that scaled from $18k to $140k MRR in 4 months.",
    metrics: ["$18k → $140k MRR", "7.8x ROAS"],
    bgColor: "#080F0D",
    glowColor: "rgba(16,185,129,0.18)",
    accentColor: "#10B981",
    shapes: (
      <>
        <rect x="10%" y="10%" width="38%" height="38%" rx="10" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.2)" strokeWidth="1" />
        <rect x="52%" y="10%" width="38%" height="17%" rx="8" fill="rgba(16,185,129,0.08)" stroke="rgba(16,185,129,0.12)" strokeWidth="1" />
        <rect x="52%" y="31%" width="38%" height="17%" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <circle cx="29%" cy="29%" r="8%" fill="rgba(16,185,129,0.2)" />
        <path d="M 25% 29% Q 29% 22% 33% 29%" stroke="rgba(16,185,129,0.7)" strokeWidth="2" fill="none" />
        <rect x="10%" y="55%" width="80%" height="2.5%" rx="3" fill="rgba(255,255,255,0.06)" />
        <rect x="10%" y="61%" width="55%" height="2.5%" rx="3" fill="rgba(255,255,255,0.05)" />
        <rect x="10%" y="72%" width="30%" height="10%" rx="6" fill="rgba(16,185,129,0.3)" />
        <rect x="44%" y="72%" width="24%" height="10%" rx="6" fill="rgba(255,255,255,0.05)" />
      </>
    ),
  },
];

function ProjectMockup({ bgColor, glowColor, shapes }) {
  return (
    <div
      className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative"
      style={{ background: bgColor }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 50% 30%, ${glowColor}, transparent)`,
        }}
      />
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 75"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {shapes}
      </svg>
    </div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="work"
      ref={ref}
      className="py-20 px-5 md:py-32 md:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12"
        >
          {/* Header */}
          <div className="space-y-4 max-w-2xl">
            <motion.span
              variants={fadeUp}
              className="text-xs font-semibold tracking-[0.2em] uppercase text-nova-blue block"
            >
              Selected Work
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="font-display text-display-lg font-bold text-nova-white"
            >
              Results, not promises.
            </motion.h2>
          </div>

          {/* Projects */}
          <motion.div variants={stagger} className="space-y-6 md:space-y-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.name}
                variants={fadeUp}
                className="bg-nova-card border border-nova-border rounded-2xl p-6 md:p-8 grid md:grid-cols-2 gap-8 items-center group"
              >
                {/* Info — alternates side on desktop */}
                <div
                  className={`space-y-5 ${i % 2 === 1 ? "md:order-2" : ""}`}
                >
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs font-semibold text-nova-muted uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span
                      className="text-xs font-medium px-3 py-1 rounded-full border"
                      style={{
                        color: project.accentColor,
                        borderColor: project.accentColor + "40",
                        background: project.accentColor + "12",
                      }}
                    >
                      {project.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-display-md font-bold text-nova-white mb-3">
                      {project.name}
                    </h3>
                    <p className="text-base text-nova-silver leading-relaxed">
                      {project.story}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {project.metrics.map((m) => (
                      <div
                        key={m}
                        className="flex items-center gap-2 bg-nova-charcoal border border-nova-border rounded-xl px-4 py-2.5"
                      >
                        <div
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: project.accentColor }}
                        />
                        <span className="text-sm font-semibold text-nova-white">
                          {m}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button className="inline-flex items-center gap-2 text-sm font-medium text-nova-silver hover:text-nova-white transition-colors duration-200 group/btn min-h-[44px]">
                    View Case Study
                    <ArrowUpRight
                      size={14}
                      className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200"
                    />
                  </button>
                </div>

                {/* Mockup */}
                <div className={i % 2 === 1 ? "md:order-1" : ""}>
                  <ProjectMockup
                    bgColor={project.bgColor}
                    glowColor={project.glowColor}
                    shapes={project.shapes}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
