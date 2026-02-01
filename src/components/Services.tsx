import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Palette, 
  Code, 
  Zap, 
  Shield, 
  Smartphone, 
  Search,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const services = [
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Crafting beautiful, intuitive interfaces with glassmorphism and neon aesthetics",
    features: [
      "Modern design systems",
      "Glassmorphism & Neumorphism",
      "Interactive prototypes", 
      "Mobile-first approach"
    ],
    price: "From $2,500",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Code,
    title: "Frontend Development", 
    description: "Building responsive, performant web applications with cutting-edge technologies",
    features: [
      "React & TypeScript",
      "Animation & Interactions",
      "Performance optimization",
      "Cross-browser compatibility"
    ],
    price: "From $3,000",
    color: "from-cyan-500 to-blue-500"
  },
  {
    icon: Shield,
    title: "Security Implementation",
    description: "Implementing robust security measures to protect your digital assets",
    features: [
      "Security audits",
      "Authentication systems",
      "Data encryption",
      "Vulnerability assessments"
    ],
    price: "From $2,000",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Supercharging your website's speed and Core Web Vitals scores",
    features: [
      "Core Web Vitals optimization",
      "Image & asset optimization",
      "Code splitting & lazy loading",
      "CDN implementation"
    ],
    price: "From $1,500",
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description: "Ensuring pixel-perfect experiences across all devices and screen sizes",
    features: [
      "Mobile-first design",
      "Tablet optimization",
      "Desktop enhancement",
      "Touch-friendly interfaces"
    ],
    price: "From $1,800",
    color: "from-indigo-500 to-purple-500"
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Boosting your search rankings with technical SEO and performance",
    features: [
      "Technical SEO audit",
      "Schema markup",
      "Page speed optimization",
      "Accessibility improvements"
    ],
    price: "From $1,200",
    color: "from-rose-500 to-pink-500"
  }
];

export const Services = () => {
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
    <section className="py-20 px-6 relative">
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
            My <span className="neon-text">Services</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-xl text-muted-foreground max-w-4xl mx-auto"
          >
            Comprehensive digital solutions to bring your vision to life with cutting-edge 
            technology and stunning design.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;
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
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${service.color} bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300`}>
                      <IconComponent className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold group-hover:text-secondary transition-colors">
                        {service.title}
                      </h3>
                      <div className="text-sm text-primary font-semibold">
                        {service.price}
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm">
                        <CheckCircle size={16} className="text-accent flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-cyber w-full flex items-center justify-center gap-2 group"
                  >
                    Get Started
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-6">
            Need a custom solution? Let's discuss your unique requirements.
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary inline-flex items-center gap-2"
          >
            Contact for Custom Quote
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};