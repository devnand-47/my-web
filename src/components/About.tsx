export const About = () => {
  const specs = [
    "HTML • CSS • Python",
    "Flask • FastAPI", 
    "UI/UX • Animations",
    " ",
    "  ",
    "Cybersecurity"
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">About</h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            I'm a builder who loves clean code and bold visuals. I prototype fast, optimize Core Web Vitals, 
            and ship pixel‑perfect UI. Below is a quick snapshot of me.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="glass-card p-8 hover-glow">
            <h3 className="text-2xl font-bold mb-4">Who am I?</h3>
            <p className="text-muted-foreground leading-relaxed">
              I'm <span className="text-foreground font-semibold">47</span>, a developer with a taste for{" "}
              <em className="text-secondary">neon‑futuristic</em> design and smooth interactions. 
              I enjoy working across the stack — from semantic HTML and scalable CSS to performant APIs. 
              Security and accessibility are not features — they're defaults.
            </p>
          </div>
          
          <div className="glass-card p-8 hover-glow">
            <h3 className="text-2xl font-bold mb-4">Quick Specs</h3>
            <div className="grid grid-cols-2 gap-3">
              {specs.map((spec, index) => (
                <div
                  key={index}
                  className="px-3 py-2 rounded-full border border-border text-sm text-muted-foreground text-center"
                >
                  {spec}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};