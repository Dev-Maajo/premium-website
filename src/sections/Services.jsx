import { memo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Globe, Zap, Target, Layers, TrendingUp, Sparkles } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const services = [
  {
    Icon: Globe,
    title: "Premium Website Design",
    description:
      "Conversion-obsessed websites built to rank, impress, and sell. Not templates. Custom systems.",
  },
  {
    Icon: Zap,
    title: "AI Automation Systems",
    description:
      "CRM flows, lead nurturing, content pipelines — built with AI so you scale without hiring.",
  },
  {
    Icon: Target,
    title: "Lead Generation Systems",
    description:
      "Paid traffic + funnel architecture that generates qualified leads, not just clicks.",
  },
  {
    Icon: Layers,
    title: "Content & Creative Strategy",
    description:
      "Brand storytelling and content systems that build authority and drive demand month after month.",
  },
  {
    Icon: TrendingUp,
    title: "Conversion Optimization",
    description:
      "We audit, restructure, and rebuild your funnel to turn existing traffic into revenue.",
  },
  {
    Icon: Sparkles,
    title: "Branding & Identity",
    description:
      "Visual identity that communicates premium before a single word is read.",
  },
];

const ServiceCard = memo(function ServiceCard({ Icon, title, description }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4, boxShadow: "0 0 40px rgba(59,130,246,0.15)" }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="bg-nova-card border border-nova-border rounded-2xl p-6 md:p-8 flex flex-col gap-4 group cursor-default"
    >
      <div className="w-10 h-10 rounded-xl bg-nova-blue/10 border border-nova-blue/20 flex items-center justify-center flex-shrink-0">
        <Icon size={18} className="text-nova-blue" />
      </div>
      <div>
        <h3 className="text-base font-semibold text-nova-white mb-2">{title}</h3>
        <p className="text-sm text-nova-silver leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
});

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="services"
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
              What We Do
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="font-display text-display-lg font-bold text-nova-white"
            >
              Every service engineered for scale.
            </motion.h2>
          </div>

          {/* Grid */}
          <motion.div
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          >
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
