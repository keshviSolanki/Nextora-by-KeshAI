import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  ArrowRight,
  CheckCircle2,
  Star,
  Clock,
  UploadCloud,
  Play,
  MessageSquare,
  ListChecks,
  Plus,
  Trophy,
} from "lucide-react";
import CompanyLogo from "../shared/CompanyLogo";
import { HERO_SLIDES, TROPHY_IMG_SRC } from "../../data/mockData";

const DashboardView = ({
  user,
  jobs,
  onApply,
  skills,
  onAddSkill,
  onNavigate,
  onOpenChat,
}) => {
  const [addingSkill, setAddingSkill] = useState(false);
  const [skillText, setSkillText] = useState("");
  const [slideIndex, setSlideIndex] = useState(0);
  const [trophyImgFailed, setTrophyImgFailed] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];
  const firstName = user?.name?.trim()?.split(/\s+/)[0] || "there";

  const submitSkill = (e) => {
    e.preventDefault();
    if (skillText.trim()) {
      onAddSkill(skillText.trim());
      setSkillText("");
      setAddingSkill(false);
    }
  };

  return (
    <div className="space-y-3.5">
      {/* Dynamic Welcome Banner */}
      {/* <div
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${currentSlide.bannerBg} px-7 py-5 flex items-center justify-between gap-6 transition-colors duration-700`}
      >
        <div className="max-w-lg z-10">
          <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#1B1B1B] leading-tight">
            Welcome back, {firstName}! 👋
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#52524E]">
            Find the perfect job, take assessments and grow your skills.
          </p>

          <div className="mt-4 flex items-center gap-4">
            <button
              onClick={() => onNavigate("Job Opportunities")}
              className="inline-flex items-center gap-2 rounded-xl bg-[#fb852b] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#e5731d] transition cursor-pointer"
            >
              <span>Explore Jobs</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="hidden sm:flex items-center gap-1.5">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === slideIndex
                      ? "w-5 bg-[#fb852b]"
                      : "w-1.5 bg-[#1B1B1B]/20 hover:bg-[#1B1B1B]/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide.src}
            src={currentSlide.src}
            alt={currentSlide.alt}
            initial={{ opacity: 0, x: 16, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -16, scale: 0.96 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="hidden sm:block h-36 md:h-40 w-auto max-w-[260px] shrink-0 rounded-2xl object-contain mix-blend-multiply select-none"
          />
        </AnimatePresence>
      </div> */}

      {/* Balanced Medium Welcome Banner */}
      <div
        className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${currentSlide.bannerBg} px-6 py-4 flex items-center justify-between gap-5 transition-colors duration-700`}
      >
        <div className="max-w-lg z-10">
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1B1B1B] leading-tight">
            Welcome back, {firstName}! 👋
          </h2>
          <p className="mt-1 text-xs sm:text-[13px] text-[#52524E]">
            Find the perfect job, take assessments and grow your skills.
          </p>

          <div className="mt-3 flex items-center gap-3.5">
            <button
              onClick={() => onNavigate("Job Opportunities")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#fb852b] px-4 py-2 text-xs font-bold text-white hover:bg-[#e5731d] transition cursor-pointer"
            >
              <span>Explore Jobs</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <div className="hidden sm:flex items-center gap-1.5">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === slideIndex
                      ? "w-4 bg-[#fb852b]"
                      : "w-1.5 bg-[#1B1B1B]/20 hover:bg-[#1B1B1B]/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide.src}
            src={currentSlide.src}
            alt={currentSlide.alt}
            initial={{ opacity: 0, x: 14, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -14, scale: 0.96 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="hidden sm:block h-24 md:h-28 w-auto max-w-[210px] shrink-0 rounded-xl object-contain mix-blend-multiply select-none"
          />
        </AnimatePresence>
      </div>

      {/* 4 KPI Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-[#E5E5E2] bg-white px-4 py-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F2F2F0] text-[#1B1B1B]">
              <Briefcase className="h-4 w-4" />
            </span>
            <span className="text-[11px] font-bold text-[#fb852b]">↑ +2</span>
          </div>
          <p className="mt-2 text-xl font-extrabold text-[#1B1B1B]">12</p>
          <p className="text-[11px] font-medium text-[#6B6B66]">Matched Jobs</p>
        </div>

        <div className="rounded-2xl border border-[#E5E5E2] bg-white px-4 py-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#fb852b]">
              <CheckCircle2 className="h-4 w-4" />
            </span>
            <span className="text-[11px] font-bold text-[#fb852b]">↑ +1</span>
          </div>
          <p className="mt-2 text-xl font-extrabold text-[#1B1B1B]">
            {3 + jobs.filter((j) => j.applied).length}
          </p>
          <p className="text-[11px] font-medium text-[#6B6B66]">Applications</p>
        </div>

        <div className="rounded-2xl border border-[#E5E5E2] bg-white px-4 py-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#fb852b]">
              <Star className="h-4 w-4 fill-[#fb852b]" />
            </span>
          </div>
          <p className="mt-2 text-xl font-extrabold text-[#1B1B1B]">85%</p>
          <p className="text-[11px] font-medium text-[#6B6B66]">
            Profile Strength
          </p>
          <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#ECECE9] overflow-hidden">
            <div className="h-full w-[85%] rounded-full bg-[#fb852b]" />
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5E5E2] bg-white px-4 py-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F2F2F0] text-[#1B1B1B]">
              <Clock className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-2 text-xl font-extrabold text-[#1B1B1B]">1</p>
          <p className="text-[11px] font-medium text-[#6B6B66]">
            Assessment Done
          </p>
        </div>
      </div>

      {/* Middle Split: Recommended Jobs + Skills & Quick Actions */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
        <div className="xl:col-span-7 rounded-2xl border border-[#E5E5E2] bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-[15px] font-extrabold text-[#1B1B1B]">
              Recommended Jobs for You
            </h3>
            <button
              onClick={() => onNavigate("Job Opportunities")}
              className="text-xs font-bold text-[#fb852b] hover:underline cursor-pointer"
            >
              View All →
            </button>
          </div>

          <div className="space-y-2.5">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3 transition hover:border-[#fb852b]/50 hover:bg-white hover:shadow-2xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5E5E2] bg-white shadow-2xs mt-0.5">
                      <CompanyLogo type={job.logoType} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-extrabold text-[#1B1B1B] truncate">
                        {job.title}
                      </h4>
                      <p className="text-[11px] text-[#6B6B66] truncate">
                        {job.company} • {job.location}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[10px]">
                        <span className="rounded bg-[#EFEFED] px-2 py-0.5 font-semibold text-[#262626]">
                          {job.type}
                        </span>
                        <span className="rounded bg-[#FFF3E8] px-2 py-0.5 font-semibold text-[#C95E0E]">
                          {job.mode}
                        </span>
                        <span className="text-[#8A8A84]">
                          • Posted {job.posted}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className="rounded-full bg-[#FFF1E5] border border-[#FBC9A1] px-2.5 py-0.5 text-[11px] font-extrabold text-[#D96511]">
                      {job.match}% Match
                    </span>
                    <button
                      onClick={() => onApply(job.id)}
                      disabled={job.applied}
                      className={`rounded-lg px-3.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                        job.applied
                          ? "bg-[#EFEFED] text-[#262626] border border-[#DCDCD8] cursor-default"
                          : "bg-[#fb852b] text-white shadow-2xs hover:bg-[#e5731d]"
                      }`}
                    >
                      {job.applied ? "Applied ✓" : "Apply Now"}
                    </button>
                  </div>
                </div>
                <p className="mt-1.5 text-[11px] text-[#6B6B66] line-clamp-1">
                  {job.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-5 flex flex-col justify-between gap-3.5">
          {/* Your Skills */}
          <div className="rounded-2xl border border-[#E5E5E2] bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-[15px] font-extrabold text-[#1B1B1B]">
                Your Skills
              </h3>
              <button
                onClick={() => onNavigate("Resume & Skills")}
                className="text-xs font-bold text-[#fb852b] hover:underline cursor-pointer"
              >
                Edit
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[#E2E2DF] bg-[#F4F4F2] px-2.5 py-1 text-[11px] font-semibold text-[#262626]"
                >
                  {skill}
                </span>
              ))}
              {addingSkill ? (
                <form
                  onSubmit={submitSkill}
                  className="flex gap-1.5 w-full mt-1"
                >
                  <input
                    type="text"
                    value={skillText}
                    onChange={(e) => setSkillText(e.target.value)}
                    placeholder="Add skill..."
                    autoFocus
                    className="flex-1 rounded-lg border border-[#D4D4D0] bg-white px-2.5 py-1 text-xs focus:border-[#fb852b] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#fb852b] px-3 py-1 text-xs font-bold text-white cursor-pointer"
                  >
                    Add
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setAddingSkill(true)}
                  className="inline-flex items-center gap-1 rounded-full border border-dashed border-[#fb852b]/70 px-2.5 py-1 text-[11px] font-semibold text-[#D96511] hover:bg-[#FFF5EC] cursor-pointer"
                >
                  <Plus className="h-3 w-3" /> Add More
                </button>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex-1 rounded-2xl border border-[#E5E5E2] bg-white p-4 shadow-2xs flex flex-col justify-between">
            <h3 className="text-[15px] font-extrabold text-[#1B1B1B] mb-2">
              Quick Actions
            </h3>
            <div className="space-y-1.5">
              {[
                {
                  label: "Upload New Resume",
                  icon: UploadCloud,
                  onClick: () => onNavigate("Resume & Skills"),
                },
                {
                  label: "Take Assessment",
                  icon: Play,
                  onClick: () => onNavigate("Assessment Center"),
                },
                {
                  label: "Chat with AI Assistant",
                  icon: MessageSquare,
                  onClick: onOpenChat,
                },
                {
                  label: "View Job Matches",
                  icon: ListChecks,
                  onClick: () => onNavigate("Job Opportunities"),
                  arrow: true,
                },
              ].map((act) => {
                const Icon = act.icon;
                return (
                  <button
                    key={act.label}
                    onClick={act.onClick}
                    className="w-full flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-semibold text-[#2E2E2E] hover:bg-[#FFF5EC] hover:text-[#D96511] transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F2F2F0] text-[#1B1B1B]">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      {act.label}
                    </span>
                    {act.arrow && (
                      <ArrowRight className="h-3.5 w-3.5 text-[#737370]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Activity + Trophy Card */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5">
        <div className="xl:col-span-7 rounded-2xl border border-[#E5E5E2] bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-extrabold text-[#1B1B1B]">
              Your Recent Activity
            </h3>
            <button
              onClick={() => onNavigate("My Applications")}
              className="text-[11px] font-bold text-[#fb852b] hover:underline cursor-pointer"
            >
              View All →
            </button>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-medium text-[#2E2E2E]">
                <UploadCloud className="h-3.5 w-3.5 text-[#1B1B1B]" />
                Resume uploaded successfully
              </span>
              <span className="text-[11px] text-[#8A8A84]">2 hours ago</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-medium text-[#2E2E2E]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#fb852b]" />
                Applied for Software Engineer at Google
              </span>
              <span className="text-[11px] text-[#8A8A84]">3 hours ago</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-medium text-[#2E2E2E]">
                <Trophy className="h-3.5 w-3.5 text-[#1B1B1B]" />
                Completed React Developer Assessment
              </span>
              <span className="text-[11px] text-[#8A8A84]">1 day ago</span>
            </div>
          </div>
        </div>

        {/* Trophy Illustration Card */}
        <div className="xl:col-span-5 rounded-2xl border border-[#DFDFDC] bg-gradient-to-r from-[#ECECE9] via-[#F5F5F3] to-[#FCECE0] p-4 flex items-center gap-3.5">
          {!trophyImgFailed ? (
            <img
              src={TROPHY_IMG_SRC}
              onError={() => setTrophyImgFailed(true)}
              alt="Achievement Trophy"
              className="h-16 w-16 shrink-0 object-contain mix-blend-multiply"
            />
          ) : (
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#1B1B1B] text-[#fb852b] shadow-2xs">
              <Trophy className="h-7 w-7 fill-[#fb852b]" />
            </div>
          )}
          <div>
            <h4 className="text-sm font-extrabold text-[#1B1B1B]">
              You&apos;re on the right track!
            </h4>
            <p className="text-[11px] text-[#52524E] mt-0.5">
              Keep up the great work.
            </p>
            <button
              onClick={() => onNavigate("Job Opportunities")}
              className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#1B1B1B] px-3.5 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-[#2E2E2E] cursor-pointer"
            >
              <span>Explore More Jobs</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#fb852b]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
