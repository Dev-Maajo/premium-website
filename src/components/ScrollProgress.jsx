import { useScroll, useTransform, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[9998] bg-nova-border/30">
      <motion.div
        style={{ width }}
        className="h-full bg-nova-blue origin-left"
      />
    </div>
  );
}
