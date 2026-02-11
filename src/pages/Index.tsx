import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Repeat, MessageSquare, Star, Zap, Shield, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-illustration.png";
import UserCard from "@/components/UserCard";
import { demoUsers } from "@/data/demoUsers";

const stagger = {
  animate: {
    transition: { staggerChildren: 0.08 },
  },
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
};

const features = [
  { icon: Repeat, title: "Skill-for-Skill", desc: "Trade knowledge instead of money. Everyone has something valuable to teach." },
  { icon: Sparkles, title: "Smart Matching", desc: "AI-powered matching finds your perfect skill exchange partners instantly." },
  { icon: MessageSquare, title: "Built-in Chat", desc: "Connect with matched users through real-time messaging and video calls." },
  { icon: Shield, title: "Trust & Reviews", desc: "Verified profiles, ratings and reviews ensure quality skill exchanges." },
];

const steps = [
  { num: "01", title: "List Your Skills", desc: "Tell us what you can teach and what you want to learn." },
  { num: "02", title: "Get Matched", desc: "Our algorithm finds people whose skills complement yours perfectly." },
  { num: "03", title: "Start Exchanging", desc: "Connect, chat, and learn from each other. It's that simple." },
];

const Index = () => {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(172_50%_36%/0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(36_80%_56%/0.04),transparent_50%)]" />
        
        <div className="container relative grid min-h-[88vh] items-center gap-12 py-20 lg:grid-cols-2">
          <motion.div
            initial="initial"
            animate="animate"
            variants={stagger}
            className="space-y-7"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-accent-foreground ring-1 ring-primary/10">
                <Zap className="h-3.5 w-3.5 text-primary" /> Exchange skills, not money
              </span>
            </motion.div>
            
            <motion.h1
              variants={fadeUp}
              className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Learn anything.{" "}
              <span className="text-gradient-primary">Teach anything.</span>
            </motion.h1>
            
            <motion.p
              variants={fadeUp}
              className="max-w-lg text-lg leading-relaxed text-muted-foreground"
            >
              SkillSwap connects people who want to learn with people who love to teach. No fees, no subscriptions — just pure knowledge exchange.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-1">
              <Link to="/register">
                <Button size="lg" className="gap-2 text-base">
                  Get Started Free <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/explore">
                <Button size="lg" variant="outline" className="text-base">
                  Explore Skills
                </Button>
              </Link>
            </motion.div>
            
            <motion.div variants={fadeUp} className="flex items-center gap-6 pt-2">
              <div className="flex -space-x-2">
                {demoUsers.slice(0, 4).map((u) => (
                  <img
                    key={u.id}
                    src={u.avatar}
                    alt={u.name}
                    className="h-8 w-8 rounded-full border-2 border-background object-cover"
                  />
                ))}
              </div>
              <div className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">5,000+</span> active learners
                <span className="mx-2 text-border">|</span>
                <Star className="mb-0.5 inline h-3.5 w-3.5 fill-secondary text-secondary" /> 4.8 rating
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative hidden lg:block"
          >
            <div className="absolute -inset-4 rounded-3xl bg-primary/5 blur-2xl" />
            <img
              src={heroImage}
              alt="SkillSwap - connect and exchange skills"
              className="relative w-full rounded-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-28">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">Features</span>
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              Everything you need to exchange skills
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Built for learners and teachers who believe knowledge should flow freely.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="group rounded-2xl border border-border bg-card p-6 shadow-card hover-lift cursor-default"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent transition-colors duration-300 group-hover:bg-primary/10">
                  <f.icon className="h-5 w-5 text-accent-foreground transition-colors duration-300 group-hover:text-primary" />
                </div>
                <h3 className="font-display text-base font-semibold text-card-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-border bg-muted/30 py-28">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">How it works</span>
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              Three steps to start learning
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Get started in minutes. No complexity, no hassle.
            </p>
          </motion.div>

          <div className="grid gap-10 md:grid-cols-3">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative text-center"
              >
                <span className="font-display text-6xl font-bold text-primary/10">{s.num}</span>
                <h3 className="mt-1 font-display text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                {i < steps.length - 1 && (
                  <div className="absolute right-0 top-8 hidden h-px w-12 bg-border md:block translate-x-full" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Users */}
      <section className="py-28">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">Community</span>
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              Meet our community
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Talented people ready to exchange skills with you.
            </p>
          </motion.div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {demoUsers.slice(0, 3).map((user, i) => (
              <UserCard key={user.id} user={user} index={i} />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Link to="/explore">
              <Button variant="outline" size="lg" className="gap-2">
                View all users <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(0_0%_100%/0.08),transparent_60%)]" />
        <div className="container relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
              Ready to start swapping?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base text-primary-foreground/80">
              Join thousands of learners and teachers. Your next skill is one swap away.
            </p>
            <Link to="/register">
              <Button
                size="lg"
                variant="secondary"
                className="mt-8 gap-2 text-base"
              >
                Create Free Account <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
