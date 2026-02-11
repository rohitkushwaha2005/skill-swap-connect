import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import UserCard from "@/components/UserCard";
import { demoUsers } from "@/data/demoUsers";
import { motion } from "framer-motion";

const allSkills = Array.from(
  new Set(demoUsers.flatMap((u) => [...u.teaches, ...u.wantsToLearn]))
).sort();

const Explore = () => {
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [availFilter, setAvailFilter] = useState("all");

  const filtered = useMemo(() => {
    return demoUsers.filter((u) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.teaches.some((s) => s.toLowerCase().includes(q)) ||
        u.wantsToLearn.some((s) => s.toLowerCase().includes(q));
      const matchLevel = levelFilter === "all" || u.level === levelFilter;
      const matchAvail = availFilter === "all" || u.availability.toLowerCase().includes(availFilter.toLowerCase());
      return matchSearch && matchLevel && matchAvail;
    });
  }, [search, levelFilter, availFilter]);

  return (
    <div className="container py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="font-display text-3xl font-bold text-foreground">Explore Users</h1>
        <p className="mt-2 text-muted-foreground">Find your perfect skill exchange partner.</p>
      </motion.div>

      <div className="mb-8 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name or skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={levelFilter} onValueChange={setLevelFilter}>
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="Skill level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="Beginner">Beginner</SelectItem>
            <SelectItem value="Intermediate">Intermediate</SelectItem>
            <SelectItem value="Advanced">Advanced</SelectItem>
          </SelectContent>
        </Select>
        <Select value={availFilter} onValueChange={setAvailFilter}>
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="Availability" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Availability</SelectItem>
            <SelectItem value="weekdays">Weekdays</SelectItem>
            <SelectItem value="weekends">Weekends</SelectItem>
            <SelectItem value="evenings">Evenings</SelectItem>
            <SelectItem value="flexible">Flexible</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center text-muted-foreground">
          No users found matching your criteria.
        </div>
      )}
    </div>
  );
};

export default Explore;
