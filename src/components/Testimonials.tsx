import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: " ",
    role: " ",
    avatar: "",
    content: " .",
    rating: 0,
    company: " "
  },
  {
    name: " ",
    role: " ",
    avatar: "",
    content: " .",
    rating: 0,
    company: " "
  },
  {
    name: " ",
    role: " ",
    avatar: "",
    content: " .",
    rating: 0,
    company: " "
  }
];

export const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, rotateY: -15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateY: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="py-20 px-6 relative overflow-hidden">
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
            className="text-4xl lg:text-5xl font-bold mb-6 neon-text"
          >
            What Clients Say
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-xl text-muted-foreground max-w-4xl mx-auto"
          >
            Don't just take my word for it — here's what industry leaders say about working with me.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                transition: { duration: 0.2 }
              }}
              className="glass-card p-8 hover-glow group relative perspective-1000"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute top-4 right-4 text-primary/30 group-hover:text-primary/50 transition-colors">
                <Quote size={32} />
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full border-2 border-primary/30 group-hover:border-primary/50 transition-colors"
                  />
                  <div className="absolute -inset-1 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-20 blur-sm transition-opacity" />
                </div>
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-secondary">{testimonial.company}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-accent fill-accent"
                  />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed italic">
                "{testimonial.content}"
              </p>

              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-border opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};