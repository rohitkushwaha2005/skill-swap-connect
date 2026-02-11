import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Users, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import SkillBadge from "@/components/SkillBadge";

const Explore = () => {
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [availFilter, setAvailFilter] = useState("all");

  const { data: users = [], isLoading } = useQuery({
    queryKey: ["explore-users"],
    queryFn: async () => {
      const { data: profiles, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("onboarding_completed", true);
      if (error) throw error;

      // Get all user skills with skill names
      const userIds = profiles.map((p) => p.user_id);
      if (userIds.length === 0) return [];

      const { data: userSkills } = await supabase
        .from("user_skills")
        .select("*, skills(name)")
        .in("user_id", userIds);

      return profiles.map((p) => ({
        ...p,
        teachSkills: (userSkills || [])
          .filter((us) => us.user_id === p.user_id && us.type === "teach")
          .map((us) => (us.skills as any)?.name),
        learnSkills: (userSkills || [])
          .filter((us) => us.user_id === p.user_id && us.type === "learn")
          .map((us) => (us.skills as any)?.name),
      }));
    },
  });

  const filtered = useMemo(() => {
    return users.filter((u: any) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        u.full_name?.toLowerCase().includes(q) ||
        u.teachSkills?.some((s: string) => s?.toLowerCase().includes(q)) ||
        u.learnSkills?.some((s: string) => s?.toLowerCase().includes(q));
      const matchLevel = levelFilter === "all" || u.skill_level === levelFilter;
      const matchAvail = availFilter === "all" || u.availability === availFilter;
      return matchSearch && matchLevel && matchAvail;
    });
  }, [users, search, levelFilter, availFilter]);

  return (
    <div className="container py-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
            <Users className="h-5 w-5 text-accent-foreground" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">Explore Users</h1>
            <p className="text-sm text-muted-foreground">Find your perfect skill exchange partner</p>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }} className="mb-8 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search by name or skill..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 h-11" />
        </div>
        <Select value={levelFilter} onValueChange={setLevelFilter}>
          <SelectTrigger className="w-full sm:w-44 h-11"><SelectValue placeholder="Skill level" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="beginner">Beginner</SelectItem>
            <SelectItem value="intermediate">Intermediate</SelectItem>
            <SelectItem value="advanced">Advanced</SelectItem>
          </SelectContent>
        </Select>
        <Select value={availFilter} onValueChange={setAvailFilter}>
          <SelectTrigger className="w-full sm:w-44 h-11"><SelectValue placeholder="Availability" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Availability</SelectItem>
            <SelectItem value="weekdays">Weekdays</SelectItem>
            <SelectItem value="weekends">Weekends</SelectItem>
            <SelectItem value="flexible">Flexible</SelectItem>
          </SelectContent>
        </Select>
      </motion.div>

      <div className="mb-4 text-sm text-muted-foreground">
        {isLoading ? "Loading..." : `${filtered.length} user${filtered.length !== 1 ? "s" : ""} found`}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((u: any, i: number) => (
            <motion.div
              key={u.user_id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                to={`/profile/${u.user_id}`}
                className="group block rounded-2xl border border-border bg-card p-5 shadow-card hover-lift"
              >
                <div className="flex items-start gap-4">
                  <div className="relative">
                    {u.avatar_url ? (
                      <img src={u.avatar_url} alt={u.full_name} className="h-14 w-14 rounded-full object-cover ring-2 ring-border transition-all duration-300 group-hover:ring-primary/30" />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary ring-2 ring-border">
                        {u.full_name?.[0] || "?"}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base font-semibold text-card-foreground truncate">{u.full_name || "User"}</h3>
                    {u.bio && <p className="mt-0.5 text-sm text-muted-foreground line-clamp-1">{u.bio}</p>}
                    <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                      {u.skill_level && <span className="capitalize">{u.skill_level}</span>}
                      {u.availability && <span className="capitalize">{u.availability}</span>}
                      {u.location && <span>{u.location}</span>}
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-2.5">
                  {u.teachSkills?.length > 0 && (
                    <div>
                      <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Teaches</span>
                      <div className="flex flex-wrap gap-1.5">
                        {u.teachSkills.map((s: string) => <SkillBadge key={s} skill={s} variant="teach" />)}
                      </div>
                    </div>
                  )}
                  {u.learnSkills?.length > 0 && (
                    <div>
                      <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Wants to learn</span>
                      <div className="flex flex-wrap gap-1.5">
                        {u.learnSkills.map((s: string) => <SkillBadge key={s} skill={s} variant="learn" />)}
                      </div>
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center text-muted-foreground">
          <p className="text-lg">No users found matching your criteria.</p>
          <p className="mt-1 text-sm">Try adjusting your filters.</p>
        </motion.div>
      )}
    </div>
  );
};

export default Explore;
