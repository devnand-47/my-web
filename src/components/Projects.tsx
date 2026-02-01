import { ExternalLink, Github } from "lucide-react";
import projectDashboard from "@/assets/project-dashboard.jpg";
import projectSecurity from "@/assets/project-security.jpg";

const projects = [
  {
    title: "Neon Analytics Dashboard",
    description: "A blazing‑fast dashboard with glassmorphism and GPU‑accelerated animations. Optimized for Core Web Vitals.",
    image: projectDashboard,
    tags: ["UI", "Performance"],
    links: {
      demo: "#",
      github: "#"
    }
  },
  {
    title: "Secure API Boilerplate", 
    description: "A production‑ready Flask/FastAPI template with auth, rate‑limits, and structured logs.",
    image: projectSecurity,
    tags: ["Security", "API"],
    links: {
      demo: "#",
      github: "#"
    }
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Projects</h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            Some highlight projects. Replace with your real work — links can point to GitHub, 
            live demos, or case studies.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <article
              key={index}
              className="glass-card overflow-hidden hover-glow group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
              
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary border border-primary/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-secondary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex gap-3">
                  <a
                    href={project.links.demo}
                    className="btn-cyber flex items-center gap-2 text-sm"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a
                    href={project.links.github}
                    className="btn-cyber flex items-center gap-2 text-sm"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};