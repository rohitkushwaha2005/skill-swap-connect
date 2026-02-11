import { Link } from "react-router-dom";
import { Star, MapPin, Clock, ArrowUpRight } from "lucide-react";
import SkillBadge from "./SkillBadge";
import type { DemoUser } from "@/data/demoUsers";
import { motion } from "framer-motion";

const UserCard = ({ user }: { user: DemoUser }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
  >
    <Link
      to={`/profile/${user.id}`}
      className="group block rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-elevated hover:-translate-y-0.5"
    >
      <div className="flex items-start gap-4">
        <img
          src={user.avatar}
          alt={user.name}
          className="h-14 w-14 rounded-full object-cover ring-2 ring-border"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-card-foreground truncate">
              {user.name}
            </h3>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground line-clamp-1">{user.bio}</p>

          <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-secondary text-secondary" />
              {user.rating}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {user.availability}
            </span>
            {user.location && (
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {user.location}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div>
          <span className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Teaches
          </span>
          <div className="flex flex-wrap gap-1.5">
            {user.teaches.map((s) => (
              <SkillBadge key={s} skill={s} variant="teach" />
            ))}
          </div>
        </div>
        <div>
          <span className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Wants to learn
          </span>
          <div className="flex flex-wrap gap-1.5">
            {user.wantsToLearn.map((s) => (
              <SkillBadge key={s} skill={s} variant="learn" />
            ))}
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);

export default UserCard;
