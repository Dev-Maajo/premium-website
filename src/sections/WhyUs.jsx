import { memo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Bot, MousePointerClick, Network, Award, Eye } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

const points = [
  {
    Icon: Zap,
    title: "Lightning Execution",
    description:
      "Most agencies take months. We work in sprints — fast, parallel, and accountable.",
  },
  {
    Icon: Bot,
    title: "AI-Native Workflows",
    description:
      "We use AI at every layer — research, design, copy, automation. This means higher output, lower cost.",
  },
  {
    Icon: MousePointerClick,
    title: "Conversion-First Design",
    description:
      "Every pixel is pressure-tested for performance. Beautiful and effective — not one or the other.",
  },
  {
    Icon: Network,
    title: "System Thinking",
    description:
      "We don't deliver assets. We deliver scalable systems that grow without you.",
  },
  {
    Icon: Award,
    title: "Elite Execution Standards",
    description:
      "Our internal bar is Awwwards-level design and SaaS-grade engineering on every project.",
  },
  {
    Icon: Eye,
    title: "Radical Transparency",
    description:
      "Weekly async updates, live dashboards, no black boxes. You always know what's happening.",
  },
];

const WhyCard = memo(function WhyCard({ Icon, title, description }) {
  return (
    <motion.div
      variants={fadeUp}
      className="flex gap-4 p-6 md:p-8 bg-nova-card border border-nova-border rounded-2xl group"
    >
      <div className="w-10 h-10 rounded-xl bg-nova-blue/10 border border-nova-blue/20 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon size={18} className="text-nova-blue" />
      </div>
      <div>
        <h3 className="text-base font-semibold text-nova-white mb-2">{title}</h3>
        <p className="text-sm text-nova-silver leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
});

export default function WhyUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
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
              Why NovaScale
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="font-display text-display-lg font-bold text-nova-white"
            >
              We don't do average.
            </motion.h2>
          </div>

          {/* Grid */}
          <motion.div
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          >
            {points.map((point) => (
              <WhyCard key={point.title} {...point} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
