import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Globe, Heart, TrendingUp, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  { icon: Heart, title: "Free Forever", desc: "No fees, no subscriptions, no hidden costs. Just knowledge flowing freely between people who care about growth." },
  { icon: Globe, title: "Global Community", desc: "Connect with learners and teachers around the world. Geography is no barrier when passion for learning connects you." },
  { icon: TrendingUp, title: "Grow Faster", desc: "Teaching solidifies your existing skills while learning expands your horizons. It's a win-win for personal growth." },
];

const stats = [
  { value: "5,000+", label: "Active users" },
  { value: "12,000+", label: "Skills exchanged" },
  { value: "4.8★", label: "Average rating" },
  { value: "50+", label: "Skill categories" },
];

const WhySkillSwap = () => (
  <div className="flex flex-col">
    <section className="relative overflow-hidden bg-gradient-hero py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(172_50%_36%/0.06),transparent_60%)]" />
      <div className="container relative max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">Why SkillSwap</span>
          <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
            The smarter way to learn
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Traditional learning is expensive and one-directional. SkillSwap flips the model — everyone is both a teacher and a student.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Stats */}
    <section className="border-b border-border py-12">
      <div className="container">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center"
            >
              <div className="font-display text-2xl font-bold text-foreground sm:text-3xl">{s.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-28">
      <div className="container">
        <div className="mx-auto max-w-3xl space-y-5">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group flex gap-5 rounded-2xl border border-border bg-card p-6 shadow-card hover-lift"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent transition-colors duration-300 group-hover:bg-primary/10">
                <b.icon className="h-6 w-6 text-accent-foreground transition-colors duration-300 group-hover:text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-card-foreground">{b.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="relative overflow-hidden bg-primary py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(0_0%_100%/0.08),transparent_60%)]" />
      <div className="container relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-2xl font-bold text-primary-foreground sm:text-3xl">
            Start exchanging skills today
          </h2>
          <p className="mx-auto mt-3 max-w-md text-primary-foreground/80">
            Join a growing community of learners and teachers.
          </p>
          <Link to="/register">
            <Button size="lg" variant="secondary" className="mt-8 gap-2">
              Join SkillSwap <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  </div>
);

export default WhySkillSwap;
