import { useEffect, useState } from "react";

export const BackgroundEffects = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Animated stars */}
      <div className="fixed inset-0 -z-10 pointer-events-none opacity-70 animate-twinkle">
        <div 
          className="absolute w-1 h-1 bg-white rounded-full opacity-90"
          style={{ top: "20%", left: "30%" }}
        />
        <div 
          className="absolute w-1.5 h-1.5 bg-white rounded-full opacity-60"
          style={{ top: "70%", left: "60%" }}
        />
        <div 
          className="absolute w-1 h-1 bg-white rounded-full opacity-50"
          style={{ top: "25%", left: "80%" }}
        />
        <div 
          className="absolute w-1.2 h-1.2 bg-white rounded-full opacity-60"
          style={{ top: "80%", left: "35%" }}
        />
        <div 
          className="absolute w-1 h-1 bg-white rounded-full opacity-70"
          style={{ top: "15%", left: "70%" }}
        />
        <div 
          className="absolute w-1.5 h-1.5 bg-white rounded-full opacity-40"
          style={{ top: "60%", left: "15%" }}
        />
        <div 
          className="absolute w-1 h-1 bg-white rounded-full opacity-80"
          style={{ top: "40%", left: "90%" }}
        />
        <div 
          className="absolute w-1.2 h-1.2 bg-white rounded-full opacity-55"
          style={{ top: "90%", left: "70%" }}
        />
      </div>

      {/* Grid overlay */}
      <div 
        className="fixed inset-0 -z-10 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            repeating-linear-gradient(transparent 0 29px, rgba(255,255,255,0.06) 30px 31px),
            repeating-linear-gradient(90deg, transparent 0 29px, rgba(255,255,255,0.06) 30px 31px)
          `,
          transform: "perspective(900px) rotateX(65deg) translateY(-20%)",
          filter: "drop-shadow(0 0 28px rgba(124,92,255,0.35))"
        }}
      />

      {/* Cursor glow effect */}
      <div
        className="fixed pointer-events-none -z-10 w-96 h-96 rounded-full opacity-20 blur-3xl transition-transform duration-1000 ease-out mix-blend-screen"
        style={{
          background: "radial-gradient(closest-side, rgba(0,230,255,0.65), transparent 70%)",
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
      />
    </>
  );
};