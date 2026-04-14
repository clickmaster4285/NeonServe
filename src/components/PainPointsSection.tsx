import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, Package, Users, AlertTriangle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const painPoints = [
  { icon: Clock, title: "Slow service during peak hours?", desc: "Long wait times kill repeat business and cost you revenue every weekend." },
  { icon: Package, title: "Inventory losses you can't track?", desc: "Shrinkage and waste eat into profits when you can't see what's happening in real time." },
  { icon: Users, title: "Long queues killing customer experience?", desc: "Customers leave when lines get too long — and they don't come back." },
  { icon: AlertTriangle, title: "Staff mismanagement & billing errors?", desc: "Manual processes lead to mistakes, disputes, and lost trust." },
];

const PainPointsSection = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pain-card",
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, stagger: 0.15, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".pain-grid", start: "top 80%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="section-padding section-dark">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-neon-purple font-display mb-4">Sound Familiar?</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-16">
          The <span className="neon-text">Nightlife Struggles</span> Are Real
        </h2>
        <div className="pain-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {painPoints.map((p, i) => (
            <div key={i} className="pain-card glass-card p-8 text-center group hover:neon-glow transition-all duration-500">
              <div className="w-16 h-16 mx-auto mb-6 rounded-xl flex items-center justify-center bg-neon-purple/10 group-hover:bg-neon-purple/20 transition-colors">
                <p.icon className="w-8 h-8 text-neon-purple" />
              </div>
              <h3 className="font-display text-lg font-bold mb-3 text-foreground">{p.title}</h3>
              <p className="text-sm text-muted-foreground font-body">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainPointsSection;
