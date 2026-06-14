import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroDashboard from "@/assets/hero-dashboard.jpg";
import wireframe from "@/assets/wireframe-timeline.jpg";
import portrait1 from "@/assets/portrait-1.jpg";
import portrait2 from "@/assets/portrait-2.jpg";
import portrait3 from "@/assets/portrait-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShareOn — The Operating System for Personal Branding" },
      { name: "description", content: "AI Personal Branding Agent that transforms documents and ideas into videos, posts, and automated content calendars across LinkedIn, YouTube, TikTok, Meta, and X." },
      { property: "og:title", content: "ShareOn — The OS for Personal Branding" },
      { property: "og:description", content: "AI Personal Branding Agent for creators, founders, and consultants." },
    ],
  }),
  component: Landing,
});

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/60 backdrop-blur-xl bg-background/60">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 h-16 flex items-center justify-between">
        <div className="font-display font-black text-xl tracking-tight">ShareOn</div>
        <nav className="hidden md:flex items-center gap-10 font-mono-xs text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition">Features</a>
          <a href="#ecosystem" className="hover:text-foreground transition">Ecosystem</a>
          <a href="#voices" className="hover:text-foreground transition">Voices</a>
          <a href="#pricing" className="hover:text-foreground transition">Pricing</a>
        </nav>
        <a href="#cta" className="font-mono-xs border border-border px-4 py-2 hover:bg-foreground hover:text-background transition">Begin</a>
      </div>
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section ref={ref} className="relative pt-28 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <motion.div style={{ y, opacity }} className="text-center">
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
            className="font-mono-xs text-muted-foreground mb-10"
          >
            — An AI Personal Branding Agent — Est. 2025 —
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-black tracking-[-0.04em] leading-[0.82] text-[clamp(5rem,18vw,17rem)]"
          >
            ShareOn
          </motion.h1>

          <motion.div
            variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.4 }}
            className="mt-12 max-w-3xl mx-auto"
          >
            <h2 className="font-display text-2xl md:text-4xl lg:text-5xl leading-[1.1] tracking-tight text-balance">
              The Operating System for Personal Branding<br />
              <span className="text-muted-foreground italic font-light">and Creator-Led Growth.</span>
            </h2>
            <p className="mt-8 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Transform your documents, expertise, and ideas into high-converting videos, posts, and automated content calendars with an AI Personal Branding Agent built for impact.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.6 }}
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a href="#cta" className="group inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 font-medium text-sm hover:bg-platinum transition">
              Begin Your Journey
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href="#features" className="inline-flex items-center gap-3 border border-border px-8 py-4 font-medium text-sm hover:bg-card transition">
              Explore the Architecture
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 lg:mt-32 relative"
        >
          <div className="absolute -inset-x-10 -top-10 -bottom-10 bg-gradient-to-b from-transparent via-foreground/[0.02] to-transparent pointer-events-none" />
          <div className="relative border border-border overflow-hidden grain-overlay">
            <img src={heroDashboard} alt="ShareOn AI workflow dashboard" width={1600} height={1100} className="w-full h-auto" />
          </div>
          <div className="mt-6 flex items-center justify-between font-mono-xs text-muted-foreground">
            <span>FIG.01 — KNOWLEDGE → AI → CONTENT</span>
            <span>v1.0 / OPERATING SYSTEM</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["LinkedIn", "YouTube", "TikTok", "Meta", "X", "OpenAI", "ElevenLabs", "Supabase"];
  return (
    <section id="ecosystem" className="border-y border-border py-12 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 mb-8">
        <p className="font-mono-xs text-muted-foreground text-center">Native ecosystem · Built on a high-performance stack</p>
      </div>
      <div className="relative flex overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0 gap-16 pr-16"
        >
          {[...items, ...items, ...items].map((it, i) => (
            <span key={i} className="font-display text-4xl md:text-6xl font-light tracking-tight text-muted-foreground/70 whitespace-nowrap">
              {it} <span className="text-muted-foreground/30 mx-4">·</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const features = [
  { num: "01", title: "Knowledge Base & Training", body: "Upload documents and notes to feed your custom AI — the foundation of every output.", span: "md:col-span-2" },
  { num: "02", title: "Brand Voice AI", body: "Train the engine to perfectly replicate your unique communication persona." },
  { num: "03", title: "Avatar Studio & Video", body: "Generate photorealistic video avatars powered by advanced ElevenLabs integration." },
  { num: "04", title: "Document-to-Video", body: "Instantly transform static documents into engaging, studio-grade video assets.", span: "md:col-span-2" },
  { num: "05", title: "Content Calendar & Workflow", body: "A unified, intelligent workspace to map cross-platform strategy.", span: "md:col-span-2" },
  { num: "06", title: "Automated Publishing", body: "Push scheduled content natively to LinkedIn, YouTube, TikTok, Meta, and X." },
  { num: "07", title: "Advanced Analytics", body: "Deep-dive performance reporting tracking Activation, Growth, and Churn." },
  { num: "08", title: "Secure Workspace", body: "Multi-role team management with JWT, RBAC, and encrypted audit logs.", span: "md:col-span-2" },
];

function Features() {
  return (
    <section id="features" className="py-32 lg:py-48">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }}
          className="grid md:grid-cols-[1fr_2fr] gap-16 mb-24 items-end"
        >
          <p className="font-mono-xs text-muted-foreground">Ch. 01 — The Ecosystem</p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-balance">
            Eight modules. One <em className="font-light">operating system</em> for everything you ship.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-px bg-border">
          {features.map((f, i) => (
            <motion.article
              key={f.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
              className={`group bg-background p-8 lg:p-10 min-h-[280px] flex flex-col justify-between hover:bg-card transition-colors duration-500 ${f.span ?? ""}`}
            >
              <span className="font-mono-xs text-muted-foreground">{f.num} / 08</span>
              <div className="mt-12">
                <h3 className="font-display text-2xl lg:text-3xl tracking-tight mb-3 group-hover:translate-x-1 transition-transform duration-500">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-md">{f.body}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Architecture() {
  return (
    <section className="border-y border-border bg-obsidian py-32 lg:py-48 grain-overlay">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 1 }}
        >
          <p className="font-mono-xs text-muted-foreground mb-8">Ch. 02 — Infrastructure</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[0.95] mb-8">
            Engineered to feel <em className="font-light">invisible.</em>
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-md mb-12">
            React frontend. Node.js backend. Supabase database and auth. REST APIs secured with JWT and RBAC. Absolute data encryption, queue-based background processing, and ultra-fast CDN delivery.
          </p>
          <dl className="grid grid-cols-2 gap-px bg-border border border-border">
            {[
              ["99.99%", "Uptime SLA"],
              ["< 200ms", "Edge response"],
              ["AES-256", "Encryption at rest"],
              ["SOC 2", "Compliance-ready"],
            ].map(([v, l]) => (
              <div key={l} className="bg-background p-6">
                <div className="font-display text-3xl tracking-tight">{v}</div>
                <div className="font-mono-xs text-muted-foreground mt-2">{l}</div>
              </div>
            ))}
          </dl>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }} transition={{ duration: 1.2 }}
          className="border border-border overflow-hidden"
        >
          <img src={wireframe} alt="Waveform timeline" loading="lazy" width={1200} height={800} className="w-full h-auto" />
        </motion.div>
      </div>
    </section>
  );
}

const reviews = [
  { quote: "ShareOn completely streamlined my workflow. I went from spending 15 hours a week on content to less than one, and my reach has doubled.", name: "Amelia Voss", role: "Digital Content Creator", img: portrait1 },
  { quote: "As a founder, building a personal brand on LinkedIn was exhausting. ShareOn captured my exact professional voice perfectly.", name: "Daniel Reyes", role: "Tech Founder", img: portrait2 },
  { quote: "The AI video generation and multi-platform publishing engine is flawless. It's an essential tool for modern creators.", name: "Marcus Wren", role: "Creative Director", img: portrait3 },
];

function Voices() {
  return (
    <section id="voices" className="py-32 lg:py-48">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 1 }}
          className="grid md:grid-cols-[1fr_2fr] gap-16 mb-24 items-end"
        >
          <p className="font-mono-xs text-muted-foreground">Ch. 03 — Voices</p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-balance">
            Trusted by creators, <em className="font-light">professionals,</em> and founders.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-px bg-border border border-border">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.15 }}
              className="bg-background p-8 lg:p-10 flex flex-col"
            >
              <div className="aspect-[4/5] overflow-hidden mb-8 grain-overlay">
                <img src={r.img} alt={r.name} loading="lazy" width={640} height={800} className="w-full h-full object-cover grayscale" />
              </div>
              <blockquote className="font-display text-xl lg:text-2xl leading-snug tracking-tight mb-8 flex-1">
                "{r.quote}"
              </blockquote>
              <figcaption className="border-t border-border pt-6">
                <div className="font-medium">{r.name}</div>
                <div className="font-mono-xs text-muted-foreground mt-1">{r.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const plans = [
  {
    name: "Free", price: "0", tag: "Getting Started",
    desc: "Perfect for getting started with personal branding.",
    features: ["Basic brand voice modeling", "Basic text content generation", "1 connected platform", "Community support"],
  },
  {
    name: "Spark", price: "19", tag: "Emerging Creator", featured: true,
    desc: "Designed for emerging individual creators and professionals.",
    features: ["Advanced document processing", "Basic video generation tools", "3 connected platforms", "Content calendar", "Priority email support"],
  },
  {
    name: "Creator", price: "29", tag: "Power Creator",
    desc: "Full tier for power creators, founders, and agencies.",
    features: ["Full Avatar Studio access", "Priority queue processing", "Unlimited platforms", "Advanced analytics", "Team workspace + RBAC", "Dedicated success manager"],
  },
];

function Pricing() {
  return (
    <section id="pricing" className="border-y border-border py-32 lg:py-48">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <p className="font-mono-xs text-muted-foreground mb-6">Ch. 04 — Pricing</p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] max-w-3xl mx-auto text-balance">
            One simple ladder. <em className="font-light">No surprises.</em>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-px bg-border border border-border">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.1 }}
              className={`p-10 lg:p-12 flex flex-col ${p.featured ? "bg-foreground text-background" : "bg-background"}`}
            >
              <div className="flex items-baseline justify-between mb-12">
                <h3 className="font-display text-3xl tracking-tight">{p.name}</h3>
                <span className={`font-mono-xs ${p.featured ? "text-background/60" : "text-muted-foreground"}`}>{p.tag}</span>
              </div>
              <div className="mb-8">
                <span className="font-display text-7xl lg:text-8xl font-black tracking-tighter">${p.price}</span>
                <span className={`font-mono-xs ml-2 ${p.featured ? "text-background/60" : "text-muted-foreground"}`}>/ MO</span>
              </div>
              <p className={`text-sm mb-10 ${p.featured ? "text-background/70" : "text-muted-foreground"}`}>{p.desc}</p>
              <ul className="space-y-3 mb-12 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span className={`mt-1.5 h-px w-4 shrink-0 ${p.featured ? "bg-background/40" : "bg-border"}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`block text-center py-4 font-medium text-sm transition ${
                  p.featured ? "bg-background text-foreground hover:bg-platinum hover:text-obsidian" : "border border-border hover:bg-foreground hover:text-background"
                }`}
              >
                Choose {p.name}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="cta" className="py-32 lg:py-48 text-center">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 1 }}
          className="font-display font-black tracking-[-0.04em] leading-[0.85] text-[clamp(3rem,11vw,10rem)]"
        >
          Begin your<br /><em className="font-light italic">era.</em>
        </motion.h2>
        <motion.a
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }}
          href="#"
          className="mt-12 inline-flex items-center gap-3 bg-foreground text-background px-10 py-5 font-medium text-sm hover:bg-platinum transition"
        >
          Begin Your Journey
          <span>→</span>
        </motion.a>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    { title: "Platform", links: ["TRD Architecture", "PRD Specification", "API Contracts", "System Status"] },
    { title: "Security", links: ["Data Privacy", "Encryption Standards", "RBAC Protocols", "Audit Logs"] },
    { title: "Company", links: ["About", "Careers", "Press", "Contact"] },
  ];
  return (
    <footer className="border-t border-border bg-obsidian">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-[2fr_3fr] gap-16 mb-20">
          <div>
            <div className="font-display font-black text-5xl tracking-tight mb-6">ShareOn</div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              The operating system for personal branding. Built for creators, founders, consultants, and educators.
            </p>
          </div>
          <div>
            <p className="font-mono-xs text-muted-foreground mb-6">Stay informed — quarterly dispatch</p>
            <form className="flex border-b border-border max-w-md">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-transparent py-4 outline-none text-sm placeholder:text-muted-foreground"
              />
              <button type="submit" className="font-mono-xs px-4 hover:text-foreground text-muted-foreground transition">
                SUBSCRIBE →
              </button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-20 pt-12 border-t border-border">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="font-mono-xs text-muted-foreground mb-5">{c.title}</p>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l}><a href="#" className="text-sm hover:text-muted-foreground transition">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-8 border-t border-border font-mono-xs text-muted-foreground">
          <span>© 2025 ShareOn — All rights reserved</span>
          <span>Built on React · Node · Supabase</span>
        </div>
      </div>
    </footer>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <Architecture />
        <Voices />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
