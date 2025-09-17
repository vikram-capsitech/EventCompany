import { motion } from "framer-motion";
import {
  Phone,
  Handshake,
  Utensils,
  Calendar,
  Star,
  MessageCircle,
} from "lucide-react";

const steps = [
  {
    number: 1,
    title: "Inquiry",
    description:
      "Share your vision and requirements with us through our consultation process.",
    icon: Phone,
    color: "bg-primary",
  },
  {
    number: 2,
    title: "Consultation",
    description:
      "Detailed discussion about your event needs, preferences, and budget considerations.",
    icon: Handshake,
    color: "bg-custom-emerald",
  },
  {
    number: 3,
    title: "Tasting & Proposal",
    description:
      "Sample our authentic cuisines and receive a comprehensive event proposal.",
    icon: Utensils,
    color: "bg-custom-maroon",
  },
  {
    number: 4,
    title: "Planning",
    description:
      "Detailed planning phase covering all aspects from décor to logistics coordination.",
    icon: Calendar,
    color: "bg-primary",
  },
  {
    number: 5,
    title: "Event Day",
    description:
      "Flawless execution with our experienced team managing every detail seamlessly.",
    icon: Star,
    color: "bg-custom-emerald",
  },
  {
    number: 6,
    title: "Feedback",
    description:
      "Post-event follow-up to ensure your complete satisfaction and gather insights.",
    icon: MessageCircle,
    color: "bg-custom-maroon",
  },
];

export default function Process() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
            How We <span className="custom-saffron">Work</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our streamlined process ensures every detail is perfect, from initial
            consultation to post-event feedback.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="text-center group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              data-testid={`process-step-${step.number}`}
            >
              <div className="relative mb-6">
                <div
                  className={`w-20 h-20 ${step.color} rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 relative`}
                >
                  <span className="text-2xl font-bold text-white">
                    {step.number}
                  </span>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
                    <step.icon className="w-3 h-3 text-secondary-foreground" />
                  </div>
                </div>
                {index < 5 && (
                  <div className="absolute top-10 left-1/2 w-24 h-0.5 bg-border hidden lg:block transform translate-x-full" />
                )}
              </div>
              
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {step.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
