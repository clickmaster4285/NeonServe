import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const posts = [
  {
    title: "How to Manage Rush Hours in Bars",
    excerpt: "Peak hours can make or break your revenue. Learn proven strategies to handle the chaos efficiently.",
    tag: "Operations",
  },
  {
    title: "Top POS Features Every Nightclub Needs",
    excerpt: "Not all POS systems are created equal. Discover the must-have features for nightlife venues.",
    tag: "Technology",
  },
  {
    title: "Reducing Inventory Shrinkage in Bars",
    excerpt: "Inventory loss is a silent revenue killer. Here's how tech can stop the leak.",
    tag: "Insights",
  },
];

const BlogSection = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".blog-card", { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, stagger: 0.15, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".blog-grid", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="section-padding section-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-neon-cyan font-display mb-4">Blog</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Latest <span className="neon-text">Insights</span>
          </h2>
        </div>
        <div className="blog-grid grid md:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <div key={i} className="blog-card glass-card p-8 group hover:neon-glow transition-all duration-500 cursor-pointer">
              <span className="text-xs uppercase tracking-wider text-neon-cyan font-display">{p.tag}</span>
              <h3 className="font-display text-xl font-bold mt-3 mb-4 group-hover:text-primary transition-colors">{p.title}</h3>
              <p className="text-sm text-muted-foreground font-body mb-6 leading-relaxed">{p.excerpt}</p>
              <span className="inline-flex items-center gap-2 text-sm text-neon-purple font-semibold group-hover:gap-3 transition-all">
                Read More <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
