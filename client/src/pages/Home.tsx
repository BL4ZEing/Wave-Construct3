import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactForm } from "@/components/ContactForm";
import { motion } from "framer-motion";
import { 
  Monitor, 
  Code, 
  Layout, 
  RefreshCcw, 
  CheckCircle2,
  ArrowUpRight
} from "lucide-react";

export default function Home() {
  const currentYear = new Date().getFullYear();

  const services = [
    {
      icon: Layout,
      title: "Website Design",
      description: "Custom UI/UX design that captures your brand identity. We build interfaces that are intuitive, accessible, and visually striking."
    },
    {
      icon: Code,
      title: "Development",
      description: "Clean, semantic code built with modern frameworks. We prioritize performance, SEO, and maintainability in every line we write."
    },
    {
      icon: Monitor,
      title: "Landing Pages",
      description: "High-conversion landing pages designed to sell. Fast loading speeds and clear call-to-actions to maximize your ROI."
    },
    {
      icon: RefreshCcw,
      title: "Website Redesign",
      description: "Modernize your existing web presence. We analyze, improve, and rebuild legacy sites to meet current web standards."
    }
  ];

  const processSteps = [
    {
      num: "01",
      title: "Discovery & Planning",
      desc: "We analyze your requirements, audit existing assets, and create a comprehensive roadmap."
    },
    {
      num: "02",
      title: "Design & Prototype",
      desc: "We craft high-fidelity wireframes and interactive prototypes to visualize the end product."
    },
    {
      num: "03",
      title: "Development",
      desc: "We build your site using the latest technologies, ensuring code quality and performance."
    },
    {
      num: "04",
      title: "Deploy & Launch",
      desc: "Rigorous testing followed by a seamless launch. We ensure everything runs perfectly."
    }
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-foreground selection:bg-cyan-500/30">
      <Navbar />
      
      <main>
        <Hero />

        {/* Intro / What We Do */}
        <section className="py-24 px-6 bg-[#020617] relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold font-display"
            >
              We don't just build websites.<br />
              <span className="text-cyan-400">We engineer digital assets.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-400 leading-relaxed"
            >
              At WebWaves, we believe that a website should be more than just a digital business card. 
              It should be a high-performance tool that drives growth. We reject bloat and templates 
              in favor of precision engineering and bespoke design.
            </motion.p>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" className="py-24 px-6 bg-slate-950/50">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16 md:flex justify-between items-end">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Our Expertise</h2>
                <p className="text-slate-400 text-lg">Comprehensive digital solutions for modern businesses.</p>
              </div>
              <div className="hidden md:block">
                <div className="h-px w-32 bg-cyan-900/50 mb-4"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, idx) => (
                <ServiceCard key={idx} {...service} delay={idx * 0.1} />
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="py-24 px-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-900/5 to-transparent -z-10" />
          
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">The WebWaves Approach</h2>
              <p className="text-slate-400 text-lg max-w-2xl">
                A disciplined, transparent workflow designed to deliver excellence on time.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative p-6 border-l border-slate-800 hover:border-cyan-500/50 transition-colors duration-300"
                >
                  <span className="text-6xl font-bold text-slate-900 absolute -top-4 left-4 -z-10 select-none">
                    {step.num}
                  </span>
                  <h3 className="text-xl font-bold font-display text-cyan-400 mb-3">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section id="philosophy" className="py-24 px-6 bg-slate-900/30 border-y border-slate-800">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold font-display">Philosophy of Precision</h2>
              <div className="space-y-6">
                {[
                  "Code Quality: Clean, semantic, and maintainable.",
                  "Performance: Optimized for speed and Core Web Vitals.",
                  "Accessibility: Inclusive design for all users.",
                  "Longevity: Built to scale as your business grows."
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-lg text-slate-300"
                  >
                    <CheckCircle2 className="w-5 h-5 text-cyan-500 flex-shrink-0" />
                    {item}
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-slate-800 p-8 flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)] opacity-50" />
                
                {/* Abstract Code Visualization */}
                <div className="font-mono text-sm text-cyan-700/50 leading-loose select-none">
                  &lt;WebWaves&gt;<br/>
                  &nbsp;&nbsp;&lt;Precision&gt;100%&lt;/Precision&gt;<br/>
                  &nbsp;&nbsp;&lt;Performance&gt;Optimized&lt;/Performance&gt;<br/>
                  &nbsp;&nbsp;&lt;Design&gt;Premium&lt;/Design&gt;<br/>
                  &lt;/WebWaves&gt;
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 bg-[#020617]">
          <div className="max-w-4xl mx-auto text-center mb-16 space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold font-display">
              Let's Build Something <span className="text-cyan-400">Exceptional</span>.
            </h2>
            <p className="text-xl text-slate-400">
              Ready to elevate your digital presence? Tell us about your project.
            </p>
          </div>
          
          <ContactForm />
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 text-xl font-bold font-display">
            <span className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-cyan-500">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12h5l3 8 4-16 3 8h5" />
              </svg>
            </span>
            WebWaves
          </div>
          
          <div className="flex gap-8 text-sm text-slate-400">
            <a href="#services" className="hover:text-cyan-400 transition-colors">Services</a>
            <a href="#process" className="hover:text-cyan-400 transition-colors">Process</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>

          <div className="text-sm text-slate-500">
            © {currentYear} WebWaves. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
