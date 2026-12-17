import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  LayoutDashboard,
  User,
  Compass,
  CheckSquare,
  Award,
  MessageSquare,
  Bell,
  Settings,
  Search,
  Bot,
  X,
  ChevronDown,
  ShieldCheck,
  Menu,
  Lock,
  LogOut,
  UploadCloud,
  CheckCircle2,
} from "lucide-react";

import {
  INITIAL_JOBS,
  INITIAL_SKILLS,
  INITIAL_MASTER_SKILLS,
  INITIAL_EDUCATION,
  INITIAL_EXPERIENCE,
  INITIAL_PROJECTS,
  INITIAL_CERTIFICATIONS,
  INITIAL_RESUMES,
} from "../data/mockData.js";
import UserAvatar from "../components/shared/UserAvatar.jsx";
import DashboardView from "../components/dashboard/DashboardView.jsx";
import MasterProfile from "../components/profile/MasterProfile.jsx";
import ResumeUpload from "../components/profile/ResumeUpload.jsx";
import JobsView from "../components/dashboard/JobsView.jsx";
import ApplicationsView from "../components/dashboard/ApplicationsView.jsx";
import AssessmentsView from "../components/dashboard/AssessmentsView.jsx";
import NotificationsView from "../components/dashboard/NotificationsView.jsx";
import SettingsView from "../components/dashboard/SettingsView.jsx";
import AiChatSidebar from "../components/dashboard/AiChatSidebar.jsx";

const HomePage = ({ onLogout }) => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, loading } = useSelector((state) => state.auth);

  // Boolean: true for first-time user login; becomes false once onboarded
  const [isFirstTime, setIsFirstTime] = useState(true);
  // Controls modal for existing user clicking "Upload Resume" next to "AI Chat"
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  // Alert message shown when AI saves data into Master Profile
  const [aiAlertMessage, setAiAlertMessage] = useState("");

  const [activeTab, setActiveTab] = useState("Dashboard");
  const [profileSubTab, setProfileSubTab] = useState("overview");
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [skills, setSkills] = useState(INITIAL_SKILLS);

  // Unified Master Career Profile State
  const [profileData, setProfileData] = useState({
    personalInfo: {
      fullName: user?.name || "",
      email: user?.email || "",
      phone: "",
      dob: "",
      currentLocation: "",
      city: "",
      state: "",
      country: "",
      linkedinUrl: "",
      githubUrl: "",
      portfolioUrl: "",
    },
    professionalInfo: {
      headline: "Full-Stack Developer & AI Application Builder",
      summary: "",
      currentJobTitle: "",
      employmentStatus: "Student",
      totalExperienceYears: "0",
      careerLevel: "Entry level",
      preferredJobTitles: ["Software Engineer", "Full-Stack Developer"],
    },
    educationList: INITIAL_EDUCATION,
    experienceList: INITIAL_EXPERIENCE,
    projects: INITIAL_PROJECTS,
    skills: INITIAL_MASTER_SKILLS,
    certifications: INITIAL_CERTIFICATIONS,
    preferences: {
      preferredJobTitles: "Software Engineer, Full-Stack Developer",
      preferredLocations: "Bengaluru, Ahmedabad, Remote",
      workModes: ["Hybrid", "Remote"],
      expectedSalary: "",
      minimumSalary: "",
      employmentTypes: ["Full-time", "Internship"],
      availability: "Immediate",
      noticePeriod: "Immediate",
      willingToRelocate: true,
    },
    resumes: INITIAL_RESUMES,
  });

  useEffect(() => {
    setProfileData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        fullName: prev.personalInfo.fullName || user?.name || "",
        email: prev.personalInfo.email || user?.email || "",
      },
    }));
  }, [user]);

  const profileMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavigate = (targetTab) => {
    if (targetTab === "My Profile" || targetTab === "Master Profile") {
      setProfileSubTab("overview");
      setActiveTab("Master Profile");
    } else if (targetTab === "Resume & Skills") {
      setProfileSubTab("resumes");
      setActiveTab("Master Profile");
    } else {
      setActiveTab(targetTab);
    }
  };

  // First-Time Login Handler: Direct save + Alert + Direct redirect to Master Profile
  const handleCompleteFirstTime = (extracted) => {
    if (extracted) {
      setProfileData((prev) => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          fullName:
            user?.name ||
            extracted.personalInfo.fullName ||
            prev.personalInfo.fullName,
          email:
            user?.email ||
            extracted.personalInfo.email ||
            prev.personalInfo.email,
          phone: extracted.personalInfo.phone || "",
          currentLocation: extracted.personalInfo.currentLocation || "",
          linkedinUrl: extracted.personalInfo.linkedinUrl || "",
          githubUrl: extracted.personalInfo.githubUrl || "",
          portfolioUrl: extracted.personalInfo.portfolioUrl || "",
        },
        professionalInfo: {
          ...prev.professionalInfo,
          headline:
            extracted.personalInfo.headline || prev.professionalInfo.headline,
          summary:
            extracted.resumeSummary?.overallSummary ||
            extracted.personalInfo.summary ||
            "",
          totalExperienceYears:
            extracted.resumeSummary?.totalWorkExperience ||
            prev.professionalInfo.totalExperienceYears,
        },
        educationList:
          extracted.education.length > 0
            ? extracted.education
            : prev.educationList,
        experienceList: extracted.experience,
        projects: extracted.projects,
        skills: extracted.skills,
        certifications: extracted.certifications,
        resumes: [extracted.resumeRecord],
      }));

      setSkills(extracted.skills.map((s) => s.name));
      setAiAlertMessage("Data fetched by AI and saved in Master Profile!");
      setProfileSubTab("overview");
      setActiveTab("Master Profile");
    } else {
      setProfileSubTab("overview");
      setActiveTab("Master Profile");
    }
    setIsFirstTime(false);
  };

  // Existing User Handler: Apply only user-permitted Add / Replace items across all 7 sections
  const handleApplyApprovedChanges = ({
    extractedData,
    permissions,
    groupedChanges,
  }) => {
    setProfileData((prev) => {
      const nextPersonal = { ...prev.personalInfo };
      const nextPro = { ...prev.professionalInfo };
      let nextEdu = [...prev.educationList];
      let nextExp = [...prev.experienceList];
      let nextProjects = [...prev.projects];
      let nextSkills = [...prev.skills];
      let nextCerts = [...prev.certifications];

      // 1. Personal Information permissions
      if (permissions.p_fullName)
        nextPersonal.fullName = extractedData.personalInfo.fullName;
      if (permissions.p_email)
        nextPersonal.email = extractedData.personalInfo.email;
      if (permissions.p_phone)
        nextPersonal.phone = extractedData.personalInfo.phone;
      if (permissions.p_location)
        nextPersonal.currentLocation =
          extractedData.personalInfo.currentLocation;
      if (permissions.p_headline)
        nextPro.headline = extractedData.personalInfo.headline;
      if (permissions.p_summary)
        nextPro.summary = extractedData.personalInfo.summary;
      if (permissions.p_linkedin)
        nextPersonal.linkedinUrl = extractedData.personalInfo.linkedinUrl;
      if (permissions.p_github)
        nextPersonal.githubUrl = extractedData.personalInfo.githubUrl;
      if (permissions.p_portfolio)
        nextPersonal.portfolioUrl = extractedData.personalInfo.portfolioUrl;

      // 2. Education permissions
      const eduGroup = groupedChanges.find((g) => g.groupId === "education");
      eduGroup?.items.forEach((item) => {
        if (!permissions[item.id]) return;
        if (item.actionType === "Replace" && item.matchId) {
          nextEdu = nextEdu.map((e) =>
            e.id === item.matchId ? { ...item.payload, id: item.matchId } : e,
          );
        } else {
          nextEdu = [...nextEdu, item.payload];
        }
      });

      // 3. Work Experience permissions
      const expGroup = groupedChanges.find((g) => g.groupId === "experience");
      expGroup?.items.forEach((item) => {
        if (!permissions[item.id]) return;
        if (item.actionType === "Replace" && item.matchId) {
          nextExp = nextExp.map((e) =>
            e.id === item.matchId ? { ...item.payload, id: item.matchId } : e,
          );
        } else {
          nextExp = [item.payload, ...nextExp];
        }
      });

      // 4. Projects permissions
      const projGroup = groupedChanges.find((g) => g.groupId === "projects");
      projGroup?.items.forEach((item) => {
        if (!permissions[item.id]) return;
        if (item.actionType === "Replace" && item.matchId) {
          nextProjects = nextProjects.map((p) =>
            p.id === item.matchId ? { ...item.payload, id: item.matchId } : p,
          );
        } else {
          nextProjects = [item.payload, ...nextProjects];
        }
      });

      // 5. Technical & Professional Skills permissions
      const skillGroup = groupedChanges.find((g) => g.groupId === "skills");
      skillGroup?.items.forEach((item) => {
        if (!permissions[item.id]) return;
        if (item.actionType === "Replace" && item.matchId) {
          nextSkills = nextSkills.map((s) =>
            s.id === item.matchId ? { ...item.payload, id: item.matchId } : s,
          );
        } else {
          nextSkills = [...nextSkills, item.payload];
        }
      });

      // 6. Certifications permissions
      const certGroup = groupedChanges.find(
        (g) => g.groupId === "certifications",
      );
      certGroup?.items.forEach((item) => {
        if (!permissions[item.id]) return;
        nextCerts = [item.payload, ...nextCerts];
      });

      // 7. Resume Summary permissions
      if (permissions.sum_overall && extractedData.resumeSummary) {
        nextPro.summary = extractedData.resumeSummary.overallSummary;
        if (extractedData.resumeSummary.totalWorkExperience) {
          nextPro.totalExperienceYears =
            extractedData.resumeSummary.totalWorkExperience;
        }
      }

      setSkills(nextSkills.filter((s) => s.confirmed).map((s) => s.name));

      const savedResume = {
        ...extractedData.resumeRecord,
        isDefault: false,
      };

      return {
        ...prev,
        personalInfo: nextPersonal,
        professionalInfo: nextPro,
        educationList: nextEdu,
        experienceList: nextExp,
        projects: nextProjects,
        skills: nextSkills,
        certifications: nextCerts,
        resumes: [savedResume, ...prev.resumes],
      };
    });

    const appliedCount = Object.values(permissions).filter(Boolean).length;
    setAiAlertMessage(
      appliedCount > 0
        ? `Applied ${appliedCount} permitted resume ${appliedCount === 1 ? "update" : "updates"} to your Master Profile!`
        : "Resume saved to your Resume Library. Existing Master Profile fields were kept unchanged.",
    );
    setProfileSubTab("overview");
    setActiveTab("Master Profile");
  };

  const handleLogout = async () => {
    try {
      setProfileMenuOpen(false);
      await signOut(auth);
      dispatch({ type: "auth/logout" });
      if (onLogout) {
        await onLogout();
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Auth Guard 1: Checking authentication
  if (loading) {
    return (
      <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#ECECE9] via-[#F5F5F3] to-[#FCECE0] flex items-center justify-center p-4 font-sans text-[#1B1B1B]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage: `
              linear-gradient(45deg, rgba(27, 27, 27, 0.035) 25%, transparent 25%),
              linear-gradient(-45deg, rgba(27, 27, 27, 0.035) 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, rgba(27, 27, 27, 0.035) 75%),
              linear-gradient(-45deg, transparent 75%, rgba(27, 27, 27, 0.035) 75%)
            `,
            backgroundSize: "64px 64px",
            backgroundPosition: "0 0, 0 32px, 32px -32px, -32px 0",
          }}
        />

        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#fb852b]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#1B1B1B]/10 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-sm rounded-[1.85rem] p-[1.5px] bg-gradient-to-br from-[#fb852b]/70 via-[#DCDCD8] to-[#1B1B1B]/60 shadow-[0_25px_70px_rgba(27,27,27,0.1)]"
        >
          <div className="rounded-[1.8rem] bg-gradient-to-b from-white via-[#FAFAFA] to-[#F4F4F2] px-8 py-9 text-center backdrop-blur-xl">
            <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-[#fb852b]/60"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2.5 rounded-full border-[2.5px] border-transparent border-t-[#fb852b] border-r-[#1B1B1B]"
              />
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B1B1B] text-[#fb852b] shadow-md shadow-[#1B1B1B]/20"
              >
                <Briefcase className="h-5 w-5" />
              </motion.div>
            </div>

            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-xl font-extrabold tracking-tight text-[#1B1B1B]">
                Next<span className="text-[#fb852b]">ora</span>
              </span>
              <span className="rounded-full bg-[#1B1B1B] px-2 py-0.5 text-[10px] font-semibold text-[#fb852b]">
                by KeshAI
              </span>
            </div>

            <h2 className="text-base font-extrabold tracking-tight text-[#1B1B1B]">
              Checking authentication...
            </h2>
            <p className="mt-1 text-xs text-[#6B6B66]">
              Preparing your personalized AI career workspace
            </p>

            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#EAEAE7]">
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#1B1B1B] via-[#fb852b] to-[#1B1B1B]"
              />
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#E2E2DF] bg-white px-3 py-1 text-[11px] font-semibold text-[#52524E] shadow-2xs">
              <ShieldCheck className="h-3.5 w-3.5 text-[#fb852b]" />
              <span>Verifying Google Session</span>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Auth Guard 2: Not logged in
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen w-full bg-[#F2F2F0] flex items-center justify-center p-4 font-sans text-[#1B1B1B]">
        <div className="max-w-sm w-full rounded-3xl border border-[#E5E5E2] bg-white p-7 text-center shadow-lg">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B1B1B] text-[#fb852b]">
            <Lock className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-extrabold text-[#1B1B1B]">
            You are not logged in.
          </h2>
          <p className="mt-1 text-xs text-[#6B6B66]">
            Please sign in with Google to access your Nextora career workspace.
          </p>
        </div>
      </div>
    );
  }

  // First-Time User View (`isFirstTime === true`): Direct upload -> save -> redirect to Master Profile
  if (isFirstTime) {
    return (
      <ResumeUpload
        isFirstTime={true}
        user={user}
        onCompleteFirstTime={handleCompleteFirstTime}
      />
    );
  }

  const handleApply = (jobId) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, applied: true } : j)),
    );
  };

  const handleAddSkill = (newSkill) => {
    if (!skills.includes(newSkill)) {
      setSkills((prev) => [...prev, newSkill]);
    }
  };

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Master Profile", icon: User },
    { name: "Job Opportunities", icon: Compass },
    { name: "My Applications", icon: CheckSquare },
    { name: "Assessment Center", icon: Award },
    {
      name: "Chat with AI",
      icon: MessageSquare,
      badge: "New",
      badgeStyle: "bg-[#2E2E2E] text-[#fb852b] border border-[#fb852b]/40",
    },
    {
      name: "Notifications",
      icon: Bell,
      badge: "3",
      badgeStyle: "bg-[#fb852b] text-white",
    },
    { name: "Settings", icon: Settings },
  ];

  const filteredJobs = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.company.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const SidebarContent = () => (
    <>
      <div>
        <div className="flex items-center justify-between px-1.5 pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#fb852b] text-white shadow-xs">
              <Briefcase className="h-4 w-4" />
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight leading-none text-white">
                Next<span className="text-[#fb852b]">ora</span>
              </p>
              <span className="text-[11px] font-semibold text-[#A3A3A0]">
                by KeshAI
              </span>
            </div>
          </div>
          <button
            onClick={() => setMobileNavOpen(false)}
            className="lg:hidden p-1 text-[#D4D4D1] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected =
              item.name === "Chat with AI"
                ? isChatOpen
                : activeTab === item.name;

            return (
              <button
                key={item.name}
                onClick={() => {
                  if (item.name === "Chat with AI") {
                    setIsChatOpen(true);
                  } else {
                    handleNavigate(item.name);
                  }
                  setMobileNavOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-semibold transition cursor-pointer ${
                  isSelected
                    ? "bg-[#fb852b] text-white shadow-xs"
                    : "text-[#D4D4D1] hover:bg-[#2A2A2A] hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.name}</span>
                </span>
                {item.badge && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold shrink-0 ${
                      isSelected && item.badge === "New"
                        ? "bg-[#1B1B1B] text-[#fb852b]"
                        : isSelected
                          ? "bg-white text-[#1B1B1B]"
                          : item.badgeStyle
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 pt-2">
        <div className="rounded-2xl border border-white/10 bg-[#262626] p-3 text-center overflow-hidden">
          <div className="relative mx-auto mb-1.5 flex h-16 w-full items-center justify-center">
            <div className="pointer-events-none absolute inset-2 rounded-full bg-[#fb852b]/20 blur-lg" />
            <img
              src="/images/upgrade-plan.png"
              alt="Upgrade Plan"
              className="relative z-10 h-full w-full object-contain scale-105"
            />
          </div>
          <p className="text-xs font-extrabold text-white">
            Grow Your Career with Nextora
          </p>
          <p className="text-[11px] text-[#B5B5B0] mt-0.5 leading-snug">
            AI-powered job matching for your dream career.
          </p>
          <button
            onClick={() => {
              handleNavigate("Job Opportunities");
              setMobileNavOpen(false);
            }}
            className="mt-2 w-full rounded-xl bg-[#fb852b] py-1.5 text-[11px] font-bold text-white hover:bg-[#e5731d] transition cursor-pointer"
          >
            Upgrade Plan
          </button>
        </div>

        <button
          onClick={() => {
            handleNavigate("Master Profile");
            setMobileNavOpen(false);
          }}
          className="w-full flex items-center justify-between rounded-xl border border-white/10 bg-[#141414] p-2 text-left hover:border-[#fb852b]/50 cursor-pointer"
        >
          <div className="flex items-center gap-2 min-w-0">
            <UserAvatar
              user={user}
              sizeClass="h-8 w-8"
              textClass="text-xs"
              bgClass="bg-[#2E2E2E] border border-[#fb852b]/50 text-[#fb852b]"
            />
            <div className="truncate">
              <p className="truncate text-xs font-extrabold text-white">
                {user?.name || "Nextora User"}
              </p>
              <p className="truncate text-[10px] text-[#A3A3A0]">
                {user?.email || ""}
              </p>
            </div>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-[#A3A3A0] shrink-0" />
        </button>
      </div>
    </>
  );

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#F2F2F0] p-2.5 font-sans text-[#1B1B1B]">
      <div className="relative z-10 h-full w-full flex gap-3">
        {/* 1. LEFT SIDEBAR */}
        <aside className="hidden lg:flex w-[212px] shrink-0 h-full rounded-[1.5rem] bg-[#1B1B1B] p-3 flex-col justify-between shadow-[0_18px_45px_rgba(27,27,27,0.12)] overflow-y-auto">
          <SidebarContent />
        </aside>

        {/* MOBILE / TABLET SLIDE-OVER SIDEBAR */}
        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs lg:hidden"
              onClick={() => setMobileNavOpen(false)}
            >
              <motion.aside
                initial={{ x: -260 }}
                animate={{ x: 0 }}
                exit={{ x: -260 }}
                onClick={(e) => e.stopPropagation()}
                className="h-full w-64 bg-[#1B1B1B] p-3 flex flex-col justify-between shadow-2xl overflow-y-auto"
              >
                <SidebarContent />
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2. CENTER WORKSPACE */}
        <main className="flex-1 min-w-0 h-full flex flex-col gap-3 overflow-hidden">
          {/* Top Search & Profile Bar */}
          <header className="rounded-2xl border border-[#E5E5E2] bg-white px-4 py-2.5 shadow-2xs flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-2.5 flex-1 max-w-md">
              <button
                onClick={() => setMobileNavOpen(true)}
                className="lg:hidden flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] text-[#1B1B1B] cursor-pointer"
              >
                <Menu className="h-4 w-4" />
              </button>

              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#737370]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search jobs, skills, or companies..."
                  className="w-full rounded-full border border-[#E2E2DF] bg-[#F4F4F2] pl-9 pr-4 py-1.5 text-xs sm:text-[13px] text-[#1B1B1B] placeholder:text-[#8A8A84] focus:border-[#fb852b] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Upload Resume Button (`isFirstTime === false`) */}
              <button
                type="button"
                onClick={() => setIsResumeModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC9A1] bg-[#FFF5EC] px-3.5 py-1.5 text-xs font-bold text-[#D96511] hover:bg-[#fb852b] hover:text-white transition cursor-pointer"
              >
                <UploadCloud className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Upload Resume</span>
              </button>

              {/* AI Chat Button */}
              <button
                type="button"
                onClick={() => setIsChatOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-2xs transition cursor-pointer ${
                  isChatOpen
                    ? "bg-[#262626] text-[#fb852b]"
                    : "bg-[#1B1B1B] text-white hover:bg-[#2E2E2E]"
                }`}
              >
                <Bot className="h-3.5 w-3.5 text-[#fb852b]" />
                <span>AI Chat</span>
              </button>

              <button
                onClick={() => handleNavigate("Notifications")}
                className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E2DF] bg-[#F7F7F5] text-[#1B1B1B] hover:bg-[#EFEFED] cursor-pointer"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#fb852b] text-[10px] font-bold text-white">
                  3
                </span>
              </button>

              {/* Profile Avatar Dropdown with Email & Logout */}
              <div className="relative" ref={profileMenuRef}>
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
                  aria-expanded={profileMenuOpen}
                  aria-haspopup="true"
                  title={user?.email || "Account"}
                  className="flex items-center justify-center rounded-full ring-2 ring-transparent hover:ring-[#fb852b]/50 transition cursor-pointer"
                >
                  <UserAvatar
                    user={user}
                    sizeClass="h-8 w-8"
                    textClass="text-xs"
                    bgClass="bg-[#1B1B1B] text-[#fb852b]"
                    singleInitial
                  />
                </button>

                <AnimatePresence>
                  {profileMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.16, ease: "easeOut" }}
                      className="absolute right-0 mt-2.5 w-64 origin-top-right rounded-2xl border border-[#E5E5E2] bg-white p-2 shadow-[0_18px_40px_rgba(27,27,27,0.14)] z-50"
                    >
                      <div className="flex items-center gap-2.5 rounded-xl border border-[#EAEAE7] bg-[#F7F7F5] p-2.5">
                        <UserAvatar
                          user={user}
                          sizeClass="h-9 w-9"
                          textClass="text-xs"
                          bgClass="bg-[#1B1B1B] text-[#fb852b]"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-extrabold text-[#1B1B1B]">
                            {user?.name || "Nextora User"}
                          </p>
                          <p
                            title={user?.email || ""}
                            className="truncate text-[11px] font-medium text-[#6B6B66]"
                          >
                            {user?.email || "user@nextora.ai"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-1.5 space-y-1">
                        <button
                          type="button"
                          onClick={() => {
                            handleNavigate("Master Profile");
                            setProfileMenuOpen(false);
                          }}
                          className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#2E2E2E] hover:bg-[#F4F4F2] transition cursor-pointer"
                        >
                          <User className="h-3.5 w-3.5 text-[#52524E]" />
                          <span>Master Career Profile</span>
                        </button>

                        <div className="my-1 border-t border-[#EFEFED]" />

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold text-[#D9481E] hover:bg-[#FFF3E8] transition cursor-pointer"
                        >
                          <LogOut className="h-3.5 w-3.5" />
                          <span>Logout</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </header>

          {/* AI Extraction / Permission Success Alert Banner */}
          <AnimatePresence>
            {aiAlertMessage && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#FBC9A1] bg-[#FFF5EC] px-4 py-2.5 text-xs font-bold text-[#1B1B1B] shadow-2xs shrink-0"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#fb852b] shrink-0" />
                  <span>{aiAlertMessage}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAiAlertMessage("")}
                  className="rounded-lg p-1 text-[#6B6B66] hover:bg-white hover:text-[#1B1B1B] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Independently Scrollable Center Content */}
          <div className="flex-1 overflow-y-auto pr-0.5">
            {activeTab === "Dashboard" && (
              <DashboardView
                user={user}
                jobs={filteredJobs}
                onApply={handleApply}
                skills={skills}
                onAddSkill={handleAddSkill}
                onNavigate={handleNavigate}
                onOpenChat={() => setIsChatOpen(true)}
              />
            )}
            {activeTab === "Master Profile" && (
              <MasterProfile
                user={user}
                initialSubTab={profileSubTab}
                profileData={profileData}
                onUpdateProfileData={setProfileData}
                onSyncDashboardSkills={setSkills}
              />
            )}
            {activeTab === "Job Opportunities" && (
              <JobsView jobs={filteredJobs} onApply={handleApply} />
            )}
            {activeTab === "My Applications" && (
              <ApplicationsView jobs={jobs} />
            )}
            {activeTab === "Assessment Center" && <AssessmentsView />}
            {activeTab === "Notifications" && <NotificationsView />}
            {activeTab === "Settings" && <SettingsView user={user} />}
          </div>
        </main>

        {/* 3. RIGHT AI ASSISTANT PANEL */}
        <AiChatSidebar
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
          user={user}
        />
      </div>

      {/* Existing User Resume Upload Modal (`isFirstTime === false`) */}
      <ResumeUpload
        isFirstTime={false}
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        user={user}
        existingProfile={profileData}
        onApplyApprovedChanges={handleApplyApprovedChanges}
      />
    </div>
  );
};

export default HomePage;
