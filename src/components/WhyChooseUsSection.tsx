import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Building2, Gauge, Award } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  { icon: Shield, title: "Built for High-Pressure Environments", desc: "Battle-tested in the busiest clubs — our system doesn't crack under pressure." },
  { icon: Building2, title: "Scalable for Multi-Branch Clubs", desc: "From one location to a chain — scale effortlessly with centralized control." },
  { icon: Gauge, title: "Designed for Speed & Accuracy", desc: "Sub-second response times and error-proof workflows keep your nights smooth." },
  { icon: Award, title: "Trusted by Growing Nightlife Brands", desc: "Venues across the industry rely on us to keep their operations flawless." },
];

const WhyChooseUsSection = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".why-card", { opacity: 0, x: -40 }, {
        opacity: 1, x: 0, stagger: 0.15, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".why-grid", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="section-padding section-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-neon-pink font-display mb-4">Why Choose Us</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            The <span className="neon-text">Unfair Advantage</span>
          </h2>
        </div>
        <div className="why-grid grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {reasons.map((r, i) => (
            <div key={i} className="why-card glass-card p-8 flex gap-5 group hover:neon-glow transition-all duration-500">
              <div className="w-12 h-12 rounded-lg flex-shrink-0 flex items-center justify-center bg-neon-pink/10 group-hover:bg-neon-pink/20 transition-colors">
                <r.icon className="w-6 h-6 text-neon-pink" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold mb-2">{r.title}</h3>
                <p className="text-sm text-muted-foreground font-body">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
