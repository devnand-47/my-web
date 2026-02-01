import { useState } from "react";
import { Send, Mail, Github, MessageSquare, Instagram, Phone, Linkedin } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const socialLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "@devnandp05@gmail.com",
    href: "mailto:devnandp05@gmail.com"
    
  },
  {
    icon: Github,
    label: "GitHub", 
    value: "@agentdn47",
    href: "https://github.com/agentdn47"
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@dev__nand__", 
    href: "https://instagram.com/dev__nand__"
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "+91 8590732603",
    href: "https://wa.me/8590732603"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "@dev-nand",
    href: "https://linkedin.com/in/dev-nand"
  },
  {
    icon: MessageSquare,
    label: "Discord",
    value: "@640509__0401_47",
    href: "https://discord.gg/eQdNkVyd2j"
  }
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\nFrom: ${formData.name} <${formData.email}>`);
    window.location.href = `mailto:devnandp05@gmail.dev?subject=${subject}&body=${body}`;
    
    toast({
      title: "Opening email client...",
      description: "Your default email client should open with the message."
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Contact</h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            Want something beautiful and fast? Let's build it. Use the form or connect with me directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-muted-foreground mb-2">
                Your name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your good name"
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary/70 focus:border-primary/70 transition-all"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-muted-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary/70 focus:border-primary/70 transition-all"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-muted-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell me about your project…"
                rows={6}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary/70 focus:border-primary/70 transition-all resize-none"
              />
            </div>
            
            <button
              type="submit"
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <Send size={18} />
              Send Message
            </button>
          </form>

          {/* Connect With Me Section */}
          <div className="glass-card p-8">
            <h3 className="text-2xl font-bold mb-6 text-center">Connect With Me</h3>
            
            <div className="grid gap-4">
              {socialLinks.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <a
                    key={index}
                    href={link.href}
                    className="flex items-center gap-4 p-4 rounded-lg border border-border bg-gradient-hover hover-glow group"
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    <div className="p-2 rounded-lg bg-gradient-primary/20 group-hover:bg-gradient-primary/30 transition-colors">
                      <IconComponent className="text-primary" size={20} />
                    </div>
                    <div>
                      <div className="font-semibold">{link.label}</div>
                      <div className="text-sm text-muted-foreground">{link.value}</div>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground">
                Let's connect and build something amazing together! 🚀
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};