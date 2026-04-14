import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Mail, Phone, Send } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".contact-form", { opacity: 0, x: -40 }, {
        opacity: 1, x: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".contact-form", start: "top 80%" },
      });
      gsap.fromTo(".contact-info", { opacity: 0, x: 40 }, {
        opacity: 1, x: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".contact-info", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! We'll contact you soon.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" ref={ref} className="section-padding section-darker">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-neon-purple font-display mb-4">Contact Us</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Ready to <span className="neon-text">Transform Your Venue?</span>
          </h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-12">
          <form onSubmit={handleSubmit} className="contact-form glass-card p-8 md:p-10 space-y-6">
            <div>
              <label className="text-sm text-muted-foreground font-body mb-2 block">Name</label>
              <input
                type="text" required maxLength={100} value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-muted/30 border border-border rounded-lg px-4 py-3 text-foreground font-body focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground font-body mb-2 block">Email</label>
              <input
                type="email" required maxLength={255} value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-muted/30 border border-border rounded-lg px-4 py-3 text-foreground font-body focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground font-body mb-2 block">Phone</label>
              <input
                type="tel" maxLength={20} value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-muted/30 border border-border rounded-lg px-4 py-3 text-foreground font-body focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                placeholder="+92 XXX XXXXXXX"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground font-body mb-2 block">Message</label>
              <textarea
                required maxLength={1000} rows={4} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-muted/30 border border-border rounded-lg px-4 py-3 text-foreground font-body focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                placeholder="Tell us about your venue..."
              />
            </div>
            <button type="submit" className="btn-neon w-full flex items-center justify-center gap-2">
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>

          <div className="contact-info space-y-8 flex flex-col justify-center">
            <div>
              <h3 className="font-display text-2xl font-bold mb-6">Let's Build Something <span className="neon-text">Legendary</span></h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                Whether you're running a single bar or a chain of nightclubs, we're ready to power your operations with cutting-edge technology.
              </p>
            </div>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-neon-purple/10 flex-shrink-0">
                  <MapPin className="w-5 h-5 text-neon-purple" />
                </div>
                <div>
                  <p className="font-semibold text-foreground font-body">Address</p>
                  <p className="text-sm text-muted-foreground font-body">Main PWD Rd, Islamabad</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-neon-blue/10 flex-shrink-0">
                  <Mail className="w-5 h-5 text-neon-blue" />
                </div>
                <div>
                  <p className="font-semibold text-foreground font-body">Email</p>
                  <p className="text-sm text-muted-foreground font-body">marketing@clickmasters.pk</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-neon-pink/10 flex-shrink-0">
                  <Phone className="w-5 h-5 text-neon-pink" />
                </div>
                <div>
                  <p className="font-semibold text-foreground font-body">Phone</p>
                  <p className="text-sm text-muted-foreground font-body">0332-5394285</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
