import { motion } from "framer-motion";
import { Calendar, Utensils } from "lucide-react";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section id="services" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our <span className="custom-saffron">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From intimate gatherings to grand celebrations, we provide comprehensive
            event management and authentic catering services that bring the taste of
            Rajasthan to your special occasions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-t-4"
              style={{ borderTopColor: service.color }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              data-testid={`service-card-${index}`}
            >
              <div className="flex items-center mb-6">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mr-4"
                  style={{ backgroundColor: service.color }}
                >
                  {service.icon === "calendar" ? (
                    <Calendar className="w-8 h-8 text-white" />
                  ) : (
                    <Utensils className="w-8 h-8 text-white" />
                  )}
                </div>
                <h3 className="font-display text-2xl font-bold text-card-foreground">
                  {service.title}
                </h3>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {service.categories.map((category, catIndex) => (
                  <div key={catIndex} className="space-y-3">
                    <h4 className="font-semibold text-card-foreground">
                      {category.name}
                    </h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {category.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-center space-x-2">
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: service.color }}
                          ></div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {service.features && (
                <div className="mt-8 p-4 bg-accent rounded-lg">
                  <h4 className="font-semibold text-accent-foreground mb-2">
                    {service.features.title}
                  </h4>
                  <p className="text-sm text-accent-foreground">
                    {service.features.description}
                  </p>
                </div>
              )}

              {service.badges && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.badges.map((badge, badgeIndex) => (
                    <span
                      key={badgeIndex}
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${badge.className}`}
                    >
                      {badge.icon && <span className="mr-2">{badge.icon}</span>}
                      {badge.text}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
