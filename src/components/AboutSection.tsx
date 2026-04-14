import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import aboutImg from "@/assets/about-team.jpg";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-content",
        { opacity: 0, x: -60 },
        {
          opacity: 1, x: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".about-content", start: "top 80%" },
        }
      );
      gsap.fromTo(
        ".about-image",
        { opacity: 0, x: 60 },
        {
          opacity: 1, x: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".about-image", start: "top 80%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-padding section-darker">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="about-content">
            <p className="text-sm uppercase tracking-[0.2em] text-neon-purple font-display mb-4">About Us</p>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">
              Powering the Future of <span className="neon-text">Nightlife Tech</span>
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed font-body">
              <p>
                Clickmasters began as a passionate team of developers with one vision — building meaningful software that solves real business problems. Today, we're a full-service software company delivering modern, scalable, and high-performance digital solutions.
              </p>
              <p>
                From early-stage startups to established enterprises, each collaboration has refined our approach to building web, mobile, and cloud-based applications that are practical, scalable, and impact-driven.
              </p>
              <p>
                As a leading software development company in Pakistan, we specialize in custom POS systems, cloud integrations, and enterprise platforms — empowering businesses with technology that drives performance, innovation, and long-term success.
              </p>
            </div>
          </div>
          <div className="about-image relative">
            <div className="relative rounded-2xl overflow-hidden neon-glow">
              <img src={aboutImg} alt="Clickmasters team" className="w-full h-auto rounded-2xl" loading="lazy" width={1280} height={720} />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
