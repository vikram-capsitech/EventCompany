import { motion } from "framer-motion";
import { Crown, ChefHat, Star, Award } from "lucide-react";

const features = [
  {
    icon: Crown,
    title: "Rajpurohit Heritage",
    description: "Authentic family traditions",
  },
  {
    icon: ChefHat,
    title: "Specialist Chefs",
    description: "Expert in every cuisine",
  },
  {
    icon: Star,
    title: "Full Planning",
    description: "End-to-end execution",
  },
  {
    icon: Award,
    title: "Flawless Execution",
    description: "Perfect every detail",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1606491956689-2ea866880c84?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
              alt="Traditional Rajasthani cuisine preparation"
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="about-image"
            />
            <motion.div
              className="absolute -bottom-6 -left-6 bg-primary p-6 rounded-xl shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              data-testid="years-badge"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-foreground">29</div>
                <div className="text-primary-foreground font-medium">Years Legacy</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
              The <span className="custom-saffron">Rajpurohit</span> Heritage
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Founded in 1995, Rajpurohit Events embodies the rich culinary traditions
              and warm hospitality of Rajasthan. Our family has been bringing authentic
              Rajasthani flavors to celebrations across Gujarat and Rajasthan for nearly
              three decades.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              With specialist chefs for every cuisine and a commitment to flawless
              execution, we transform your special moments into unforgettable memories
              that taste like home.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-start space-x-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  data-testid={`feature-${index}`}
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{feature.title}</h4>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
