import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Building2, Gauge, Award } from "lucide-react";
import whyUs from "@/assets/why-us1.webp";
import whyUs2 from "@/assets/why-us2.webp";
import whyUs3 from "@/assets/why-us3.webp";
import whyUs4 from "@/assets/why-us4.webp";

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  { 
    icon: Shield, 
    title: "Built for High-Pressure Environments", 
    desc: "Battle-tested in the busiest clubs — our system doesn't crack under pressure.",
    image: whyUs
  },
  { 
    icon: Building2, 
    title: "Scalable for Multi-Branch Clubs", 
    desc: "From one location to a chain — scale effortlessly with centralized control.",
    image: whyUs2
  },
  { 
    icon: Gauge, 
    title: "Designed for Speed & Accuracy", 
    desc: "Sub-second response times and error-proof workflows keep your nights smooth.",
    image: whyUs3
  },
  { 
    icon: Award, 
    title: "Trusted by Growing Nightlife Brands", 
    desc: "Venues across the industry rely on us to keep their operations flawless.",
    image: whyUs4
  },
];

const WhyChooseUsSection = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".why-card", { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, stagger: 0.2, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".why-container", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="section-padding section-dark">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-neon-purple font-display mb-4">Why Choose Us</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-16">
          The <span className="neon-text">Unfair Advantage</span>
        </h2>
        <div className="why-container grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((r, i) => (
            <div key={i} className="why-card group relative">
              {/* Image Container */}
              <div className="relative h-48 rounded-t-2xl overflow-hidden">
                <img 
                  src={r.image} 
                  alt={r.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              </div>
              
              {/* Icon and Content */}
              <div className="p-6 text-left">
                <div className="w-14 h-14 rounded-full flex items-center justify-center bg-neon-pink/10 mb-4 relative -mt-10 mx-auto">
                  <r.icon className="w-7 h-7 text-neon-pink" />
                </div>
                <h3 className="font-display text-lg font-bold mb-2 text-center">{r.title}</h3>
                <p className="text-sm text-muted-foreground font-body text-center">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;