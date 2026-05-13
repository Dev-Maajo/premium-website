import { memo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const testimonials = [
  {
    name: "James Okafor",
    role: "CEO, Archon Capital",
    initials: "JO",
    gradient: "linear-gradient(135deg, #1D4ED8 0%, #1e3a6e 100%)",
    stars: 5,
    quote:
      "NovaScale rebuilt our brand identity and website in under 5 weeks. We closed our first institutional client within 30 days of launch. The ROI is absurd.",
  },
  {
    name: "Priya Menon",
    role: "Founder, Stellr Agency",
    initials: "PM",
    gradient: "linear-gradient(135deg, #7C3AED 0%, #4C1D95 100%)",
    stars: 5,
    quote:
      "The AI automation system they built books us 40 calls a month on autopilot. I haven't touched outbound in 3 months. Completely changed our business model.",
  },
  {
    name: "Marcus Webb",
    role: "CMO, Kova Wellness",
    initials: "MW",
    gradient: "linear-gradient(135deg, #059669 0%, #064E3B 100%)",
    stars: 5,
    quote:
      "We went from inconsistent revenue to a $140k MRR run rate in one quarter. Best investment we made this year, no question.",
  },
  {
    name: "Sara Lin",
    role: "Co-Founder, Phasio",
    initials: "SL",
    gradient: "linear-gradient(135deg, #DB2777 0%, #831843 100%)",
    stars: 5,
    quote:
      "Every agency promises premium. NovaScale delivers it. The design quality, speed, and communication is unlike anything I've worked with.",
  },
];

const TestimonialCard = memo(function TestimonialCard({
  name,
  role,
  initials,
  gradient,
  stars,
  quote,
}) {
  return (
    <div className="flex-shrink-0 w-[85vw] sm:w-[420px] md:w-auto bg-nova-card border border-nova-border rounded-2xl p-6 md:p-8 flex flex-col gap-5">
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: stars }).map((_, i) => (
          <Star key={i} size={14} fill="#3B82F6" className="text-nova-blue" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-base text-nova-silver leading-relaxed flex-1">"{quote}"</p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t border-nova-border">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
          style={{ background: gradient }}
        >
          {initials}
        </div>
        <div>
          <div className="text-sm font-semibold text-nova-white">{name}</div>
          <div className="text-xs text-nova-muted">{role}</div>
        </div>
      </div>
    </div>
  );
});

export default function Testimonials() {
  const ref = useRef(null);
  const constraintsRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 px-5 md:py-32 md:px-8 bg-nova-charcoal/30 overflow-hidden"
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
              Client Results
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="font-display text-display-lg font-bold text-nova-white"
            >
              Don't take our word for it.
            </motion.h2>
          </div>
        </motion.div>
      </div>

      {/* Mobile: drag carousel */}
      <div className="md:hidden mt-10">
        <div ref={constraintsRef} className="overflow-hidden">
          <motion.div
            drag="x"
            dragConstraints={constraintsRef}
            className="flex gap-4 pl-5 pr-5 cursor-grab active:cursor-grabbing"
            style={{ width: "max-content" }}
          >
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Desktop: 2-col grid */}
      <div className="hidden md:block max-w-6xl mx-auto mt-10 px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 gap-6"
        >
          {testimonials.map((t) => (
            <motion.div key={t.name} variants={fadeUp}>
              <TestimonialCard {...t} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
