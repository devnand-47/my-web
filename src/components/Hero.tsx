import { ChevronDown, Github, Mail, ExternalLink } from "lucide-react";
import avatar47 from "@/assets/avatar-47.jpg";
import heroBackground from "@/assets/hero-bg.jpg";
import { TypingAnimation } from "./TypingAnimation";
import { motion } from "framer-motion";

export const Hero = () => {
  const typingTexts = ["futuristic", "stunning", "blazing-fast", "secure"];

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      
      {/* Animated blob */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-gradient-neon blur-3xl animate-morph opacity-60" />
      
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-secondary font-bold text-sm tracking-[0.2em] uppercase"
          >
            Hello, I'm 47
          </motion.div>
          
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            I build{" "}
            <span className="inline-block">
              <TypingAnimation texts={typingTexts} className="neon-text" />
            </span>
            <br />
            web experiences.
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-muted-foreground max-w-2xl leading-relaxed"
          >
            Developer focused on speed, aesthetics, and security. I craft responsive, 
            accessible, and high‑performance websites with modern design and 
            buttery‑smooth interactions.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center gap-2 hover-glow"
            >
              <span>See Projects</span>
              <ExternalLink size={18} />
            </motion.a>
            
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-cyber flex items-center gap-2"
            >
              <span>Let's Talk</span>
              <Mail size={18} />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Identity Card */}
        <motion.div 
          initial={{ opacity: 0, x: 50, rotateY: -30 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative animate-float"
        >
          <motion.div 
            whileHover={{ 
              scale: 1.05, 
              rotateY: 10,
              transition: { duration: 0.3 }
            }}
            className="glass-card p-6 max-w-md mx-auto lg:mx-0 relative overflow-hidden"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Glowing background effect */}
            <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full border border-border text-muted-foreground">
                  FULL‑STACK
                </span>
                <div className="w-12 h-8 rounded-lg bg-gradient-primary animate-glow-pulse" />
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                  <img
                    src={avatar47}
                    alt="47 Avatar"
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-primary/30"
                  />
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-primary opacity-0 group-hover:opacity-20 blur-sm transition-opacity" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">47</h3>
                  <p className="text-muted-foreground text-sm">Designer • Developer • Cybersecurity</p>
                </div>
              </div>
              
              <hr className="border-border mb-4" />
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="font-semibold text-foreground">Location</div>
                  <div className="text-muted-foreground">India (IST)</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Focus</div>
                  <div className="text-muted-foreground">Performance, UI, Security</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <ChevronDown className="text-muted-foreground" size={24} />
      </motion.div>
    </section>
  );
};