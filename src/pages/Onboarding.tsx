import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useProfile } from "@/hooks/useProfile";
import { useAllSkills, useUserSkills, useManageSkills } from "@/hooks/useSkills";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, Plus, X, User, BookOpen, GraduationCap, Sparkles } from "lucide-react";
import { toast } from "sonner";
import SkillBadge from "@/components/SkillBadge";

const steps = [
  { icon: User, label: "Profile" },
  { icon: BookOpen, label: "I Teach" },
  { icon: GraduationCap, label: "I Learn" },
  { icon: Sparkles, label: "Review" },
];

const Onboarding = () => {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { profile, updateProfile } = useProfile();
  const { data: allSkills = [] } = useAllSkills();
  const { data: userSkills = [] } = useUserSkills(user?.id);
  const { addSkill, removeSkill, createAndAddSkill } = useManageSkills();

  const [bio, setBio] = useState(profile?.bio || "");
  const [skillLevel, setSkillLevel] = useState(profile?.skill_level || "beginner");
  const [availability, setAvailability] = useState(profile?.availability || "flexible");
  const [location, setLocation] = useState(profile?.location || "");
  const [customSkill, setCustomSkill] = useState("");
  const [customCategory, setCustomCategory] = useState("other");
  const [selectedProficiency, setSelectedProficiency] = useState<"beginner" | "intermediate" | "advanced">("intermediate");

  const teachSkills = userSkills.filter((s: any) => s.type === "teach");
  const learnSkills = userSkills.filter((s: any) => s.type === "learn");

  const handleSaveProfile = async () => {
    try {
      await updateProfile.mutateAsync({ bio, skill_level: skillLevel, availability, location });
      setStep(1);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleAddSkill = async (skillId: string, type: "teach" | "learn") => {
    try {
      await addSkill.mutateAsync({ skillId, type, proficiency: selectedProficiency });
    } catch (err: any) {
      if (err.message?.includes("duplicate")) toast.error("Skill already added");
      else toast.error(err.message);
    }
  };

  const handleAddCustomSkill = async (type: "teach" | "learn") => {
    if (!customSkill.trim()) return;
    try {
      await createAndAddSkill.mutateAsync({
        name: customSkill.trim(),
        category: customCategory,
        type,
        proficiency: selectedProficiency,
      });
      setCustomSkill("");
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleComplete = async () => {
    try {
      await updateProfile.mutateAsync({ onboarding_completed: true });
      toast.success("Profile complete! Welcome to SkillSwap!");
      navigate("/dashboard");
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const categories = [...new Set(allSkills.map((s: any) => s.category))];
  const currentTypeSkills = step === 1 ? teachSkills : learnSkills;
  const currentType = step === 1 ? "teach" : "learn";

  const addedSkillIds = userSkills
    .filter((s: any) => s.type === currentType)
    .map((s: any) => s.skill_id);

  return (
    <div className="flex min-h-[85vh] items-center justify-center py-8">
      <div className="mx-auto w-full max-w-xl px-4">
        {/* Progress */}
        <div className="mb-8 flex items-center justify-center gap-2">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition-all ${
                  i <= step
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {i < step ? <Check className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
              </div>
              {i < steps.length - 1 && (
                <div className={`h-0.5 w-8 rounded-full transition-all ${i < step ? "bg-primary" : "bg-muted"}`} />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-elevated sm:p-8"
          >
            {/* Step 0: Profile */}
            {step === 0 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-card-foreground">Complete Your Profile</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Tell us a bit about yourself</p>
                </div>
                <div className="space-y-2">
                  <Label>Bio</Label>
                  <Textarea
                    placeholder="I'm passionate about..."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="min-h-[80px]"
                    maxLength={500}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Skill Level</Label>
                    <Select value={skillLevel} onValueChange={setSkillLevel}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Availability</Label>
                    <Select value={availability} onValueChange={setAvailability}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="weekdays">Weekdays</SelectItem>
                        <SelectItem value="weekends">Weekends</SelectItem>
                        <SelectItem value="flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Location (optional)</Label>
                  <Input
                    placeholder="City, Country"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    maxLength={100}
                  />
                </div>
                <Button onClick={handleSaveProfile} className="w-full gap-2" disabled={updateProfile.isPending}>
                  Continue <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}

            {/* Step 1 & 2: Skills */}
            {(step === 1 || step === 2) && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-card-foreground">
                    {step === 1 ? "Skills I Can Teach" : "Skills I Want to Learn"}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {step === 1
                      ? "Select skills you can teach others"
                      : "Select skills you'd like to learn"}
                  </p>
                </div>

                {/* Proficiency selector */}
                <div className="space-y-2">
                  <Label>Proficiency Level</Label>
                  <Select value={selectedProficiency} onValueChange={(v: any) => setSelectedProficiency(v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Added skills */}
                {currentTypeSkills.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {currentTypeSkills.map((us: any) => (
                      <span
                        key={us.id}
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                      >
                        {(us.skills as any)?.name}
                        <button
                          onClick={() => removeSkill.mutate(us.id)}
                          className="rounded-full p-0.5 hover:bg-primary/20"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                {/* Skills grid by category */}
                <div className="max-h-48 space-y-3 overflow-y-auto pr-1">
                  {categories.map((cat) => (
                    <div key={cat as string}>
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {cat as string}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {allSkills
                          .filter((s: any) => s.category === cat)
                          .map((skill: any) => {
                            const isAdded = addedSkillIds.includes(skill.id);
                            return (
                              <button
                                key={skill.id}
                                disabled={isAdded}
                                onClick={() => handleAddSkill(skill.id, currentType)}
                                className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                                  isAdded
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                                }`}
                              >
                                {skill.name}
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Custom skill */}
                <div className="flex gap-2">
                  <Input
                    placeholder="Add custom skill..."
                    value={customSkill}
                    onChange={(e) => setCustomSkill(e.target.value)}
                    className="flex-1"
                    maxLength={50}
                  />
                  <Select value={customCategory} onValueChange={setCustomCategory}>
                    <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="programming">Programming</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="music">Music</SelectItem>
                      <SelectItem value="language">Language</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                      <SelectItem value="cooking">Cooking</SelectItem>
                      <SelectItem value="fitness">Fitness</SelectItem>
                      <SelectItem value="photography">Photography</SelectItem>
                      <SelectItem value="writing">Writing</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button size="icon" variant="outline" onClick={() => handleAddCustomSkill(currentType)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(step - 1)} className="gap-2">
                    <ArrowLeft className="h-4 w-4" /> Back
                  </Button>
                  <Button
                    onClick={() => setStep(step + 1)}
                    className="flex-1 gap-2"
                    disabled={currentTypeSkills.length === 0}
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-card-foreground">Review & Confirm</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Everything look good?</p>
                </div>

                <div className="space-y-4 rounded-xl bg-background p-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Bio</span>
                    <p className="mt-1 text-sm text-card-foreground">{bio || "Not set"}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Level</span>
                      <p className="mt-1 text-sm capitalize text-card-foreground">{skillLevel}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Availability</span>
                      <p className="mt-1 text-sm capitalize text-card-foreground">{availability}</p>
                    </div>
                  </div>
                  {location && (
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Location</span>
                      <p className="mt-1 text-sm text-card-foreground">{location}</p>
                    </div>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-border p-3">
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Skills I Teach ({teachSkills.length})
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {teachSkills.map((s: any) => (
                        <SkillBadge key={s.id} skill={(s.skills as any)?.name} variant="teach" />
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl border border-border p-3">
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Skills I Learn ({learnSkills.length})
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {learnSkills.map((s: any) => (
                        <SkillBadge key={s.id} skill={(s.skills as any)?.name} variant="learn" />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(2)} className="gap-2">
                    <ArrowLeft className="h-4 w-4" /> Back
                  </Button>
                  <Button onClick={handleComplete} className="flex-1 gap-2" disabled={updateProfile.isPending}>
                    <Check className="h-4 w-4" /> Complete Profile
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Onboarding;
