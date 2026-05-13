import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We map your market, audience, competitors, and growth gaps in a structured 48-hour sprint.",
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "We build your full growth blueprint — positioning, funnel architecture, content plan, and KPIs.",
  },
  {
    number: "03",
    title: "Execution",
    description:
      "Our team ships fast. Design, development, automation — all running in parallel.",
  },
  {
    number: "04",
    title: "Scale",
    description:
      "We optimize continuously. A/B tests, performance reviews, and system expansions every sprint.",
  },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="process"
      ref={ref}
      className="py-20 px-5 md:py-32 md:px-8 bg-nova-charcoal/30"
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
              How We Work
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="font-display text-display-lg font-bold text-nova-white"
            >
              From brief to breakthrough.
            </motion.h2>
          </div>

          {/* Steps */}
          <motion.div
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                className="relative bg-nova-card border border-nova-border rounded-2xl p-6 md:p-8 flex flex-col gap-6"
              >
                {/* Connector line (desktop only, not last) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-3 w-6 h-px bg-nova-border z-10" />
                )}

                <div className="flex items-start justify-between">
                  <span className="text-4xl font-bold text-nova-blue/20 leading-none font-display">
                    {step.number}
                  </span>
                  <div className="w-6 h-6 rounded-full border-2 border-nova-blue/40 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-nova-blue" />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-nova-white mb-2">{step.title}</h3>
                  <p className="text-sm text-nova-silver leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
