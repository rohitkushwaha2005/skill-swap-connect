import { useAuth } from "@/contexts/AuthContext";
import { useRequests, useManageRequests } from "@/hooks/useRequests";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Check, X, Clock, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";

const Requests = () => {
  const { user } = useAuth();
  const { data: requests = [], isLoading } = useRequests();
  const { updateRequest } = useManageRequests();

  const pending = requests.filter((r: any) => r.status === "pending");
  const accepted = requests.filter((r: any) => r.status === "accepted");
  const rejected = requests.filter((r: any) => r.status === "rejected");

  const handleAction = async (id: string, status: "accepted" | "rejected" | "cancelled") => {
    try {
      await updateRequest.mutateAsync({ id, status });
      toast.success(`Request ${status}`);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const RequestCard = ({ req }: { req: any }) => {
    const isSender = req.sender_id === user?.id;
    const other = isSender ? req.receiver : req.sender;
    const isPending = req.status === "pending";

    return (
      <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4 shadow-card">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
            {other?.full_name?.[0] || "?"}
          </div>
          <div>
            <Link to={`/profile/${isSender ? req.receiver_id : req.sender_id}`} className="text-sm font-semibold text-card-foreground hover:underline">
              {other?.full_name || "User"}
            </Link>
            <p className="text-xs text-muted-foreground">
              {isSender ? "You sent a request" : "Sent you a request"}
            </p>
            {req.message && <p className="mt-1 text-xs text-muted-foreground italic">"{req.message}"</p>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isPending && !isSender && (
            <>
              <Button size="sm" onClick={() => handleAction(req.id, "accepted")} className="gap-1" disabled={updateRequest.isPending}>
                <Check className="h-3.5 w-3.5" /> Accept
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleAction(req.id, "rejected")} disabled={updateRequest.isPending}>
                <X className="h-3.5 w-3.5" />
              </Button>
            </>
          )}
          {isPending && isSender && (
            <Button size="sm" variant="outline" onClick={() => handleAction(req.id, "cancelled")} disabled={updateRequest.isPending}>
              Cancel
            </Button>
          )}
          {req.status === "accepted" && (
            <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
              <CheckCircle className="h-3 w-3" /> Accepted
            </span>
          )}
          {req.status === "rejected" && (
            <span className="flex items-center gap-1 rounded-full bg-destructive/10 px-2.5 py-1 text-xs font-medium text-destructive">
              <XCircle className="h-3 w-3" /> Rejected
            </span>
          )}
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container max-w-2xl py-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-foreground">Requests</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage your skill exchange requests</p>
      </motion.div>

      <Tabs defaultValue="pending" className="mt-6">
        <TabsList>
          <TabsTrigger value="pending" className="gap-1.5">
            <Clock className="h-3.5 w-3.5" /> Pending ({pending.length})
          </TabsTrigger>
          <TabsTrigger value="accepted" className="gap-1.5">
            <CheckCircle className="h-3.5 w-3.5" /> Approved ({accepted.length})
          </TabsTrigger>
          <TabsTrigger value="rejected" className="gap-1.5">
            <XCircle className="h-3.5 w-3.5" /> Rejected ({rejected.length})
          </TabsTrigger>
        </TabsList>
        {["pending", "accepted", "rejected"].map((tab) => {
          const items = tab === "pending" ? pending : tab === "accepted" ? accepted : rejected;
          return (
            <TabsContent key={tab} value={tab} className="mt-4 space-y-3">
              {items.length > 0 ? (
                items.map((req: any) => <RequestCard key={req.id} req={req} />)
              ) : (
                <p className="py-8 text-center text-sm text-muted-foreground">No {tab} requests</p>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
};

export default Requests;
