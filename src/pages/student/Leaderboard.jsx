import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import {
  Trophy,
  Crown,
  Medal,
  Award,
  Flame,
  Zap,
  TrendingUp,
  Users,
  Search,
  ChevronUp,
  ChevronDown,
  Sparkles,
} from "lucide-react";

import {
  selectLeaderboard,
  selectCurrentStudentRank,
} from "../../features/leaderboard/leaderboardSlice";

const getInitials = (name = "Student") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

const getAvatarColor = (index) => {
  const colors = [
    "bg-violet-500/15 text-violet-300",
    "bg-blue-500/15 text-blue-300",
    "bg-emerald-500/15 text-emerald-300",
    "bg-amber-500/15 text-amber-300",
    "bg-pink-500/15 text-pink-300",
    "bg-cyan-500/15 text-cyan-300",
  ];

  return colors[index % colors.length];
};

const Leaderboard = () => {
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  const leaderboard = useSelector(selectLeaderboard);
  const currentStudent = useSelector(selectCurrentStudentRank);

  const topThree = leaderboard.slice(0, 3);

  const filteredStudents = useMemo(() => {
    return leaderboard.filter((student) =>
      student.name?.toLowerCase().includes(search.toLowerCase())
    );
  }, [leaderboard, search]);

  const visibleStudents = showAll
    ? filteredStudents
    : filteredStudents.slice(0, 10);

  const studentsAbove = currentStudent
    ? leaderboard.filter(
        (student) => student.rank < currentStudent.rank
      )
    : [];

  const studentsBelow = currentStudent
    ? leaderboard.filter(
        (student) => student.rank > currentStudent.rank
      )
    : [];

  const getRankIcon = (rank) => {
    if (rank === 1) return <Crown size={17} className="text-amber-400" />;
    if (rank === 2) return <Medal size={17} className="text-slate-300" />;
    if (rank === 3) return <Medal size={17} className="text-orange-400" />;

    return (
      <span className="text-sm font-semibold text-muted">
        #{rank}
      </span>
    );
  };

  return (
    <div className="space-y-8">

      {/* Header */}
      <section className="relative overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-[#291750] via-[#21183f] to-[#111827] p-6 sm:p-9">

        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-60 w-60 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">

          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-xs font-medium text-violet-300">
              <Trophy size={14} />
              LEARNING COMMUNITY
            </div>

            <h1 className="text-2xl font-bold text-white sm:text-4xl">
              Leaderboard
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">
              Every lesson brings you closer to the top.
              Keep learning, earn XP and compete with other
              students.
            </p>
          </div>

          <div className="flex h-24 w-24 shrink-0 items-center justify-center self-start rounded-3xl border border-white/10 bg-white/5 md:self-center">
            <Trophy size={48} className="text-amber-400" />
          </div>

        </div>
      </section>

      {/* Summary cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
              <Users size={21} />
            </div>
            <TrendingUp size={18} className="text-emerald-400" />
          </div>

          <p className="mt-5 text-2xl font-bold text-white">
            {leaderboard.length}
          </p>

          <p className="mt-1 text-xs text-muted">
            Registered students
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
            <Zap size={21} />
          </div>

          <p className="mt-5 text-2xl font-bold text-white">
            {currentStudent?.points?.toLocaleString() || 0} XP
          </p>

          <p className="mt-1 text-xs text-muted">
            Your total points
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
            <Trophy size={21} />
          </div>

          <p className="mt-5 text-2xl font-bold text-white">
            {currentStudent ? `#${currentStudent.rank}` : "—"}
          </p>

          <p className="mt-1 text-xs text-muted">
            Your current rank
          </p>
        </div>

      </section>

      {/* Top three */}
      <section className="space-y-5">

        <div>
          <h2 className="text-xl font-bold text-white">
            Top performers
          </h2>
          <p className="mt-1 text-xs text-muted">
            The students leading the learning journey.
          </p>
        </div>

        {leaderboard.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            {topThree.map((student, index) => {
              const styles = [
                {
                  border: "border-amber-400/30",
                  bg: "bg-amber-500/10",
                  icon: "text-amber-400",
                  label: "1st Place",
                },
                {
                  border: "border-slate-400/30",
                  bg: "bg-slate-400/10",
                  icon: "text-slate-300",
                  label: "2nd Place",
                },
                {
                  border: "border-orange-400/30",
                  bg: "bg-orange-500/10",
                  icon: "text-orange-400",
                  label: "3rd Place",
                },
              ];

              const style = styles[index];

              return (
                <div
                  key={student.id}
                  className={`relative overflow-hidden rounded-2xl border ${style.border} bg-surface p-6 text-center transition hover:-translate-y-1`}
                >
                  <div className={`absolute inset-x-0 top-0 h-1 ${style.bg}`} />

                  <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${style.bg} ${style.icon}`}>
                    {index === 0 ? (
                      <Crown size={28} />
                    ) : (
                      <Medal size={28} />
                    )}
                  </div>

                  <p className={`mt-4 text-xs font-semibold ${style.icon}`}>
                    {style.label}
                  </p>

                  <div className="mx-auto mt-3 flex h-14 w-14 items-center justify-center rounded-full bg-violet-500/15 text-lg font-bold text-violet-300">
                    {getInitials(student.name)}
                  </div>

                  <h3 className="mt-3 font-semibold text-white">
                    {student.name}
                    {student.isCurrentUser && (
                      <span className="ml-2 text-xs text-violet-400">
                        You
                      </span>
                    )}
                  </h3>

                  <p className="mt-2 text-xl font-bold text-white">
                    {student.points.toLocaleString()}
                    <span className="ml-1 text-xs font-medium text-amber-400">
                      XP
                    </span>
                  </p>
                </div>
              );
            })}

          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
            <Trophy size={32} className="mx-auto text-muted" />
            <p className="mt-3 font-semibold text-white">
              No rankings yet
            </p>
            <p className="mt-1 text-sm text-muted">
              Register more students and start learning to appear here.
            </p>
          </div>
        )}

      </section>

      {/* Your position */}
      {currentStudent && (
        <section className="rounded-2xl border border-violet-500/30 bg-gradient-to-r from-violet-500/10 to-blue-500/5 p-5 sm:p-6">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-violet-300">
                <Sparkles size={17} />
                YOUR POSITION
              </div>

              <h2 className="mt-3 text-3xl font-bold text-white">
                #{currentStudent.rank}
              </h2>

              <p className="mt-1 text-sm text-muted">
                You are ranked #{currentStudent.rank} out of {leaderboard.length} students.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/10 p-4 sm:min-w-48">
              <p className="text-xs text-muted">Your XP</p>
              <p className="mt-1 text-2xl font-bold text-white">
                {currentStudent.points.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-violet-300">
                Keep earning points!
              </p>
            </div>

          </div>
        </section>
      )}

      {/* Students above and below */}
      {currentStudent && (
        <section className="space-y-4">

          <div>
            <h2 className="text-xl font-bold text-white">
              Your competition
            </h2>
            <p className="mt-1 text-xs text-muted">
              See who's ahead of you and who's catching up.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

            <div className="rounded-2xl border border-border bg-surface p-5">

              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400">
                  <ChevronUp size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Students ahead of you
                  </h3>
                  <p className="text-xs text-muted">
                    {studentsAbove.length} students ranked higher
                  </p>
                </div>
              </div>

              {studentsAbove.length > 0 ? (
                <div className="space-y-3">
                  {studentsAbove.slice(-3).reverse().map((student, index) => (
                    <div
                      key={student.id}
                      className="flex items-center justify-between rounded-xl bg-background p-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 text-center text-xs font-bold text-muted">
                          #{student.rank}
                        </span>

                        <div className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${getAvatarColor(index)}`}>
                          {getInitials(student.name)}
                        </div>

                        <p className="text-sm font-medium text-white">
                          {student.name}
                        </p>
                      </div>

                      <p className="text-xs font-semibold text-amber-400">
                        {student.points.toLocaleString()} XP
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl bg-background p-5 text-center text-sm text-muted">
                  You're at the top! Keep it up.
                </p>
              )}

            </div>

            <div className="rounded-2xl border border-border bg-surface p-5">

              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                  <ChevronDown size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Students below you
                  </h3>
                  <p className="text-xs text-muted">
                    {studentsBelow.length} students ranked lower
                  </p>
                </div>
              </div>

              {studentsBelow.length > 0 ? (
                <div className="space-y-3">
                  {studentsBelow.slice(0, 3).map((student, index) => (
                    <div
                      key={student.id}
                      className="flex items-center justify-between rounded-xl bg-background p-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 text-center text-xs font-bold text-muted">
                          #{student.rank}
                        </span>

                        <div className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${getAvatarColor(index + 3)}`}>
                          {getInitials(student.name)}
                        </div>

                        <p className="text-sm font-medium text-white">
                          {student.name}
                        </p>
                      </div>

                      <p className="text-xs font-semibold text-emerald-400">
                        {student.points.toLocaleString()} XP
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl bg-background p-5 text-center text-sm text-muted">
                  No students below your rank yet.
                </p>
              )}

            </div>
          </div>
        </section>
      )}

      {/* Complete rankings */}
      <section className="overflow-hidden rounded-2xl border border-border bg-surface">

        <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="text-lg font-bold text-white">
              All rankings
            </h2>
            <p className="mt-1 text-xs text-muted">
              Compare your progress with every student.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search students..."
              className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-3 text-sm outline-none focus:border-violet-500"
            />
          </div>

        </div>

        {visibleStudents.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">

                <thead className="bg-background text-xs text-muted">
                  <tr>
                    <th className="px-5 py-4 font-medium">Rank</th>
                    <th className="px-5 py-4 font-medium">Student</th>
                    <th className="px-5 py-4 text-right font-medium">Total XP</th>
                    <th className="px-5 py-4 text-right font-medium">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">

                  {visibleStudents.map((student, index) => (
                    <tr
                      key={student.id}
                      className={`transition hover:bg-background ${
                        student.isCurrentUser
                          ? "bg-violet-500/10"
                          : ""
                      }`}
                    >

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          {getRankIcon(student.rank)}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${getAvatarColor(index)}`}>
                            {getInitials(student.name)}
                          </div>

                          <div>
                            <p className={`text-sm font-semibold ${
                              student.isCurrentUser
                                ? "text-violet-300"
                                : "text-white"
                            }`}>
                              {student.name}
                              {student.isCurrentUser && (
                                <span className="ml-2 rounded-md bg-violet-500/15 px-2 py-1 text-[10px] text-violet-300">
                                  YOU
                                </span>
                              )}
                            </p>

                            <p className="mt-1 text-xs text-muted">
                              {student.isCurrentUser
                                ? "Your account"
                                : "LearnHub student"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <span className="text-sm font-bold text-amber-400">
                          {student.points.toLocaleString()} XP
                        </span>
                      </td>

                      <td className="px-5 py-4 text-right">
                        {student.rank === 1 ? (
                          <span className="rounded-full bg-amber-500/10 px-3 py-1.5 text-[10px] font-semibold text-amber-400">
                            TOP LEARNER
                          </span>
                        ) : student.isCurrentUser ? (
                          <span className="rounded-full bg-violet-500/10 px-3 py-1.5 text-[10px] font-semibold text-violet-300">
                            YOUR RANK
                          </span>
                        ) : (
                          <span className="text-xs text-muted">
                            Student
                          </span>
                        )}
                      </td>

                    </tr>
                  ))}

                </tbody>
              </table>
            </div>

            {filteredStudents.length > 10 && (
              <div className="border-t border-border p-4 text-center">
                <button
                  onClick={() => setShowAll((previous) => !previous)}
                  className="text-sm font-semibold text-violet-400 transition hover:text-violet-300"
                >
                  {showAll ? "Show less" : "View all students"}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="p-10 text-center">
            <Search size={28} className="mx-auto text-muted" />
            <p className="mt-3 font-semibold text-white">
              No students found
            </p>
            <p className="mt-1 text-sm text-muted">
              Try searching with another name.
            </p>
          </div>
        )}

      </section>

      {/* XP guide */}
      <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">

        <div className="flex items-center gap-2">
          <Flame size={20} className="text-orange-400" />
          <h2 className="font-bold text-white">
            How to earn XP
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">

          <div className="rounded-xl bg-background p-4">
            <Zap size={19} className="text-violet-400" />
            <p className="mt-3 font-bold text-white">+10 XP</p>
            <p className="mt-1 text-xs text-muted">
              Complete a lesson
            </p>
          </div>

          <div className="rounded-xl bg-background p-4">
            <Award size={19} className="text-emerald-400" />
            <p className="mt-3 font-bold text-white">+30 XP</p>
            <p className="mt-1 text-xs text-muted">
              Complete a module
            </p>
          </div>

          <div className="rounded-xl bg-background p-4">
            <Trophy size={19} className="text-amber-400" />
            <p className="mt-3 font-bold text-white">+100 XP</p>
            <p className="mt-1 text-xs text-muted">
              Complete an entire course
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Leaderboard;
