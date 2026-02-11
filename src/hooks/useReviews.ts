import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export const useReviewsForUser = (userId?: string) =>
  useQuery({
    queryKey: ["reviews", userId],
    queryFn: async () => {
      if (!userId) return [];
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .eq("reviewed_id", userId)
        .order("created_at", { ascending: false });
      if (error) throw error;

      // Fetch reviewer profiles
      const reviewerIds = [...new Set(data.map((r) => r.reviewer_id))];
      const { data: profiles } = await supabase
        .from("profiles")
        .select("full_name, avatar_url, user_id")
        .in("user_id", reviewerIds);

      const profileMap = new Map((profiles || []).map((p) => [p.user_id, p]));

      return data.map((r) => ({
        ...r,
        reviewer: profileMap.get(r.reviewer_id) || null,
      }));
    },
    enabled: !!userId,
  });

export const useCreateReview = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      reviewedId,
      rating,
      comment,
      requestId,
    }: {
      reviewedId: string;
      rating: number;
      comment?: string;
      requestId?: string;
    }) => {
      if (!user) throw new Error("Not authenticated");
      const { error } = await supabase.from("reviews").insert({
        reviewer_id: user.id,
        reviewed_id: reviewedId,
        rating,
        comment,
        request_id: requestId,
      });
      if (error) throw error;
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["reviews", vars.reviewedId] });
    },
  });
};
