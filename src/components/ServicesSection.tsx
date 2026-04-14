import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Monitor, Code2, Cloud, Headphones } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { icon: Monitor, title: "POS Setup", desc: "Complete hardware & software installation tailored to your venue layout and workflow." },
  { icon: Code2, title: "Custom Software", desc: "Bespoke solutions built from scratch to match your unique business requirements." },
  { icon: Cloud, title: "Cloud Integration", desc: "Seamless cloud deployment for remote access, backups, and multi-location management." },
  { icon: Headphones, title: "Ongoing Support", desc: "24/7 dedicated support to keep your systems running smoothly — even on the busiest nights." },
];

const ServicesSection = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".service-card", { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, stagger: 0.15, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".services-grid", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={ref} className="section-padding section-darker">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-neon-purple font-display mb-4">Services</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            End-to-End <span className="neon-text">Nightlife Solutions</span>
          </h2>
        </div>
        <div className="services-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div key={i} className="service-card glass-card p-8 text-center group hover:neon-glow transition-all duration-500">
              <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center bg-neon-purple/10 group-hover:bg-neon-purple/20 transition-colors mb-6">
                <s.icon className="w-8 h-8 text-neon-purple" />
              </div>
              <h3 className="font-display text-lg font-bold mb-3">{s.title}</h3>
              <p className="text-sm text-muted-foreground font-body">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
