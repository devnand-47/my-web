import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Server, Zap, Palette, Shield, Settings } from "lucide-react";

const skills = [
  {
    icon: Code,
    title: "Front‑End",
    description: "Semantic HTML, modern CSS (Grid/Flexbox), animations, responsive layouts.",
    level: 95,
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Server,
    title: "Back‑End", 
    description: "APIs with Flask/FastAPI, secure auth, caching, logging, testing.",
    level: 88,
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Core Web Vitals, lazy loading, code splitting, image optimization.",
    level: 92,
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: Palette,
    title: "Design",
    description: "Wireframes to polished UI; glassmorphism, neumorphism, and neon aesthetics.",
    level: 90,
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Shield,
    title: "Security",
    description: "Threat‑modeling mindset, input validation, and least‑privilege by default.",
    level: 85,
    color: "from-red-500 to-rose-500"
  },
  {
    icon: Settings,
    title: "Tooling",
    description: "Git, CI/CD basics, Docker, observability, documentation.",
    level: 87,
    color: "from-indigo-500 to-violet-500"
  }
];

export const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-12"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl lg:text-5xl font-bold mb-6"
          >
            Skills & <span className="neon-text">Expertise</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-xl text-muted-foreground max-w-4xl mx-auto"
          >
            A balanced set of design and engineering skills — ready to plug into your product and scale.
          </motion.p>
        </motion.div>
        
        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                  transition: { duration: 0.2 }
                }}
                className="glass-card p-6 hover-glow group relative overflow-hidden"
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${skill.color} bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300`}>
                      <IconComponent className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold group-hover:text-secondary transition-colors">
                        {skill.title}
                      </h3>
                      <div className="text-sm text-primary font-semibold">
                        {skill.level}% Proficiency
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="w-full bg-muted/20 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1.5, delay: index * 0.1 }}
                        className={`h-2 rounded-full bg-gradient-to-r ${skill.color}`}
                      />
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};