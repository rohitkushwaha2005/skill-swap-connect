import { useParams, Link, useNavigate } from "react-router-dom";
import { useProfileById } from "@/hooks/useProfile";
import { useUserSkills } from "@/hooks/useSkills";
import { useReviewsForUser } from "@/hooks/useReviews";
import { useManageRequests } from "@/hooks/useRequests";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Star, MapPin, Clock, ArrowLeft, Award, MessageSquare, Loader2 } from "lucide-react";
import SkillBadge from "@/components/SkillBadge";
import { motion } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const Profile = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { data: profile, isLoading } = useProfileById(id);
  const { data: userSkills = [] } = useUserSkills(id);
  const { data: reviews = [] } = useReviewsForUser(id);
  const { sendRequest } = useManageRequests();
  const [requestMsg, setRequestMsg] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const teachSkills = userSkills.filter((s: any) => s.type === "teach");
  const learnSkills = userSkills.filter((s: any) => s.type === "learn");
  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum: number, r: any) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  const isOwnProfile = user?.id === id;

  const handleSendRequest = async () => {
    if (!id) return;
    try {
      await sendRequest.mutateAsync({ receiverId: id, message: requestMsg });
      toast.success("Request sent!");
      setDialogOpen(false);
      setRequestMsg("");
    } catch (err: any) {
      if (err.message?.includes("duplicate")) toast.error("Request already sent");
      else toast.error(err.message);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container py-20 text-center">
        <p className="text-muted-foreground">User not found.</p>
        <Link to="/explore"><Button variant="outline" className="mt-4">Back to Explore</Button></Link>
      </div>
    );
  }

  return (
    <div className="container max-w-3xl py-12">
      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
        <Link to="/explore" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-all duration-200 group">
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" /> Back to Explore
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-border bg-card shadow-card overflow-hidden"
      >
        <div className="h-24 bg-gradient-to-r from-primary/10 via-accent to-secondary/10" />
        <div className="px-6 pb-6 sm:px-8 sm:pb-8">
          <div className="flex flex-col items-center gap-5 -mt-12 sm:flex-row sm:items-end">
            {profile.avatar_url ? (
              <img src={profile.avatar_url} alt={profile.full_name || ""} className="h-24 w-24 rounded-2xl object-cover ring-4 ring-card shadow-elevated" />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-primary/10 ring-4 ring-card text-3xl font-bold text-primary shadow-elevated">
                {profile.full_name?.[0] || "?"}
              </div>
            )}
            <div className="flex-1 text-center sm:text-left sm:pb-1">
              <h1 className="font-display text-2xl font-bold text-card-foreground">{profile.full_name || "User"}</h1>
              {profile.bio && <p className="mt-1 text-muted-foreground">{profile.bio}</p>}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground sm:justify-start">
            {avgRating && (
              <span className="flex items-center gap-1.5 rounded-full bg-secondary/10 px-3 py-1">
                <Star className="h-4 w-4 fill-secondary text-secondary" />
                {avgRating} ({reviews.length} reviews)
              </span>
            )}
            {profile.skill_level && (
              <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1">
                <Award className="h-4 w-4 text-primary" />
                {profile.skill_level}
              </span>
            )}
            {profile.availability && (
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> {profile.availability}
              </span>
            )}
            {profile.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {profile.location}
              </span>
            )}
          </div>

          {!isOwnProfile && user && (
            <div className="mt-5 flex flex-wrap gap-2 justify-center sm:justify-start">
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="gap-1.5">
                    <MessageSquare className="h-3.5 w-3.5" /> Send Request
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Send Exchange Request</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Textarea
                      placeholder="Add a personalized message (optional)"
                      value={requestMsg}
                      onChange={(e) => setRequestMsg(e.target.value)}
                      maxLength={500}
                    />
                    <Button onClick={handleSendRequest} className="w-full" disabled={sendRequest.isPending}>
                      Send Request
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          )}
        </div>
      </motion.div>

      {/* Skills */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="rounded-2xl border border-border bg-card p-5 shadow-card">
          <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Skills I Teach</h3>
          <div className="flex flex-wrap gap-2">
            {teachSkills.length > 0 ? teachSkills.map((s: any) => (
              <SkillBadge key={s.id} skill={(s.skills as any)?.name} variant="teach" size="md" />
            )) : <p className="text-sm text-muted-foreground">No skills listed yet</p>}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-border bg-card p-5 shadow-card">
          <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Skills I Want to Learn</h3>
          <div className="flex flex-wrap gap-2">
            {learnSkills.length > 0 ? learnSkills.map((s: any) => (
              <SkillBadge key={s.id} skill={(s.skills as any)?.name} variant="learn" size="md" />
            )) : <p className="text-sm text-muted-foreground">No skills listed yet</p>}
          </div>
        </motion.div>
      </div>

      {/* Reviews */}
      {reviews.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-5 rounded-2xl border border-border bg-card p-5 shadow-card">
          <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Reviews ({reviews.length})
          </h3>
          <div className="space-y-4">
            {reviews.map((review: any) => (
              <div key={review.id} className="rounded-lg bg-background p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-card-foreground">
                    {(review.reviewer as any)?.full_name || "Anonymous"}
                  </span>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${i < review.rating ? "fill-secondary text-secondary" : "text-muted"}`}
                      />
                    ))}
                  </div>
                </div>
                {review.comment && <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>}
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Details */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-5 rounded-2xl border border-border bg-card p-5 shadow-card">
        <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Details</h3>
        <div className="grid gap-4 text-sm sm:grid-cols-2">
          {[
            { label: "Skill Level", value: profile.skill_level || "Not set" },
            { label: "Availability", value: profile.availability || "Not set" },
            { label: "Location", value: profile.location || "Not specified" },
            { label: "Member since", value: new Date(profile.created_at).toLocaleDateString() },
          ].map((d) => (
            <div key={d.label} className="flex items-center justify-between rounded-lg bg-background p-3">
              <span className="text-muted-foreground">{d.label}</span>
              <span className="font-medium capitalize text-card-foreground">{d.value}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
