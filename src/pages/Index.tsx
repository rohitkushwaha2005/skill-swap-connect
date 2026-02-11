import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Repeat, MessageSquare, Star, Zap, Shield } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-illustration.png";
import UserCard from "@/components/UserCard";
import { demoUsers } from "@/data/demoUsers";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const features = [
  { icon: Repeat, title: "Skill-for-Skill", desc: "Trade knowledge instead of money. Everyone has something to teach." },
  { icon: Zap, title: "Smart Matching", desc: "Our AI matches you with the perfect skill exchange partners." },
  { icon: MessageSquare, title: "Built-in Chat", desc: "Connect instantly with matched users through real-time messaging." },
  { icon: Shield, title: "Trust & Reviews", desc: "Verified profiles, ratings and reviews ensure quality exchanges." },
];

const steps = [
  { num: "01", title: "List Your Skills", desc: "Tell us what you can teach and what you want to learn." },
  { num: "02", title: "Get Matched", desc: "Our algorithm finds people whose skills complement yours." },
  { num: "03", title: "Start Exchanging", desc: "Connect, chat, and learn from each other. It's that simple." },
];

const Index = () => {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="container grid min-h-[85vh] items-center gap-12 py-20 lg:grid-cols-2">
          <motion.div {...fadeUp} className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
              <Zap className="h-3.5 w-3.5" /> Exchange skills, not money
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Learn anything.{" "}
              <span className="text-gradient-primary">Teach anything.</span>
            </h1>
            <p className="max-w-lg text-lg text-muted-foreground">
              SkillSwap connects people who want to learn with people who love to teach. No fees, no subscriptions — just pure knowledge exchange.
            </p>
            <div className="flex flex-wrap gap-3">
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
            </div>
            <div className="flex items-center gap-6 pt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-primary" /> 5,000+ users
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-secondary text-secondary" /> 4.8 avg rating
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <img
              src={heroImage}
              alt="SkillSwap - connect and exchange skills"
              className="w-full rounded-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="container">
          <motion.div {...fadeUp} className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              Everything you need to exchange skills
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Built for learners and teachers who believe knowledge should flow freely.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-elevated"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                  <f.icon className="h-5 w-5 text-accent-foreground" />
                </div>
                <h3 className="font-display text-base font-semibold text-card-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-border bg-muted/30 py-24">
        <div className="container">
          <motion.div {...fadeUp} className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Three simple steps to start learning something new today.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <span className="font-display text-5xl font-bold text-primary/20">{s.num}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Users */}
      <section className="py-24">
        <div className="container">
          <motion.div {...fadeUp} className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              Meet our community
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Talented people ready to exchange skills with you.
            </p>
          </motion.div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {demoUsers.slice(0, 3).map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/explore">
              <Button variant="outline" size="lg" className="gap-2">
                View all users <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-primary py-20">
        <div className="container text-center">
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
        </div>
      </section>
    </div>
  );
};

export default Index;
