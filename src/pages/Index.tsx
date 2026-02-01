import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Navigation } from "@/components/Navigation";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { EnhancedParticles } from "@/components/EnhancedParticles";
import { ScrollProgress } from "@/components/ScrollProgress";

const Index = () => {
  return (
    <div className="relative min-h-screen text-foreground">
      <BackgroundEffects />
      <EnhancedParticles />
      <ScrollProgress />
      <Navigation />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Services />
        <Projects />
        <Testimonials />
        <Contact />
      </main>
      
      <footer className="py-8 text-center text-muted-foreground">
        <p>© {new Date().getFullYear()} 47 • Crafted with ♥ — fast, accessible, and secure.</p>
      </footer>
    </div>
  );
};

export default Index;