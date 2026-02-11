import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export const useRequests = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["requests", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("requests")
        .select("*")
        .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
        .order("created_at", { ascending: false });
      if (error) throw error;

      // Fetch profiles for senders and receivers
      const userIds = [...new Set(data.flatMap((r) => [r.sender_id, r.receiver_id]))];
      const { data: profiles } = await supabase
        .from("profiles")
        .select("*")
        .in("user_id", userIds);

      const profileMap = new Map((profiles || []).map((p) => [p.user_id, p]));

      return data.map((r) => ({
        ...r,
        sender: profileMap.get(r.sender_id) || null,
        receiver: profileMap.get(r.receiver_id) || null,
      }));
    },
    enabled: !!user,
  });
};

export const useManageRequests = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const sendRequest = useMutation({
    mutationFn: async ({ receiverId, message }: { receiverId: string; message?: string }) => {
      if (!user) throw new Error("Not authenticated");
      const { error } = await supabase.from("requests").insert({
        sender_id: user.id,
        receiver_id: receiverId,
        message,
      });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["requests"] }),
  });

  const updateRequest = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: "accepted" | "rejected" | "cancelled" }) => {
      const { error } = await supabase.from("requests").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["requests"] }),
  });

  return { sendRequest, updateRequest };
};
