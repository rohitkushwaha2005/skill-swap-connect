import { useParams, Link } from "react-router-dom";
import { demoUsers } from "@/data/demoUsers";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Clock, ArrowLeft, Award, MessageSquare, User } from "lucide-react";
import SkillBadge from "@/components/SkillBadge";
import { motion } from "framer-motion";

const Profile = () => {
  const { id } = useParams();
  const user = demoUsers.find((u) => u.id === id);

  if (!user) {
    return (
      <div className="container py-20 text-center">
        <p className="text-muted-foreground">User not found.</p>
        <Link to="/explore">
          <Button variant="outline" className="mt-4">Back to Explore</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container max-w-3xl py-12">
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <Link to="/explore" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-all duration-200 group">
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" /> Back to Explore
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="rounded-2xl border border-border bg-card shadow-card overflow-hidden"
      >
        {/* Header gradient bar */}
        <div className="h-24 bg-gradient-to-r from-primary/10 via-accent to-secondary/10" />
        
        <div className="px-6 pb-6 sm:px-8 sm:pb-8">
          <div className="flex flex-col items-center gap-5 -mt-12 sm:flex-row sm:items-end">
            <img
              src={user.avatar}
              alt={user.name}
              className="h-24 w-24 rounded-2xl object-cover ring-4 ring-card shadow-elevated"
            />
            <div className="flex-1 text-center sm:text-left sm:pb-1">
              <h1 className="font-display text-2xl font-bold text-card-foreground">{user.name}</h1>
              <p className="mt-1 text-muted-foreground">{user.bio}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground sm:justify-start">
            <span className="flex items-center gap-1.5 rounded-full bg-secondary/10 px-3 py-1">
              <Star className="h-4 w-4 fill-secondary text-secondary" />
              {user.rating} ({user.reviewCount} reviews)
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1">
              <Award className="h-4 w-4 text-primary" />
              {user.exchangeCount} exchanges
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {user.availability}
            </span>
            {user.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {user.location}
              </span>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-2 justify-center sm:justify-start">
            <Button size="sm" className="gap-1.5">
              <MessageSquare className="h-3.5 w-3.5" /> Send Request
            </Button>
            <Button size="sm" variant="outline">View Schedule</Button>
          </div>
        </div>
      </motion.div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl border border-border bg-card p-5 shadow-card"
        >
          <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Skills I Teach
          </h3>
          <div className="flex flex-wrap gap-2">
            {user.teaches.map((s) => (
              <SkillBadge key={s} skill={s} variant="teach" size="md" />
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-border bg-card p-5 shadow-card"
        >
          <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Skills I Want to Learn
          </h3>
          <div className="flex flex-wrap gap-2">
            {user.wantsToLearn.map((s) => (
              <SkillBadge key={s} skill={s} variant="learn" size="md" />
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-5 rounded-2xl border border-border bg-card p-5 shadow-card"
      >
        <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Details
        </h3>
        <div className="grid gap-4 text-sm sm:grid-cols-2">
          {[
            { label: "Skill Level", value: user.level },
            { label: "Availability", value: user.availability },
            { label: "Location", value: user.location || "Not specified" },
            { label: "Exchanges", value: `${user.exchangeCount} completed` },
          ].map((d) => (
            <div key={d.label} className="flex items-center justify-between rounded-lg bg-background p-3">
              <span className="text-muted-foreground">{d.label}</span>
              <span className="font-medium text-card-foreground">{d.value}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
