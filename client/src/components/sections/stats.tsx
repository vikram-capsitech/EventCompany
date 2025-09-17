import { motion } from "framer-motion";
import { useCounter } from "@/hooks/use-counter";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { number: 2500, label: "Successful Events", suffix: "+" },
  { number: 1500, label: "Happy Clients", suffix: "+" },
  { number: 29, label: "Years of Excellence", suffix: "+" },
];

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="stats" className="py-20 bg-primary" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              data-testid={`stat-${index}`}
            >
              <div className="text-6xl font-bold text-primary-foreground mb-4">
                <Counter target={stat.number} isInView={isInView} />
                {stat.suffix}
              </div>
              <div className="text-xl font-body text-primary-foreground/80">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ target, isInView }: { target: number; isInView: boolean }) {
  const count = useCounter(target, isInView);
  return <span>{count}</span>;
}
