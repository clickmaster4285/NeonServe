import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const slides = [hero1, hero2, hero3];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const headlineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (headlineRef.current) {
      gsap.fromTo(
        headlineRef.current.children,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, stagger: 0.2, duration: 1, ease: "power3.out" }
      );
    }
    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, delay: 0.8, ease: "power3.out" }
      );
    }
  }, []);

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative h-screen overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: current === i ? 1 : 0 }}
        >
          <img
            src={slide}
            alt="Nightclub scene"
            className="w-full h-full object-cover"
            width={1920}
            height={1080}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/10 via-transparent to-neon-blue/10" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <div ref={headlineRef}>
          <p className="text-sm md:text-base uppercase tracking-[0.3em] text-neon-purple font-display mb-6">
            Smart POS for Nightlife
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-display font-black leading-tight mb-6">
            Run Your Night.
            <br />
            <span className="neon-text">Own Every Moment.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-body">
            Smart POS & management system built for high-volume nightlife venues.
          </p>
        </div>
        <div ref={ctaRef} className="mt-10 flex flex-col sm:flex-row gap-4">
          <button onClick={scrollToContact} className="btn-neon">
            Get Free Demo
          </button>
          <button
            onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-outline-neon"
          >
            Learn More
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              current === i ? "bg-primary neon-glow w-8" : "bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
