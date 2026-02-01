import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin, Award, TrendingUp } from 'lucide-react';

const experiences = [
  {
    title: "Senior Full-Stack Developer",
    company: "CyberNova Industries",
    location: "Remote",
    period: "2023 - Present",
    type: "Full-time",
    achievements: [
      "Led development of high-performance web applications serving 100K+ users",
      "Implemented advanced security protocols reducing vulnerabilities by 95%",
      "Optimized Core Web Vitals resulting in 40% improved user engagement",
      "Mentored junior developers and established coding standards"
    ],
    skills: ["React", "Node.js", "TypeScript", "Security", "Performance"]
  },
  {
    title: "UI/UX Developer & Security Consultant",
    company: "TechFlow Solutions",
    location: "India",
    period: "2022 - 2023",
    type: "Contract",
    achievements: [
      "Designed and implemented glassmorphism UI components library",
      "Conducted security audits for enterprise applications",
      "Reduced page load times by 60% through optimization techniques",
      "Delivered 15+ projects with 100% client satisfaction"
    ],
    skills: ["Design Systems", "Figma", "CSS Animations", "Cybersecurity"]
  },
  {
    title: "Frontend Developer",
    company: "InnovateLabs",
    location: "Bangalore, India", 
    period: "2021 - 2022",
    type: "Full-time",
    achievements: [
      "Built responsive web applications with modern CSS and JavaScript",
      "Collaborated with design team to create pixel-perfect implementations",
      "Improved accessibility scores by 85% across all projects",
      "Established automated testing procedures"
    ],
    skills: ["HTML5", "CSS3", "JavaScript", "Accessibility", "Testing"]
  }
];

export const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.6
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
            Experience <span className="neon-text">Timeline</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-xl text-muted-foreground max-w-4xl mx-auto"
          >
            My journey through the tech industry, building exceptional digital experiences 
            and pushing the boundaries of what's possible.
          </motion.p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent opacity-30 md:transform md:-translate-x-0.5" />

          <motion.div variants={containerVariants} className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-gradient-primary rounded-full border-4 border-background transform md:-translate-x-1/2 animate-glow-pulse" />

                {/* Content Card */}
                <div className={`glass-card p-6 ml-12 md:ml-0 md:w-5/12 hover-glow group ${
                  index % 2 === 0 ? 'md:mr-auto md:ml-8' : 'md:ml-auto md:mr-8'
                }`}>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-3 py-1 text-xs rounded-full bg-primary/20 text-primary border border-primary/30">
                      {exp.type}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar size={12} />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin size={12} />
                      {exp.location}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-1 group-hover:text-secondary transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-primary font-semibold mb-4">{exp.company}</p>

                  <div className="space-y-2 mb-4">
                    {exp.achievements.map((achievement, achIndex) => (
                      <div key={achIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <div className="w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0" />
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 text-xs rounded border border-border bg-gradient-hover text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          {[
            { icon: Award, label: "Years Experience", value: "3+" },
            { icon: TrendingUp, label: "Projects Completed", value: "50+" },
            { icon: Award, label: "Happy Clients", value: "25+" },
            { icon: TrendingUp, label: "Performance Boost", value: "40%" }
          ].map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card p-6 text-center hover-glow group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-primary/20 mb-4 group-hover:bg-gradient-primary/30 transition-colors">
                  <IconComponent className="text-primary" size={24} />
                </div>
                <div className="text-2xl font-bold neon-text mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};