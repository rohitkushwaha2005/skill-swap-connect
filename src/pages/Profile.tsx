import { useParams, Link } from "react-router-dom";
import { demoUsers } from "@/data/demoUsers";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Clock, ArrowLeft, Award, MessageSquare } from "lucide-react";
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
      <Link to="/explore" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Explore
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-card p-6 shadow-card sm:p-8"
      >
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          <img
            src={user.avatar}
            alt={user.name}
            className="h-24 w-24 rounded-full object-cover ring-4 ring-border"
          />
          <div className="flex-1 text-center sm:text-left">
            <h1 className="font-display text-2xl font-bold text-card-foreground">{user.name}</h1>
            <p className="mt-1 text-muted-foreground">{user.bio}</p>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground sm:justify-start">
              <span className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-secondary text-secondary" />
                {user.rating} ({user.reviewCount} reviews)
              </span>
              <span className="flex items-center gap-1">
                <Award className="h-4 w-4 text-primary" />
                {user.exchangeCount} exchanges
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {user.availability}
              </span>
              {user.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {user.location}
                </span>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2 justify-center sm:justify-start">
              <Button size="sm" className="gap-1.5">
                <MessageSquare className="h-3.5 w-3.5" /> Send Request
              </Button>
              <Button size="sm" variant="outline">View Schedule</Button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-background p-5">
            <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Skills I Teach
            </h3>
            <div className="flex flex-wrap gap-2">
              {user.teaches.map((s) => (
                <SkillBadge key={s} skill={s} variant="teach" size="md" />
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-border bg-background p-5">
            <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Skills I Want to Learn
            </h3>
            <div className="flex flex-wrap gap-2">
              {user.wantsToLearn.map((s) => (
                <SkillBadge key={s} skill={s} variant="learn" size="md" />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-border bg-background p-5">
          <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Details
          </h3>
          <div className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <span className="text-muted-foreground">Skill Level:</span>{" "}
              <span className="font-medium text-card-foreground">{user.level}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Availability:</span>{" "}
              <span className="font-medium text-card-foreground">{user.availability}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Location:</span>{" "}
              <span className="font-medium text-card-foreground">{user.location || "Not specified"}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Exchanges:</span>{" "}
              <span className="font-medium text-card-foreground">{user.exchangeCount} completed</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
