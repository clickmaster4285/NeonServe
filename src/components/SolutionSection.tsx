import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dashboardImg from "@/assets/dashboard.jpg";

gsap.registerPlugin(ScrollTrigger);

const SolutionSection = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".solution-text", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".solution-text", start: "top 80%" },
      });
      gsap.fromTo(".solution-img", { opacity: 0, scale: 0.9 }, {
        opacity: 1, scale: 1, duration: 1.2, ease: "power3.out",
        scrollTrigger: { trigger: ".solution-img", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="solution" ref={ref} className="section-padding section-darker">
      <div className="max-w-7xl mx-auto text-center">
        <div className="solution-text mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-neon-purple font-display mb-4">The Solution</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Built for Speed. <span className="neon-text">Designed for Chaos.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
            Our POS system handles the pressure of peak hours, keeps your inventory tight, and gives you real-time insights — all wrapped in a sleek night-mode interface.
          </p>
        </div>
        <div className="solution-img relative max-w-5xl mx-auto">
          <div className="rounded-2xl overflow-hidden neon-glow-strong">
            <img src={dashboardImg} alt="POS Dashboard" className="w-full h-auto" loading="lazy" width={1280} height={800} />
          </div>
          <div className="absolute -inset-4 bg-gradient-to-r from-neon-purple/5 via-neon-pink/5 to-neon-blue/5 rounded-3xl -z-10 blur-3xl" />
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
