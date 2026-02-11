import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Globe, Heart, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  { icon: Heart, title: "Free Forever", desc: "No fees, no subscriptions, no hidden costs. Just knowledge flowing freely between people." },
  { icon: Globe, title: "Global Community", desc: "Connect with learners and teachers around the world. Geography is no barrier to learning." },
  { icon: TrendingUp, title: "Grow Faster", desc: "Teaching solidifies your skills while learning expands them. It's a win-win for growth." },
];

const WhySkillSwap = () => (
  <div className="flex flex-col">
    <section className="bg-gradient-hero py-24">
      <div className="container max-w-3xl text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
            Why SkillSwap?
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Traditional learning is expensive and one-directional. SkillSwap flips the model — everyone is both a teacher and a student.
          </p>
        </motion.div>
      </div>
    </section>

    <section className="py-24">
      <div className="container">
        <div className="mx-auto max-w-3xl space-y-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-5 rounded-xl border border-border bg-card p-6 shadow-card"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent">
                <b.icon className="h-6 w-6 text-accent-foreground" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-card-foreground">{b.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{b.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-border bg-primary py-16">
      <div className="container text-center">
        <h2 className="font-display text-2xl font-bold text-primary-foreground sm:text-3xl">
          Start exchanging skills today
        </h2>
        <Link to="/register">
          <Button size="lg" variant="secondary" className="mt-6 gap-2">
            Join SkillSwap <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  </div>
);

export default WhySkillSwap;
