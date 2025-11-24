import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Hero = () => {
  const smoothies = [
    { color: "from-primary to-green-400", delay: 0 },
    { color: "from-secondary to-orange-400", delay: 0.2 },
    { color: "from-accent to-purple-400", delay: 0.4 },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 -z-10" />
      
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Energize Your Day with{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                FreshBlend
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Discover premium smoothies crafted with fresh fruits, superfoods, and pure energy. 
              Every sip is a celebration of health and taste.
            </p>
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 shadow-lg hover:shadow-xl"
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Menu
            </Button>
          </motion.div>

          {/* Right Content - Animated Smoothies */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] flex items-center justify-center"
          >
            {/* Rotating container */}
            <div className="relative w-full h-full animate-rotate-smooth">
              {smoothies.map((smoothie, index) => {
                const angle = (index * 120 * Math.PI) / 180;
                const radius = 150;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: smoothie.delay, duration: 0.5 }}
                    className="absolute top-1/2 left-1/2"
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    }}
                  >
                    <div className="animate-float">
                      <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${smoothie.color} shadow-2xl flex items-center justify-center`}>
                        <div className="w-24 h-24 rounded-full bg-background/20 backdrop-blur-sm flex items-center justify-center">
                          <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${smoothie.color}`} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              
              {/* Center element */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-40 h-40 rounded-full bg-gradient-to-br from-primary via-secondary to-accent shadow-2xl animate-pulse" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
