import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const logos = ["Archon", "Veloce", "Meridian", "Kova", "Stellr", "Phasio", "Lumino", "Cortek"];

const stats = [
  { value: "4.2", prefix: "$", suffix: "M+", label: "Revenue driven for clients", isFloat: true },
  { value: "120", prefix: "", suffix: "+", label: "Projects delivered", isFloat: false },
  { value: "97", prefix: "", suffix: "%", label: "Client retention rate", isFloat: false },
  { value: "3.8", prefix: "", suffix: "x", label: "Average ROI", isFloat: true },
];

function useCountUp(end, duration = 1500, inView = false, isFloat = false) {
  const [count, setCount] = useState(isFloat ? "0.0" : "0");
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;

    const numericEnd = parseFloat(end);
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * numericEnd;

      if (isFloat) {
        setCount(current.toFixed(1));
      } else {
        setCount(Math.floor(current).toString());
      }

      if (progress < 1) requestAnimationFrame(step);
      else setCount(isFloat ? numericEnd.toFixed(1) : numericEnd.toString());
    };

    requestAnimationFrame(step);
  }, [inView, end, duration, isFloat]);

  return count;
}

function StatItem({ stat, inView }) {
  const count = useCountUp(stat.value, 1500, inView, stat.isFloat);

  return (
    <motion.div variants={fadeUp} className="text-center px-4">
      <div className="text-display-md font-bold text-nova-white">
        {stat.prefix}{count}{stat.suffix}
      </div>
      <div className="text-sm text-nova-silver mt-1">{stat.label}</div>
    </motion.div>
  );
}

export default function SocialProof() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const doubled = [...logos, ...logos];

  return (
    <section ref={ref} className="py-20 px-5 md:py-32 md:px-8 border-t border-nova-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12"
        >
          {/* Label */}
          <motion.div variants={fadeUp} className="text-center">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-nova-muted">
              Trusted by ambitious brands
            </span>
          </motion.div>

          {/* Scrolling logos */}
          <motion.div variants={fadeUp} className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-nova-black to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-nova-black to-transparent z-10 pointer-events-none" />

            <div className="flex animate-scroll-x w-max">
              {doubled.map((logo, i) => (
                <div
                  key={logo + i}
                  className="flex-shrink-0 mx-8 md:mx-12 text-xl md:text-2xl font-semibold text-nova-muted hover:text-nova-silver transition-colors duration-200 tracking-tight"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {logo}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 pt-8 border-t border-nova-border"
          >
            {stats.map((stat) => (
              <StatItem key={stat.label} stat={stat} inView={isInView} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
