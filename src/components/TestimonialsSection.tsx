import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  { name: "Usman K.", role: "Owner, Club Neon Lahore", text: "Clickmasters completely revolutionized how we handle peak hours. Our bartenders are faster, our inventory is tighter, and our revenue has jumped 25%." },
  { name: "Sarah A.", role: "Manager, SkyBar Islamabad", text: "The multi-terminal sync is a game changer. All our floors are connected seamlessly now. The team was amazing to work with." },
  { name: "Ali R.", role: "Founder, The Underground Karachi", text: "We went from manual chaos to automated precision. Zero billing errors since we switched. Best investment we've made." },
  { name: "Fatima Z.", role: "Operations, Pulse Lounge", text: "Their support team is incredible — always available, even at 2 AM on a Saturday night. That's the kind of partner every venue needs." },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".testimonial-section-title", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".testimonial-section-title", start: "top 85%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" ref={ref} className="section-padding section-darker">
      <div className="max-w-4xl mx-auto text-center">
        <div className="testimonial-section-title">
          <p className="text-sm uppercase tracking-[0.2em] text-neon-pink font-display mb-4">Testimonials</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-16">
            What Our <span className="neon-text">Clients Say</span>
          </h2>
        </div>

        <div className="relative">
          <div className="glass-card p-10 md:p-14 min-h-[280px] flex flex-col items-center justify-center">
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-neon-purple text-neon-purple" />
              ))}
            </div>
            <p className="text-lg md:text-xl text-foreground font-body italic leading-relaxed mb-8 max-w-2xl">
              "{testimonials[current].text}"
            </p>
            <div>
              <p className="font-display font-bold text-foreground">{testimonials[current].name}</p>
              <p className="text-sm text-muted-foreground font-body">{testimonials[current].role}</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={`w-2.5 h-2.5 rounded-full transition-all ${current === i ? "bg-primary w-6" : "bg-muted-foreground/30"}`} />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
