import React, { useMemo } from "react";
import {
  CheckCircle2,
  Code2,
  GraduationCap,
  Briefcase,
  FolderGit2,
  FileText,
  BarChart3,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

const ProfileOverview = ({
  completion,
  skills,
  educationCount,
  experienceCount,
  projectsCount,
  resumesCount,
  onJumpToSection,
}) => {
  const confirmedSkills = useMemo(
    () => skills.filter((s) => s.confirmed),
    [skills],
  );
  const suggestedCount = skills.length - confirmedSkills.length;

  // Compute meaningful skill distribution across active categories
  const categoryDistribution = useMemo(() => {
    const counts = {};
    confirmedSkills.forEach((s) => {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });
    const total = confirmedSkills.length || 1;
    return Object.entries(counts)
      .map(([category, count]) => ({
        category,
        count,
        percent: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count);
  }, [confirmedSkills]);

  const summaryCards = [
    {
      label: "Profile Completion",
      value: `${completion.percentage}%`,
      sub: `${completion.completedCount}/${completion.totalCount} core sections`,
      icon: CheckCircle2,
      accent: "bg-[#FFF3E8] text-[#fb852b]",
      tab: "personal",
    },
    {
      label: "Confirmed Skills",
      value: confirmedSkills.length,
      sub:
        suggestedCount > 0
          ? `+${suggestedCount} AI suggestions pending`
          : "All skills reviewed",
      icon: Code2,
      accent: "bg-[#F2F2F0] text-[#1B1B1B]",
      tab: "skills",
    },
    {
      label: "Education Records",
      value: educationCount,
      sub: educationCount > 0 ? "Academic history added" : "Add your degree",
      icon: GraduationCap,
      accent: "bg-[#FFF3E8] text-[#fb852b]",
      tab: "education",
    },
    {
      label: "Work Experience",
      value: experienceCount,
      sub:
        experienceCount > 0
          ? "Roles documented"
          : "Optional for students & freshers",
      icon: Briefcase,
      accent: "bg-[#F2F2F0] text-[#1B1B1B]",
      tab: "experience",
    },
    {
      label: "Portfolio Projects",
      value: projectsCount,
      sub: projectsCount > 0 ? "Showcased builds" : "Add key projects",
      icon: FolderGit2,
      accent: "bg-[#FFF3E8] text-[#fb852b]",
      tab: "projects",
    },
    {
      label: "Saved Resumes",
      value: resumesCount,
      sub: "Role-tailored versions",
      icon: FileText,
      accent: "bg-[#F2F2F0] text-[#1B1B1B]",
      tab: "resumes",
    },
  ];

  return (
    <div className="space-y-4">
      {/* 6 Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onJumpToSection(card.tab)}
              className="text-left rounded-2xl border border-[#E5E5E2] bg-white p-4 shadow-2xs hover:border-[#fb852b]/60 transition cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-xl ${card.accent}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2.5 text-xl font-extrabold text-[#1B1B1B]">
                {card.value}
              </p>
              <p className="text-xs font-bold text-[#1B1B1B] mt-0.5">
                {card.label}
              </p>
              <p className="text-[11px] text-[#6B6B66] mt-0.5 line-clamp-1">
                {card.sub}
              </p>
            </button>
          );
        })}
      </div>

      {/* Bottom Split: Skill Distribution Chart + Missing Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Useful Chart: Skill-Category Distribution */}
        <div className="lg:col-span-7 rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#fb852b]">
                <BarChart3 className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-[#1B1B1B]">
                  Technical Skill Distribution
                </h3>
                <p className="text-[11px] text-[#6B6B66]">
                  Breakdown of your {confirmedSkills.length} confirmed skills by
                  domain
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onJumpToSection("skills")}
              className="text-xs font-bold text-[#fb852b] hover:underline cursor-pointer"
            >
              Manage Skills →
            </button>
          </div>

          {categoryDistribution.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#E5E5E2] bg-[#FAFAFA] p-6 text-center">
              <p className="text-xs font-semibold text-[#6B6B66]">
                No confirmed skills yet. Confirm extracted suggestions or add
                your core stack to visualize your technical balance.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {categoryDistribution.map((item, idx) => (
                <div key={item.category}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-[#1B1B1B]">
                      {item.category}
                    </span>
                    <span className="text-[11px] font-bold text-[#6B6B66]">
                      {item.count} {item.count === 1 ? "skill" : "skills"} (
                      {item.percent}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#F2F2F0] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        idx % 2 === 0 ? "bg-[#fb852b]" : "bg-[#1B1B1B]"
                      }`}
                      style={{ width: `${Math.max(item.percent, 8)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Next Best Actions / Completion Guidance */}
        <div className="lg:col-span-5 rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-extrabold text-[#1B1B1B]">
              Master Profile Readiness
            </h3>
            <p className="text-[11px] text-[#6B6B66] mt-0.5">
              Complete remaining fields to strengthen role-specific resume
              matching.
            </p>

            {completion.missingItems.length === 0 ? (
              <div className="mt-4 rounded-xl border border-[#FBC9A1] bg-[#FFF5EC] p-4">
                <p className="text-xs font-extrabold text-[#1B1B1B]">
                  All core Master Profile sections are complete.
                </p>
                <p className="text-[11px] text-[#52524E] mt-1">
                  You can now tailor role-specific resumes in the Resume Library
                  without overwriting your verified profile.
                </p>
              </div>
            ) : (
              <div className="mt-3 space-y-2">
                {completion.missingItems.slice(0, 4).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onJumpToSection(item.tab)}
                    className="w-full flex items-center justify-between rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] px-3 py-2 text-left text-xs font-semibold text-[#1B1B1B] hover:border-[#fb852b] hover:bg-[#FFF5EC] transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <AlertCircle className="h-3.5 w-3.5 text-[#fb852b] shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#6B6B66]" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {suggestedCount > 0 && (
            <div className="mt-3 rounded-xl border border-[#E5E5E2] bg-[#F7F7F5] p-3 flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold text-[#1B1B1B]">
                {suggestedCount} AI-extracted{" "}
                {suggestedCount === 1 ? "skill needs" : "skills need"} review
              </p>
              <button
                type="button"
                onClick={() => onJumpToSection("skills")}
                className="rounded-lg bg-[#fb852b] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#e5731d] cursor-pointer shrink-0"
              >
                Review
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileOverview;
