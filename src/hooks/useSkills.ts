import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export const useAllSkills = () =>
  useQuery({
    queryKey: ["skills"],
    queryFn: async () => {
      const { data, error } = await supabase.from("skills").select("*").order("name");
      if (error) throw error;
      return data;
    },
  });

export const useUserSkills = (userId?: string) =>
  useQuery({
    queryKey: ["user_skills", userId],
    queryFn: async () => {
      if (!userId) return [];
      const { data, error } = await supabase
        .from("user_skills")
        .select("*, skills(*)")
        .eq("user_id", userId);
      if (error) throw error;
      return data;
    },
    enabled: !!userId,
  });

export const useManageSkills = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const addSkill = useMutation({
    mutationFn: async ({
      skillId,
      type,
      proficiency,
    }: {
      skillId: string;
      type: "teach" | "learn";
      proficiency: "beginner" | "intermediate" | "advanced";
    }) => {
      if (!user) throw new Error("Not authenticated");
      const { error } = await supabase.from("user_skills").insert({
        user_id: user.id,
        skill_id: skillId,
        type,
        proficiency,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user_skills", user?.id] });
    },
  });

  const removeSkill = useMutation({
    mutationFn: async (userSkillId: string) => {
      const { error } = await supabase.from("user_skills").delete().eq("id", userSkillId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user_skills", user?.id] });
    },
  });

  const createAndAddSkill = useMutation({
    mutationFn: async ({
      name,
      category,
      type,
      proficiency,
    }: {
      name: string;
      category: string;
      type: "teach" | "learn";
      proficiency: "beginner" | "intermediate" | "advanced";
    }) => {
      if (!user) throw new Error("Not authenticated");
      // Try to find existing skill first
      let { data: existing } = await supabase
        .from("skills")
        .select("id")
        .ilike("name", name)
        .single();

      let skillId: string;
      if (existing) {
        skillId = existing.id;
      } else {
        const { data: newSkill, error: createError } = await supabase
          .from("skills")
          .insert({ name, category: category as any })
          .select("id")
          .single();
        if (createError) throw createError;
        skillId = newSkill.id;
      }

      const { error } = await supabase.from("user_skills").insert({
        user_id: user.id,
        skill_id: skillId,
        type,
        proficiency,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user_skills", user?.id] });
      queryClient.invalidateQueries({ queryKey: ["skills"] });
    },
  });

  return { addSkill, removeSkill, createAndAddSkill };
};
