import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap, BarChart3, RefreshCw, Users, Moon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: Zap, title: "Lightning-Fast Billing", desc: "Process orders in under 2 seconds. No lag, no delays, no lost sales." },
  { icon: BarChart3, title: "Real-Time Inventory", desc: "Track every bottle, every pour, every item — live, across all terminals." },
  { icon: RefreshCw, title: "Multi-Terminal Sync", desc: "Bar, kitchen, floor — everything stays perfectly synchronized." },
  { icon: Users, title: "Staff Analytics", desc: "Monitor performance, track hours, and identify your top performers." },
  { icon: Moon, title: "Night Mode UI", desc: "Designed for dark environments — easy on the eyes during long shifts." },
];

const FeaturesSection = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".feature-card", { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ".features-grid", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={ref} className="section-padding section-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-neon-purple font-display mb-4">Features</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Everything You Need to <span className="neon-text">Dominate the Night</span>
          </h2>
        </div>
        <div className="features-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className={`feature-card glass-card p-8 group hover:neon-glow transition-all duration-500 cursor-default ${i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-neon-purple/10 group-hover:bg-neon-purple/20 transition-colors mb-6">
                <f.icon className="w-7 h-7 text-neon-purple" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
