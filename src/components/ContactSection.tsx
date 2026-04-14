import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin, Send, Clock, Navigation, MessageSquare, Building2, User, AlertCircle } from "lucide-react";
import { toast } from "sonner";

gsap.registerPlugin(ScrollTrigger);

// Location data
const LOCATION = {
  fullAddress: "Paris Shopping Mall, 4th floor, Main PWD Rd, PWD Housing Society Sector A, Islamabad, Punjab 45700, Pakistan",
};

const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(LOCATION.fullAddress)}&output=embed`;

// Contact cards data
const contactCards = [
  { icon: MapPin, title: "Address", content: LOCATION.fullAddress, color: "neon-purple" },
  { icon: Mail, title: "Email", content: ["marketing@clickmasters.pk", "info@clickmasters.pk"], color: "neon-blue" },
  { icon: Phone, title: "Phone", content: ["+92 333-1116842", "+92 332-5394285"], color: "neon-pink" },
  { icon: Clock, title: "Hours", content: "Mon - Sat: 9AM - 6PM", color: "neon-cyan" },
];

const ContactSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    phone: "", 
    message: "",
    venueType: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // GSAP animations
  useEffect(() => {
    if (!ref.current) return;
    
    const ctx = gsap.context(() => {
      gsap.fromTo(".contact-anim", { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
      
      gsap.fromTo(".info-card", { scale: 0.9, opacity: 0 }, {
        scale: 1, opacity: 1, stagger: 0.1, duration: 0.5, ease: "back.out(0.4)",
        scrollTrigger: { trigger: ".info-grid", start: "top 80%" },
      });
    }, ref);
    
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Button animation
    if (btnRef.current) {
      gsap.fromTo(btnRef.current, { scale: 1 }, { scale: 1.05, duration: 0.15, yoyo: true, repeat: 1 });
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const data = await res.json();

      if (data.success) {
        toast.success("Message sent successfully! 🎉", {
          description: "We'll get back to you within 24 hours.",
          duration: 5000,
        });
        setForm({ name: "", email: "", phone: "", message: "", venueType: "" });
        
        // Animate form reset
        if (formRef.current) {
          gsap.fromTo(formRef.current, { opacity: 0.8 }, { opacity: 1, duration: 0.5 });
        }
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to send. Please try again or email us directly.", {
        description: "marketing@clickmasters.pk",
        duration: 6000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = "w-full px-4 py-3 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all duration-300 outline-none text-sm";

  return (
    <section id="contact" ref={ref} className="section-padding section-darker relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-neon-purple/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-neon-purple font-display mb-4 animate-pulse">
            Contact Us
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Ready to <span className="neon-text">Transform Your Venue?</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get in touch with our team of experts. We're here to answer your questions and help you get started.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="contact-anim">
            <div className="glass-card p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <div className="w-10 h-10 rounded-lg  flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-neon-pink" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold">Send us a message</h3>
                  <p className="text-xs text-muted-foreground">We'll respond within 24 hours</p>
                </div>
              </div>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="relative">
                    <label className="text-xs text-muted-foreground mb-1 block">Full Name *</label>
                    <div className="relative">
                      <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${focusedField === 'name' ? 'text-neon-purple' : 'text-muted-foreground'}`} />
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        value={form.name} 
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setForm({ ...form, name: e.target.value })} 
                        className={`${inputClass} pl-10`} 
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="relative">
                    <label className="text-xs text-muted-foreground mb-1 block">Email Address *</label>
                    <div className="relative">
                      <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${focusedField === 'email' ? 'text-neon-blue' : 'text-muted-foreground'}`} />
                      <input 
                        type="email" 
                        placeholder="you@example.com" 
                        value={form.email} 
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setForm({ ...form, email: e.target.value })} 
                        className={`${inputClass} pl-10`} 
                        required 
                      />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="relative">
                    <label className="text-xs text-muted-foreground mb-1 block">Phone Number</label>
                    <div className="relative">
                      <Phone className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${focusedField === 'phone' ? 'text-neon-pink' : 'text-muted-foreground'}`} />
                      <input 
                        type="tel" 
                        placeholder="+92 XXX XXXXXXX" 
                        value={form.phone} 
                        onFocus={() => setFocusedField('phone')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })} 
                        className={`${inputClass} pl-10`} 
                      />
                    </div>
                  </div>

                </div>

                <div className="relative">
                  <label className="text-xs text-muted-foreground mb-1 block">Your Message *</label>
                  <textarea 
                    placeholder="Tell us about your venue and requirements..." 
                    rows={5} 
                    value={form.message} 
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => setForm({ ...form, message: e.target.value })} 
                    className={`${inputClass} resize-none`} 
                    required 
                  />
                </div>

                <button 
                  ref={btnRef} 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-neon-purple to-neon-pink text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-neon-purple/50 transition-all duration-300 flex items-center justify-center gap-2 text-sm disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" /> 
                  {isSubmitting ? "Sending Message..." : "Send Message"}
                </button>

                <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  We respect your privacy. Your information is secure.
                </p>
              </form>
            </div>
          </div>

          {/* Info Cards + Map Section */}
          <div className="space-y-6">
            {/* Contact Cards Grid */}
            <div className="info-grid grid grid-cols-1 md:grid-cols-2 gap-4">
              {contactCards.map((card, idx) => (
                <div key={idx} className="info-card glass-card p-5 rounded-2xl hover:neon-glow transition-all duration-300 group cursor-pointer">
                  <div className="flex gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-neon-purple/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <card.icon className={`w-5 h-5 text-neon-purple`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-display font-bold text-sm mb-2">{card.title}</p>
                      {Array.isArray(card.content) ? (
                        card.content.map((line, i) => (
                          <p key={i} className="text-xs text-muted-foreground leading-relaxed">
                            {line}
                          </p>
                        ))
                      ) : (
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {card.content}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Section */}
            <div className="contact-anim glass-card overflow-hidden rounded-2xl">
              <div className="relative h-64">
                <iframe
                  src={MAP_EMBED_URL}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="Location Map"
                  className="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Directions Link */}
            <div className="contact-anim flex justify-between items-center">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(LOCATION.fullAddress)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-neon-purple hover:text-neon-pink transition-colors group"
              >
                <Navigation className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                Get Directions to Our Office
              </a>
              
              {/* Response time badge */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span>Response within 24h</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;