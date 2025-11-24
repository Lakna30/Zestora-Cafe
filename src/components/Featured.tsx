import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Featured = () => {
  const smoothies = [
    {
      name: "Tropical Paradise",
      description: "Mango, pineapple, coconut water, and a hint of lime",
      color: "from-secondary to-orange-500",
      price: "$7.99",
    },
    {
      name: "Green Power",
      description: "Spinach, kale, banana, apple, and spirulina",
      color: "from-primary to-green-600",
      price: "$8.99",
    },
    {
      name: "Berry Blast",
      description: "Mixed berries, Greek yogurt, and chia seeds",
      color: "from-accent to-purple-600",
      price: "$7.49",
    },
    {
      name: "Immunity Boost",
      description: "Orange, carrot, ginger, and turmeric",
      color: "from-orange-400 to-red-500",
      price: "$8.49",
    },
    {
      name: "Chocolate Dream",
      description: "Cacao, banana, almond butter, and dates",
      color: "from-amber-700 to-amber-900",
      price: "$8.99",
    },
    {
      name: "Pink Sunrise",
      description: "Dragon fruit, strawberry, and coconut milk",
      color: "from-pink-400 to-rose-600",
      price: "$9.49",
    },
  ];

  return (
    <section id="menu" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Signature Blends
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Handcrafted smoothies bursting with flavor and nutrition
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {smoothies.map((smoothie, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden h-full hover:shadow-2xl transition-all duration-300 group border-2 hover:border-primary">
                <div className={`h-48 bg-gradient-to-br ${smoothie.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-background/10 backdrop-blur-sm group-hover:backdrop-blur-0 transition-all duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-background/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${smoothie.color} shadow-xl`} />
                    </div>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-bold">{smoothie.name}</h3>
                    <span className="text-2xl font-bold text-primary">{smoothie.price}</span>
                  </div>
                  <p className="text-muted-foreground">{smoothie.description}</p>
                  <Button className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70">
                    Order Now
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Featured;
