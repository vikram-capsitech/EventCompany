import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Utensils } from "lucide-react";

const dishes = [
  {
    id: 1,
    name: "Dal Baati Churma",
    description: "Traditional Rajasthani staple with rich dal and sweet churma",
    image:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    badges: [
      { text: "Vegetarian", className: "bg-green-100 text-green-800" },
      { text: "Signature", className: "bg-orange-100 text-orange-800" },
    ],
  },
  {
    id: 2,
    name: "Laal Maas",
    description: "Fiery red mutton curry with authentic Rajasthani spices",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    badges: [
      { text: "Non-Veg", className: "bg-red-100 text-red-800" },
      { text: "🌶️ Spicy", className: "bg-red-200 text-red-900" },
    ],
  },
  {
    id: 3,
    name: "Gatte ki Sabzi",
    description: "Gram flour dumplings in aromatic curry",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    badges: [
      { text: "Vegetarian", className: "bg-green-100 text-green-800" },
      { text: "Jain-Friendly", className: "bg-purple-100 text-purple-800" },
    ],
  },
  {
    id: 4,
    name: "Ker Sangri",
    description: "Desert beans and berries - authentic Rajasthani delicacy",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    badges: [
      { text: "Vegetarian", className: "bg-green-100 text-green-800" },
      { text: "Traditional", className: "bg-yellow-100 text-yellow-800" },
    ],
  },
];

export default function Cuisine() {
  const [showFullMenu, setShowFullMenu] = useState(false);

  return (
    <section id="cuisine" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Signature <span className="custom-saffron">Cuisine</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Experience the authentic taste of Rajasthan with our traditional recipes
            passed down through generations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              className="text-center group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              data-testid={`dish-${dish.id}`}
            >
              <div className="relative overflow-hidden rounded-xl mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300" />
              </div>
              
              <h3 className="font-display text-xl font-bold text-foreground mb-2">
                {dish.name}
              </h3>
              
              <p className="font-body text-muted-foreground text-sm mb-3 leading-relaxed">
                {dish.description}
              </p>
              
              <div className="flex justify-center gap-2 flex-wrap">
                {dish.badges.map((badge, badgeIndex) => (
                  <span
                    key={badgeIndex}
                    className={`px-2 py-1 rounded text-xs font-medium ${badge.className}`}
                  >
                    {badge.text}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="font-body text-lg text-muted-foreground mb-6">
            All dishes prepared by our specialist chefs with authentic ingredients and
            traditional cooking methods.
          </p>
          <Button
            onClick={() => setShowFullMenu(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold"
            data-testid="view-menu-button"
          >
            <Utensils className="w-5 h-5 mr-2" />
            View Full Menu
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
