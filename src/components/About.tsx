import { Leaf, Heart, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      icon: <Leaf className="w-12 h-12" />,
      title: "100% Organic",
      description: "Fresh organic fruits and vegetables sourced from local farms for the purest taste and nutrition.",
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Heart Healthy",
      description: "Packed with vitamins, antioxidants, and nutrients to support your wellness journey.",
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: "Superfood Boost",
      description: "Enhanced with chia seeds, spirulina, and other superfoods for maximum energy.",
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Energy Packed",
      description: "Natural energy boosters that keep you going throughout your day without crashes.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              FreshBlend?
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're committed to delivering the freshest, most nutritious smoothies that fuel your body and delight your taste buds.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full border-2 hover:border-primary transition-all duration-300 hover:shadow-lg group">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 text-primary group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
