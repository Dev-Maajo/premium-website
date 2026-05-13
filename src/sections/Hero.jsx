import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

function useCountUp(end, duration = 1500, inView = false) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;

    const isFloat = String(end).includes(".");
    const numericEnd = parseFloat(String(end).replace(/[^0-9.]/g, ""));
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * numericEnd;

      if (isFloat) {
        setCount(current.toFixed(1));
      } else {
        setCount(Math.floor(current));
      }

      if (progress < 1) requestAnimationFrame(step);
      else setCount(isFloat ? numericEnd.toFixed(1) : numericEnd);
    };

    requestAnimationFrame(step);
  }, [inView, end, duration]);

  return count;
}

const headlineWords1 = ["Built", "for", "brands"];
const headlineWords2 = ["that", "dominate."];

const floatingCards = [
  { metric: "+320%", label: "Avg. Lead Growth", delay: 0 },
  { metric: "12M+", label: "Impressions Generated", delay: 1.5 },
  { metric: "48h", label: "Delivery Systems", delay: 3 },
];

function FloatingCard({ metric, label, delay, className }) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay }}
      className={`bg-nova-card border border-nova-border rounded-2xl p-4 shadow-card-lg backdrop-blur-sm ${className}`}
    >
      <div className="text-2xl font-bold text-nova-white">{metric}</div>
      <div className="text-xs text-nova-silver mt-0.5">{label}</div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center pt-24 pb-20 px-5 md:px-8 overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-nova-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left column */}
          <div>
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="space-y-6"
            >
              {/* Eyebrow */}
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 bg-nova-blue/10 border border-nova-blue/20 text-nova-blue text-xs font-semibold tracking-[0.15em] uppercase px-4 py-2 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-nova-blue animate-pulse-slow" />
                  AI-Powered Growth Agency
                </span>
              </motion.div>

              {/* Headline */}
              <div className="text-display-xl font-bold text-nova-white">
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {headlineWords1.map((word, i) => (
                    <motion.span
                      key={word + i}
                      variants={fadeUp}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {headlineWords2.map((word, i) => (
                    <motion.span
                      key={word + i}
                      variants={fadeUp}
                      className={`inline-block ${word === "dominate." ? "text-nova-blue" : ""}`}
                    >
                      {word}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Subheadline */}
              <motion.p
                variants={fadeUp}
                className="text-base md:text-lg text-nova-silver leading-relaxed max-w-lg"
              >
                We engineer high-converting websites, AI automation systems, and creative strategies that compound. No fluff. Just growth.
              </motion.p>

              {/* CTAs */}
              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-4 pt-2"
              >
                <a
                  href="#contact"
                  className="bg-nova-blue text-white font-semibold px-6 py-3.5 rounded-xl shadow-btn-primary hover:bg-nova-blue-dim transition-all duration-200 text-base min-h-[52px] inline-flex items-center justify-center gap-2"
                >
                  Start Your Project
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#work"
                  className="border border-nova-border text-nova-silver px-6 py-3.5 rounded-xl hover:border-nova-silver hover:text-nova-white transition-all duration-200 text-base min-h-[52px] inline-flex items-center justify-center gap-2"
                >
                  <Play size={14} fill="currentColor" />
                  See Our Work
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* Right column — floating cards grid */}
          <div className="relative hidden lg:flex items-center justify-center h-[420px]">
            {/* Abstract background shape */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-72 h-72 rounded-full border border-nova-blue/10 absolute" />
              <div className="w-56 h-56 rounded-full border border-nova-blue/5 absolute" />
              <div className="w-40 h-40 rounded-full bg-nova-blue/5 blur-2xl absolute" />
            </div>

            {/* Central mockup */}
            <div className="relative w-64 h-40 bg-nova-card border border-nova-border rounded-2xl shadow-card-lg overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-8 bg-nova-charcoal flex items-center px-3 gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500/60" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                <div className="w-2 h-2 rounded-full bg-green-500/60" />
              </div>
              <div className="absolute top-10 left-3 right-3 space-y-2">
                <div className="h-2 bg-nova-blue/30 rounded-full w-3/4" />
                <div className="h-2 bg-nova-border rounded-full w-full" />
                <div className="h-2 bg-nova-border rounded-full w-5/6" />
                <div className="h-8 bg-nova-blue/20 rounded-lg mt-3 flex items-center justify-center">
                  <div className="w-16 h-1.5 bg-nova-blue/60 rounded-full" />
                </div>
              </div>
            </div>

            {/* Floating metric cards */}
            <FloatingCard
              {...floatingCards[0]}
              className="absolute top-8 -left-4 w-36"
            />
            <FloatingCard
              {...floatingCards[1]}
              className="absolute bottom-12 -left-8 w-40"
            />
            <FloatingCard
              {...floatingCards[2]}
              className="absolute top-16 -right-4 w-36"
            />
          </div>

          {/* Mobile floating cards (horizontal row) */}
          <div className="flex gap-3 lg:hidden overflow-x-auto no-scrollbar pb-2">
            {floatingCards.map((card) => (
              <div
                key={card.label}
                className="flex-shrink-0 bg-nova-card border border-nova-border rounded-2xl p-4 shadow-card-lg"
              >
                <div className="text-xl font-bold text-nova-white">{card.metric}</div>
                <div className="text-xs text-nova-silver mt-0.5 whitespace-nowrap">{card.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
