import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CalendarCheck, Settings, GraduationCap, Rocket } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { icon: CalendarCheck, title: "Book Demo", desc: "Schedule a free demo tailored to your venue." },
  { icon: Settings, title: "Setup System", desc: "We configure everything — hardware, software, integrations." },
  { icon: GraduationCap, title: "Train Staff", desc: "Your team gets hands-on training for a seamless transition." },
  { icon: Rocket, title: "Go Live", desc: "Launch night. We're there with you to make sure it's flawless." },
];

const HowItWorksSection = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".step-item", { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, stagger: 0.2, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".steps-container", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="how-it-works" ref={ref} className="section-padding section-darker">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-neon-purple font-display mb-4">How It Works</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-16">
          From Demo to <span className="neon-text">Go Live</span> in Days
        </h2>
       <div className="steps-container grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
  
  {steps.map((s, i) => (
    <div key={i} className="step-item relative flex flex-col items-center text-center">

      {/* ICON WRAPPER */}
      <div className="w-20 h-20 flex items-center justify-center rounded-full bg-neon-purple/10 relative mb-6">
        <s.icon className="w-9 h-9 text-neon-purple" />

        {/* STEP NUMBER */}
        <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
          {i + 1}
        </span>
      </div>

      {/* TITLE */}
      <h3 className="font-display text-xl font-bold mb-2">
        {s.title}
      </h3>

      {/* DESCRIPTION */}
      <p className="text-sm text-muted-foreground font-body max-w-[220px]">
        {s.desc}
      </p>

      {/* CONNECTOR LINE (FIXED) */}
      {i < 3 && (
        <div className="hidden lg:block absolute top-10 left-full w-full border-t border-dashed border-muted-foreground/20 translate-x-4" />
      )}
    </div>
  ))}
</div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
