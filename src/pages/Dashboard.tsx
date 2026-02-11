import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useProfile } from "@/hooks/useProfile";
import { useUserSkills } from "@/hooks/useSkills";
import { useMatches, MatchResult } from "@/hooks/useMatches";
import { useRequests } from "@/hooks/useRequests";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Sparkles, MessageSquare, Users, CheckCircle, Clock, ArrowRight,
  Star, MapPin, Percent
} from "lucide-react";
import SkillBadge from "@/components/SkillBadge";

const Dashboard = () => {
  const { user } = useAuth();
  const { profile } = useProfile();
  const { data: userSkills = [] } = useUserSkills(user?.id);
  const { data: matches = [] } = useMatches();
  const { data: requests = [] } = useRequests();

  const pendingRequests = requests.filter(
    (r: any) => r.status === "pending" && r.receiver_id === user?.id
  );
  const approvedExchanges = requests.filter((r: any) => r.status === "accepted");
  const teachSkills = userSkills.filter((s: any) => s.type === "teach");
  const learnSkills = userSkills.filter((s: any) => s.type === "learn");

  // Profile completion
  const fields = [profile?.bio, profile?.skill_level, profile?.availability, profile?.avatar_url];
  const completion = Math.round(
    ((fields.filter(Boolean).length + (teachSkills.length > 0 ? 1 : 0) + (learnSkills.length > 0 ? 1 : 0)) /
      (fields.length + 2)) * 100
  );

  return (
    <div className="container py-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Welcome back, {profile?.full_name || "there"} 👋
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Here's what's happening on your SkillSwap profile
        </p>
      </motion.div>

      {/* Stats */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Percent, label: "Profile", value: `${completion}%`, color: "primary" },
          { icon: Sparkles, label: "Top Matches", value: matches.length, color: "primary" },
          { icon: Clock, label: "Pending", value: pendingRequests.length, color: "secondary" },
          { icon: CheckCircle, label: "Exchanges", value: approvedExchanges.length, color: "primary" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-border bg-card p-4 shadow-card"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <stat.icon className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Matches */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" /> Best Matches For You
            </h2>
          </div>
          {matches.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {(matches as MatchResult[]).slice(0, 4).map((match, i) => (
                <motion.div
                  key={match.userId}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    to={`/profile/${match.userId}`}
                    className="block rounded-xl border border-border bg-card p-4 shadow-card hover-lift"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                        {match.avatarUrl ? (
                          <img src={match.avatarUrl} alt="" className="h-10 w-10 rounded-full object-cover" />
                        ) : (
                          match.fullName[0]
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-card-foreground truncate">{match.fullName}</h3>
                          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                            {match.score}%
                          </span>
                        </div>
                        {match.matchingTeachSkills.length > 0 && (
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {match.matchingTeachSkills.map((s) => (
                              <SkillBadge key={s} skill={s} variant="teach" />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
              <Sparkles className="mx-auto mb-2 h-8 w-8 text-muted-foreground/50" />
              <p>No matches yet. Add more skills to find matches!</p>
            </div>
          )}

          {/* Pending Requests */}
          <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2 mt-6">
            <Clock className="h-5 w-5 text-secondary" /> Pending Requests
          </h2>
          {pendingRequests.length > 0 ? (
            <div className="space-y-2">
              {pendingRequests.slice(0, 3).map((req: any) => (
                <div key={req.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4 shadow-card">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">
                      {req.sender?.full_name || "Someone"} wants to exchange skills
                    </p>
                    {req.message && <p className="mt-0.5 text-xs text-muted-foreground">{req.message}</p>}
                  </div>
                  <Link to="/requests">
                    <Button size="sm" variant="outline">View</Button>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No pending requests</p>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-4 shadow-card">
            <h3 className="mb-3 font-display text-sm font-semibold text-card-foreground">Quick Actions</h3>
            <div className="space-y-2">
              <Link to="/explore" className="block">
                <Button variant="outline" className="w-full justify-start gap-2" size="sm">
                  <Users className="h-4 w-4" /> Explore Users
                </Button>
              </Link>
              <Link to="/chat" className="block">
                <Button variant="outline" className="w-full justify-start gap-2" size="sm">
                  <MessageSquare className="h-4 w-4" /> Open Chat
                </Button>
              </Link>
              <Link to="/requests" className="block">
                <Button variant="outline" className="w-full justify-start gap-2" size="sm">
                  <Clock className="h-4 w-4" /> View Requests
                </Button>
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-4 shadow-card">
            <h3 className="mb-3 font-display text-sm font-semibold text-card-foreground">My Skills</h3>
            {teachSkills.length > 0 && (
              <div className="mb-3">
                <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Teaching</span>
                <div className="flex flex-wrap gap-1.5">
                  {teachSkills.map((s: any) => (
                    <SkillBadge key={s.id} skill={(s.skills as any)?.name} variant="teach" />
                  ))}
                </div>
              </div>
            )}
            {learnSkills.length > 0 && (
              <div>
                <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Learning</span>
                <div className="flex flex-wrap gap-1.5">
                  {learnSkills.map((s: any) => (
                    <SkillBadge key={s.id} skill={(s.skills as any)?.name} variant="learn" />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
