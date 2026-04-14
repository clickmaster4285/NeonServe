import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TrendingUp, Clock, DollarSign } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const caseStudies = [
  {
    name: "Club Neon, Lahore",
    desc: "A high-volume nightclub struggling with slow service and inventory discrepancies transformed their operations with our POS system.",
    metrics: [
      { icon: TrendingUp, label: "+40% Faster Service" },
      { icon: DollarSign, label: "25% Revenue Increase" },
      { icon: Clock, label: "60% Less Wait Time" },
    ],
  },
  {
    name: "SkyBar Rooftop, Islamabad",
    desc: "A multi-floor rooftop bar needed seamless multi-terminal coordination. Our system unified their operations across all levels.",
    metrics: [
      { icon: TrendingUp, label: "+55% Order Accuracy" },
      { icon: DollarSign, label: "30% Less Inventory Loss" },
      { icon: Clock, label: "Real-Time Analytics" },
    ],
  },
  {
    name: "The Underground, Karachi",
    desc: "A trendy underground venue automated their entire billing and inventory workflow — eliminating manual errors and saving hours per week.",
    metrics: [
      { icon: TrendingUp, label: "3x Faster Billing" },
      { icon: DollarSign, label: "20% Cost Reduction" },
      { icon: Clock, label: "Zero Billing Errors" },
    ],
  },
];

const CaseStudiesSection = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".case-card", { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, stagger: 0.2, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".cases-grid", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="section-padding section-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-neon-purple font-display mb-4">Case Studies</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Real <span className="neon-text">Transformations</span>
          </h2>
        </div>
        <div className="cases-grid grid md:grid-cols-3 gap-6">
          {caseStudies.map((c, i) => (
            <div key={i} className="case-card glass-card p-8 hover:neon-glow transition-all duration-500">
              <h3 className="font-display text-xl font-bold mb-4 text-neon-purple">{c.name}</h3>
              <p className="text-sm text-muted-foreground font-body mb-6 leading-relaxed">{c.desc}</p>
              <div className="space-y-3">
                {c.metrics.map((m, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <m.icon className="w-5 h-5 text-neon-pink" />
                    <span className="text-sm font-semibold text-foreground font-body">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
