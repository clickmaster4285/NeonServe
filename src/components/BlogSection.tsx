import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import blog1 from "@/assets/blog1.webp";
import blog2 from "@/assets/blog2.webp";
import blog3 from "@/assets/blog3.webp";
gsap.registerPlugin(ScrollTrigger);


const posts = [
  {
    title: "How to Manage Rush Hours in Bars",
    excerpt: "Peak hours can make or break your revenue. Learn proven strategies to handle the chaos efficiently.",
    tag: "Operations",
    image: blog1
  },
  {
    title: "Top POS Features Every Nightclub Needs",
    excerpt: "Not all POS systems are created equal. Discover the must-have features for nightlife venues.",
    tag: "Technology",
    image: blog2
  },
  {
    title: "Reducing Inventory Shrinkage in Bars",
    excerpt: "Inventory loss is a silent revenue killer. Here's how tech can stop the leak.",
    tag: "Insights",
    image: blog3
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
          <p className="text-sm uppercase tracking-[0.2em] text-neon-purple font-display mb-4">Blog</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Latest <span className="neon-text">Insights</span>
          </h2>
        </div>
        <div className="blog-grid grid md:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <div key={i} className="blog-card glass-card overflow-hidden group hover:neon-glow transition-all duration-500 cursor-pointer">
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={p.image} 
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              </div>
              
              {/* Content */}
              <div className="p-8">
                <span className="text-xs uppercase tracking-wider text-neon-pink font-display">{p.tag}</span>
                <h3 className="font-display text-xl font-bold mt-3 mb-4 group-hover:text-primary transition-colors">{p.title}</h3>
                <p className="text-sm text-muted-foreground font-body mb-6 leading-relaxed">{p.excerpt}</p>
             
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;