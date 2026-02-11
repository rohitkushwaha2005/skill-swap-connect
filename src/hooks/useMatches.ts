import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export interface MatchResult {
  userId: string;
  fullName: string;
  avatarUrl: string | null;
  bio: string | null;
  skillLevel: string | null;
  availability: string | null;
  location: string | null;
  score: number;
  matchingTeachSkills: string[];
  matchingLearnSkills: string[];
}

export const useMatches = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["matches", user?.id],
    queryFn: async (): Promise<MatchResult[]> => {
      if (!user) return [];

      // Get current user's skills
      const { data: mySkills } = await supabase
        .from("user_skills")
        .select("*, skills(name)")
        .eq("user_id", user.id);

      if (!mySkills || mySkills.length === 0) return [];

      const myTeachSkillIds = mySkills.filter((s) => s.type === "teach").map((s) => s.skill_id);
      const myLearnSkillIds = mySkills.filter((s) => s.type === "learn").map((s) => s.skill_id);
      const myTeachNames = mySkills.filter((s) => s.type === "teach").map((s) => (s.skills as any)?.name);
      const myLearnNames = mySkills.filter((s) => s.type === "learn").map((s) => (s.skills as any)?.name);

      // Get all other users with their skills
      const { data: allUserSkills } = await supabase
        .from("user_skills")
        .select("*, skills(name)")
        .neq("user_id", user.id);

      if (!allUserSkills) return [];

      // Group by user
      const userSkillMap = new Map<string, typeof allUserSkills>();
      allUserSkills.forEach((us) => {
        const arr = userSkillMap.get(us.user_id) || [];
        arr.push(us);
        userSkillMap.set(us.user_id, arr);
      });

      // Get profiles
      const userIds = Array.from(userSkillMap.keys());
      if (userIds.length === 0) return [];

      const { data: profiles } = await supabase
        .from("profiles")
        .select("*")
        .in("user_id", userIds)
        .eq("onboarding_completed", true);

      if (!profiles) return [];

      const profileMap = new Map(profiles.map((p) => [p.user_id, p]));

      // Calculate scores
      const results: MatchResult[] = [];
      userSkillMap.forEach((skills, userId) => {
        const profile = profileMap.get(userId);
        if (!profile) return;

        const theirTeachIds = skills.filter((s) => s.type === "teach").map((s) => s.skill_id);
        const theirLearnIds = skills.filter((s) => s.type === "learn").map((s) => s.skill_id);
        const theirTeachNames = skills.filter((s) => s.type === "teach").map((s) => (s.skills as any)?.name);
        const theirLearnNames = skills.filter((s) => s.type === "learn").map((s) => (s.skills as any)?.name);

        // They teach what I want to learn
        const teachOverlap = theirTeachIds.filter((id) => myLearnSkillIds.includes(id));
        // They want to learn what I teach
        const learnOverlap = theirLearnIds.filter((id) => myTeachSkillIds.includes(id));

        if (teachOverlap.length === 0 && learnOverlap.length === 0) return;

        const maxPossible = Math.max(myLearnSkillIds.length + myTeachSkillIds.length, 1);
        const score = Math.round(((teachOverlap.length + learnOverlap.length) / maxPossible) * 100);

        const matchingTeach = theirTeachNames.filter((n: string) => myLearnNames.includes(n));
        const matchingLearn = theirLearnNames.filter((n: string) => myTeachNames.includes(n));

        results.push({
          userId,
          fullName: profile.full_name || "User",
          avatarUrl: profile.avatar_url,
          bio: profile.bio,
          skillLevel: profile.skill_level,
          availability: profile.availability,
          location: profile.location,
          score,
          matchingTeachSkills: matchingTeach,
          matchingLearnSkills: matchingLearn,
        });
      });

      return results.sort((a, b) => b.score - a.score);
    },
    enabled: !!user,
  });
};
