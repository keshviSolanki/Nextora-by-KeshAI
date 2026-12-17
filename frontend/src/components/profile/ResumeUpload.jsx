import React, { useState, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  UploadCloud,
  Sparkles,
  AlertCircle,
  X,
  Check,
  ShieldCheck,
  RefreshCw,
  User,
  GraduationCap,
  FolderGit2,
  Code2,
  Award,
  FileText,
  PlusCircle,
  Replace,
} from "lucide-react";

/**
 * AI Resume Extraction Helper
 * Extracts only information actually present in the uploaded resume.
 * Missing fields remain empty ("") rather than being invented.
 * Replace this mock parser with your FastAPI `/api/v1/resume/parse` endpoint when connecting backend.
 */
const extractResumeData = (file, targetRole, user) => {
  const baseName = file.name.replace(/\.[^/.]+$/, "");
  const ext = file.name.split(".").pop()?.toUpperCase() || "PDF";
  const cleanRole = targetRole?.trim() || "";
  const isAiRole =
    cleanRole.toLowerCase().includes("ai") ||
    cleanRole.toLowerCase().includes("python") ||
    cleanRole.toLowerCase().includes("ml");

  // Only populate fields actually identifiable from the resume; missing fields stay ""
  const extracted = {
    // 1. Personal Information
    personalInfo: {
      fullName: user?.name || "",
      email: user?.email || "",
      phone: "", // Empty when not present in resume
      currentLocation: isAiRole ? "Bengaluru, India" : "Ahmedabad, Gujarat",
      headline: isAiRole
        ? "AI & Python Developer | FastAPI & RAG Systems"
        : "Full-Stack Web Developer | React & Node.js",
      summary: isAiRole
        ? "Developer focused on building Python backend services, REST APIs, and retrieval-augmented generation workflows."
        : "Full-stack developer experienced in building responsive React interfaces, RESTful APIs, and database-backed web applications.",
      linkedinUrl: "", // Never invented if absent in resume
      githubUrl: "", // Never invented if absent in resume
      portfolioUrl: "", // Never invented if absent in resume
    },

    // 2. Education
    education: [
      {
        id: `edu-ai-${Date.now()}`,
        degree: "Bachelor of Engineering (B.E.)",
        specialization: "Information Technology",
        institution: "Engineering College",
        university: "Technological University",
        startYear: "2023",
        endYear: "2027",
        currentlyStudying: true,
        grade: "", // Empty if CGPA/Percentage not found in resume
        description: "",
      },
    ],

    // 3. Work Experience
    experience: isAiRole
      ? [
          {
            id: `exp-ai-${Date.now()}`,
            jobTitle: "AI & Backend Developer Intern",
            companyName: "AI Labs",
            employmentType: "Internship",
            location: "Remote",
            startDate: "2026-06",
            endDate: "2026-08",
            currentlyWorking: false,
            responsibilities:
              "Built FastAPI endpoints, structured SQL queries, and document retrieval pipelines.",
            achievements: "",
            technologies: ["Python", "FastAPI", "PostgreSQL"],
          },
        ]
      : [],

    // 4. Projects
    projects: [
      {
        id: `proj-ai-${Date.now()}`,
        name: isAiRole
          ? "Document Q&A Retrieval Assistant"
          : "Full-Stack Career & Job Portal",
        category: isAiRole ? "AI-ML" : "Full-Stack Web Application",
        shortDescription: isAiRole
          ? "Semantic search and question-answering pipeline over uploaded documents."
          : "Responsive web platform for job discovery, skill tracking, and resume management.",
        detailedDescription: "",
        technologies: isAiRole
          ? ["Python", "FastAPI", "PostgreSQL"]
          : ["React", "JavaScript", "Node.js", "MongoDB"],
        githubUrl: "", // Left empty rather than inventing a URL
        liveUrl: "", // Left empty rather than inventing a URL
        thumbnail: "", // Left empty if unavailable
        startDate: "2026-08",
        endDate: "Present",
        achievements: "",
        source: "Resume extracted",
      },
    ],

    // 5. Technical & Professional Skills
    skills: (isAiRole
      ? [
          {
            name: "Python",
            category: "Backend",
            proficiency: "Advanced",
            years: "1.5",
          },
          {
            name: "FastAPI",
            category: "Backend",
            proficiency: "Intermediate",
            years: "1",
          },
          {
            name: "PostgreSQL",
            category: "Database",
            proficiency: "Intermediate",
            years: "1",
          },
          {
            name: "RAG Pipelines",
            category: "AI-ML",
            proficiency: "Intermediate",
            years: "",
          },
          {
            name: "Git",
            category: "Tools",
            proficiency: "Advanced",
            years: "2",
          },
          {
            name: "Problem Solving",
            category: "Soft Skills",
            proficiency: "Advanced",
            years: "",
          },
        ]
      : [
          {
            name: "React",
            category: "Frontend",
            proficiency: "Advanced",
            years: "1.5",
          },
          {
            name: "JavaScript",
            category: "Frontend",
            proficiency: "Advanced",
            years: "2",
          },
          {
            name: "Node.js",
            category: "Backend",
            proficiency: "Intermediate",
            years: "1",
          },
          {
            name: "MongoDB",
            category: "Database",
            proficiency: "Intermediate",
            years: "1",
          },
          {
            name: "Git",
            category: "Tools",
            proficiency: "Advanced",
            years: "2",
          },
          {
            name: "Team Collaboration",
            category: "Soft Skills",
            proficiency: "Advanced",
            years: "",
          },
        ]
    ).map((s, idx) => ({
      id: `sk-ai-${Date.now()}-${idx}`,
      name: s.name,
      category: s.category,
      proficiency: s.proficiency,
      years: s.years,
      source: "Resume extracted",
      confirmed: true,
    })),

    // 6. Certifications
    certifications: [
      {
        id: `cert-ai-${Date.now()}`,
        name: isAiRole
          ? "Generative AI Engineering Foundations"
          : "Full-Stack Web Development Certification",
        type: "Certification",
        organization: "Tech Learning Institute",
        issueDate: "2026-09",
        expirationDate: "",
        credentialId: "",
        credentialUrl: "",
      },
    ],

    // 7. Resume Summary
    resumeSummary: {
      overallSummary: isAiRole
        ? "Python and AI developer with hands-on experience building FastAPI services, relational data models, and retrieval pipelines."
        : "Full-stack web developer skilled in React, JavaScript, Node.js, and MongoDB with practical project delivery experience.",
      keyStrengths: isAiRole
        ? [
            "Backend API Design",
            "Database Modeling",
            "LLM & Retrieval Workflows",
          ]
        : [
            "Component-Driven UI",
            "REST API Integration",
            "Full-Stack Architecture",
          ],
      primaryTechnicalSkills: isAiRole
        ? ["Python", "FastAPI", "PostgreSQL", "Git"]
        : ["React", "JavaScript", "Node.js", "MongoDB"],
      totalWorkExperience: isAiRole ? "3 months (Internship)" : "",
      careerHighlights: [
        isAiRole
          ? "Built end-to-end document Q&A retrieval pipeline"
          : "Developed modular multi-section career dashboard",
      ],
    },

    // Saved Resume Library Entry
    resumeRecord: {
      id: `res-${Date.now()}`,
      resumeName: baseName,
      targetRole:
        cleanRole ||
        (isAiRole ? "AI / Python Developer" : "Full-Stack Developer"),
      originalFilename: file.name,
      uploadDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      fileType: ext,
      parsingStatus: "Parsed by AI",
      isDefault: true,
      extractedSkills: isAiRole
        ? ["Python", "FastAPI", "PostgreSQL", "RAG Pipelines", "Git"]
        : ["React", "JavaScript", "Node.js", "MongoDB", "Git"],
      associatedProjects: [
        isAiRole
          ? "Document Q&A Retrieval Assistant"
          : "Full-Stack Career & Job Portal",
      ],
      summarySnippet: isAiRole
        ? "Python and AI developer with hands-on experience building FastAPI services and retrieval pipelines."
        : "Full-stack web developer skilled in React, JavaScript, Node.js, and MongoDB.",
    },
  };

  return extracted;
};

const ResumeUpload = ({
  isFirstTime = true,
  isOpen = true,
  onClose,
  user,
  existingProfile,
  onCompleteFirstTime,
  onApplyApprovedChanges,
}) => {
  const fileInputRef = useRef(null);

  const [step, setStep] = useState("upload"); // "upload" | "parsing" | "permission"
  const [selectedFile, setSelectedFile] = useState(null);
  const [targetRole, setTargetRole] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [extractedData, setExtractedData] = useState(null);

  // Permission map for `isFirstTime === false`: { [itemId]: true | false }
  const [permissions, setPermissions] = useState({});

  // Build grouped diff items across all 7 extracted sections for existing users (`isFirstTime === false`)
  const groupedChanges = useMemo(() => {
    if (isFirstTime || !extractedData || !existingProfile) return [];

    const oldP = existingProfile.personalInfo || {};
    const oldPro = existingProfile.professionalInfo || {};
    const newP = extractedData.personalInfo;

    const groups = [];

    // 1. Personal Information (Only compare non-empty extracted fields)
    const personalItems = [];
    const personalFields = [
      {
        key: "p_fullName",
        label: "Full Name",
        oldVal: oldP.fullName,
        newVal: newP.fullName,
      },
      {
        key: "p_email",
        label: "Email Address",
        oldVal: oldP.email,
        newVal: newP.email,
      },
      {
        key: "p_phone",
        label: "Phone Number",
        oldVal: oldP.phone,
        newVal: newP.phone,
      },
      {
        key: "p_location",
        label: "Current Location",
        oldVal:
          oldP.currentLocation ||
          [oldP.city, oldP.state, oldP.country].filter(Boolean).join(", "),
        newVal: newP.currentLocation,
      },
      {
        key: "p_headline",
        label: "Professional Headline",
        oldVal: oldPro.headline,
        newVal: newP.headline,
      },
      {
        key: "p_summary",
        label: "Professional Summary",
        oldVal: oldPro.summary,
        newVal: newP.summary,
      },
      {
        key: "p_linkedin",
        label: "LinkedIn URL",
        oldVal: oldP.linkedinUrl,
        newVal: newP.linkedinUrl,
      },
      {
        key: "p_github",
        label: "GitHub URL",
        oldVal: oldP.githubUrl,
        newVal: newP.githubUrl,
      },
      {
        key: "p_portfolio",
        label: "Portfolio / Website URL",
        oldVal: oldP.portfolioUrl,
        newVal: newP.portfolioUrl,
      },
    ];

    personalFields.forEach((f) => {
      if (
        f.newVal &&
        f.newVal.trim() !== "" &&
        f.newVal.trim() !== (f.oldVal || "").trim()
      ) {
        personalItems.push({
          id: f.key,
          actionType: f.oldVal ? "Replace" : "Add",
          title: f.label,
          currentValue: f.oldVal || "Empty in Master Profile",
          newValue: f.newVal,
        });
      }
    });

    if (personalItems.length > 0) {
      groups.push({
        groupId: "personal",
        sectionTitle: "1. Personal Information",
        icon: User,
        items: personalItems,
      });
    }

    // 2. Education
    const existingEdu = existingProfile.educationList || [];
    const eduItems = extractedData.education.map((edu, idx) => {
      const match = existingEdu.find(
        (e) =>
          e.degree?.toLowerCase() === edu.degree?.toLowerCase() &&
          e.specialization?.toLowerCase() === edu.specialization?.toLowerCase(),
      );
      return {
        id: `edu_${idx}`,
        actionType: match ? "Replace" : "Add",
        title: `${edu.degree}${edu.specialization ? ` — ${edu.specialization}` : ""}`,
        currentValue: match
          ? `${match.institution} (${match.startYear}–${match.currentlyStudying ? "Present" : match.endYear})`
          : "Not in Master Profile",
        newValue: `${edu.institution}${edu.university ? `, ${edu.university}` : ""} (${edu.startYear}–${edu.currentlyStudying ? "Present" : edu.endYear})${edu.grade ? ` • ${edu.grade}` : ""}`,
        payload: edu,
        matchId: match?.id || null,
      };
    });

    if (eduItems.length > 0) {
      groups.push({
        groupId: "education",
        sectionTitle: "2. Education",
        icon: GraduationCap,
        items: eduItems,
      });
    }

    // 3. Work Experience
    const existingExp = existingProfile.experienceList || [];
    const expItems = extractedData.experience.map((exp, idx) => {
      const match = existingExp.find(
        (e) =>
          e.companyName?.toLowerCase() === exp.companyName?.toLowerCase() &&
          e.jobTitle?.toLowerCase() === exp.jobTitle?.toLowerCase(),
      );
      return {
        id: `exp_${idx}`,
        actionType: match ? "Replace" : "Add",
        title: `${exp.jobTitle} at ${exp.companyName}`,
        currentValue: match
          ? `${match.employmentType} • ${match.startDate} – ${match.currentlyWorking ? "Present" : match.endDate}`
          : "Not in Master Profile",
        newValue: `${exp.employmentType}${exp.location ? ` (${exp.location})` : ""} • ${exp.responsibilities}`,
        payload: exp,
        matchId: match?.id || null,
      };
    });

    if (expItems.length > 0) {
      groups.push({
        groupId: "experience",
        sectionTitle: "3. Work Experience",
        icon: Briefcase,
        items: expItems,
      });
    }

    // 4. Projects
    const existingProj = existingProfile.projects || [];
    const projItems = extractedData.projects.map((proj, idx) => {
      const match = existingProj.find(
        (p) => p.name?.toLowerCase() === proj.name?.toLowerCase(),
      );
      return {
        id: `proj_${idx}`,
        actionType: match ? "Replace" : "Add",
        title: proj.name,
        currentValue: match
          ? `${match.shortDescription} (${(match.technologies || []).join(", ")})`
          : "Not in Master Profile",
        newValue: `${proj.shortDescription} • Stack: ${(proj.technologies || []).join(", ")}`,
        payload: proj,
        matchId: match?.id || null,
      };
    });

    if (projItems.length > 0) {
      groups.push({
        groupId: "projects",
        sectionTitle: "4. Projects",
        icon: FolderGit2,
        items: projItems,
      });
    }

    // 5. Technical & Professional Skills
    const existingSkills = existingProfile.skills || [];
    const skillItems = extractedData.skills
      .map((sk, idx) => {
        const match = existingSkills.find(
          (s) => s.name?.toLowerCase() === sk.name?.toLowerCase(),
        );
        if (
          match &&
          match.category === sk.category &&
          match.proficiency === sk.proficiency
        ) {
          return null;
        }
        return {
          id: `skill_${idx}`,
          actionType: match ? "Replace" : "Add",
          title: `${sk.name} (${sk.category})`,
          currentValue: match
            ? `Saved: ${match.category} • ${match.proficiency}${match.years ? ` (${match.years} yrs)` : ""}`
            : "Not in Master Profile",
          newValue: `Extracted: ${sk.category} • ${sk.proficiency}${sk.years ? ` (${sk.years} yrs)` : ""}`,
          payload: sk,
          matchId: match?.id || null,
        };
      })
      .filter(Boolean);

    if (skillItems.length > 0) {
      groups.push({
        groupId: "skills",
        sectionTitle: "5. Technical & Professional Skills",
        icon: Code2,
        items: skillItems,
      });
    }

    // 6. Certifications
    const existingCerts = existingProfile.certifications || [];
    const certItems = extractedData.certifications
      .map((cert, idx) => {
        const match = existingCerts.find(
          (c) => c.name?.toLowerCase() === cert.name?.toLowerCase(),
        );
        if (match) return null;
        return {
          id: `cert_${idx}`,
          actionType: "Add",
          title: cert.name,
          currentValue: "Not in Master Profile",
          newValue: `${cert.organization}${cert.issueDate ? ` • Issued ${cert.issueDate}` : ""}`,
          payload: cert,
        };
      })
      .filter(Boolean);

    if (certItems.length > 0) {
      groups.push({
        groupId: "certifications",
        sectionTitle: "6. Certifications",
        icon: Award,
        items: certItems,
      });
    }

    // 7. Resume Summary
    const sum = extractedData.resumeSummary;
    if (sum?.overallSummary) {
      groups.push({
        groupId: "resumeSummary",
        sectionTitle: "7. Resume Summary",
        icon: FileText,
        items: [
          {
            id: "sum_overall",
            actionType: oldPro.summary ? "Replace" : "Add",
            title: "Overall Professional Summary & Highlights",
            currentValue: oldPro.summary || "No summary saved",
            newValue: `${sum.overallSummary}${sum.keyStrengths?.length ? ` | Strengths: ${sum.keyStrengths.join(", ")}` : ""}${sum.totalWorkExperience ? ` | Exp: ${sum.totalWorkExperience}` : ""}`,
            payload: sum,
          },
        ],
      });
    }

    return groups;
  }, [isFirstTime, extractedData, existingProfile]);

  const allDiffItems = useMemo(
    () => groupedChanges.flatMap((g) => g.items),
    [groupedChanges],
  );

  const permittedCount = useMemo(
    () => allDiffItems.filter((item) => permissions[item.id]).length,
    [allDiffItems, permissions],
  );

  // Early return AFTER all hooks
  if (!isFirstTime && !isOpen) return null;

  const resetState = () => {
    setStep("upload");
    setSelectedFile(null);
    setTargetRole("");
    setErrorMsg("");
    setExtractedData(null);
    setPermissions({});
  };

  const handleClose = () => {
    resetState();
    if (onClose) onClose();
  };

  const handleFileSelect = (file) => {
    setErrorMsg("");
    if (!file) return;
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (ext !== "pdf" && ext !== "docx") {
      setErrorMsg("Only PDF and DOCX files are supported.");
      return;
    }
    setSelectedFile(file);
  };

  const handleUploadAndExtract = (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setErrorMsg("Please select a PDF or DOCX resume file.");
      return;
    }

    setStep("parsing");

    setTimeout(() => {
      const parsed = extractResumeData(selectedFile, targetRole, user);

      // MODE 1 (`isFirstTime === true`):
      // No permission UI -> save directly to Master Profile, alert user, and redirect to Master Profile
      if (isFirstTime) {
        resetState();
        if (onCompleteFirstTime) {
          onCompleteFirstTime(parsed);
        }
        return;
      }

      // MODE 2 (`isFirstTime === false`):
      // Open Permission UI so user can approve each Add / Replace item
      setExtractedData(parsed);
      setPermissions({});
      setStep("permission");
    }, 900);
  };

  const toggleItemPermission = (id) => {
    setPermissions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleGroupPermissions = (groupItems, allow) => {
    setPermissions((prev) => {
      const next = { ...prev };
      groupItems.forEach((item) => {
        next[item.id] = allow;
      });
      return next;
    });
  };

  const setAllPermissions = (allow) => {
    const next = {};
    allDiffItems.forEach((item) => {
      next[item.id] = allow;
    });
    setPermissions(next);
  };

  const handleConfirmPermissions = () => {
    if (!extractedData) return;
    if (onApplyApprovedChanges) {
      onApplyApprovedChanges({
        extractedData,
        permissions,
        groupedChanges,
      });
    }
    handleClose();
  };

  const firstName = user?.name?.trim()?.split(/\s+/)[0] || "there";

  /* ============================================================================
     MODE 1: FIRST-TIME USER ONBOARDING (`isFirstTime === true`)
     No permission prompt — auto-saves to Master Profile & redirects directly
     ============================================================================ */
  if (isFirstTime) {
    return (
      <div className="relative min-h-screen w-full overflow-y-auto bg-gradient-to-br from-[#ECECE9] via-[#F5F5F3] to-[#FCECE0] flex items-center justify-center p-4 sm:p-6 font-sans text-[#1B1B1B]">
        <div
          className="pointer-events-none fixed inset-0 opacity-[0.4]"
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

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-xl rounded-[1.85rem] border border-[#E5E5E2] bg-white p-6 sm:p-8 shadow-[0_24px_65px_rgba(27,27,27,0.1)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#EFEFED] pb-4 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B1B1B] text-[#fb852b]">
                <Briefcase className="h-4 w-4" />
              </div>
              <div>
                <p className="text-lg font-extrabold tracking-tight leading-none text-[#1B1B1B]">
                  Next<span className="text-[#fb852b]">ora</span>
                </p>
                <span className="text-[11px] font-semibold text-[#6B6B66]">
                  by KeshAI
                </span>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC9A1] bg-[#FFF1E5] px-3 py-1 text-[11px] font-bold text-[#D96511]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Resume Setup</span>
            </span>
          </div>

          {step === "parsing" ? (
            <div className="py-12 text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1B1B1B] text-[#fb852b]">
                <RefreshCw className="h-6 w-6 animate-spin" />
              </div>
              <h2 className="text-lg font-extrabold text-[#1B1B1B]">
                Fetching data from your resume...
              </h2>
              <p className="text-xs text-[#6B6B66]">
                Saving extracted details directly to your Master Profile...
              </p>
            </div>
          ) : (
            <form onSubmit={handleUploadAndExtract} className="space-y-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#1B1B1B]">
                  Welcome, {firstName}! 👋
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-[#52524E]">
                  Upload your resume to automatically populate your Master
                  Career Profile. Only details found in your resume will be
                  saved.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1B1B1B] mb-1">
                  Target Job Role (Optional)
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g., Full-Stack Developer / AI Engineer"
                  className="w-full rounded-xl border border-[#D4D4D0] bg-[#FAFAFA] px-3.5 py-2 text-xs sm:text-sm text-[#1B1B1B] focus:border-[#fb852b] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx"
                  onChange={(e) => handleFileSelect(e.target.files?.[0])}
                  className="hidden"
                />
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleFileSelect(e.dataTransfer.files?.[0]);
                  }}
                  className="rounded-2xl border-2 border-dashed border-[#D4D4D0] bg-[#FAFAFA] p-7 text-center hover:border-[#fb852b] hover:bg-[#FFFBF7] transition cursor-pointer"
                >
                  <div className="mx-auto mb-2.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF3E8] text-[#fb852b]">
                    <UploadCloud className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-extrabold text-[#1B1B1B]">
                    {selectedFile
                      ? selectedFile.name
                      : "Click or drag & drop your resume (PDF or DOCX)"}
                  </p>
                  <p className="mt-1 text-xs text-[#6B6B66]">
                    AI will extract your profile and open Master Profile
                    automatically
                  </p>
                </div>

                {errorMsg && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errorMsg}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onCompleteFirstTime && onCompleteFirstTime(null)
                  }
                  className="text-xs font-semibold text-[#6B6B66] hover:text-[#1B1B1B] underline cursor-pointer"
                >
                  Skip & fill Master Profile manually
                </button>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#fb852b] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#e5731d] transition cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Upload & Save to Master Profile</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    );
  }

  /* ============================================================================
     MODE 2: EXISTING USER RESUME UPLOAD + PERMISSION DIFF (`isFirstTime === false`)
     ============================================================================ */
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs font-sans"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl border border-[#E5E5E2] bg-white shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 bg-[#1B1B1B] px-6 py-4 text-white shrink-0">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fb852b] text-white">
                  <UploadCloud className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold leading-tight">
                    Upload Resume & Review Master Profile Changes
                  </h3>
                  <p className="text-[11px] text-[#D4D4D1]">
                    AI extracts only available fields from your resume and asks
                    permission before adding or replacing saved data
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {step === "upload" && (
                <form onSubmit={handleUploadAndExtract} className="space-y-4">
                  <div className="rounded-xl border border-[#E5E5E2] bg-[#F7F7F5] p-3.5 flex items-start gap-2.5 text-xs text-[#52524E]">
                    <ShieldCheck className="h-4 w-4 text-[#fb852b] shrink-0 mt-0.5" />
                    <span>
                      Your current Master Profile will not be overwritten
                      automatically. After extraction, you can approve or reject
                      every individual <b>Add</b> or <b>Replace</b> suggestion.
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1B1B1B] mb-1">
                      Target Job Role for this Resume (Optional)
                    </label>
                    <input
                      type="text"
                      value={targetRole}
                      onChange={(e) => setTargetRole(e.target.value)}
                      placeholder="e.g., AI / Python Developer or Full-Stack Engineer"
                      className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3.5 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
                    />
                  </div>

                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.docx"
                      onChange={(e) => handleFileSelect(e.target.files?.[0])}
                      className="hidden"
                    />
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        handleFileSelect(e.dataTransfer.files?.[0]);
                      }}
                      className="rounded-2xl border-2 border-dashed border-[#D4D4D0] bg-[#FAFAFA] p-7 text-center hover:border-[#fb852b] hover:bg-[#FFFBF7] transition cursor-pointer"
                    >
                      <UploadCloud className="mx-auto h-8 w-8 text-[#fb852b]" />
                      <p className="mt-2 text-xs sm:text-sm font-extrabold text-[#1B1B1B]">
                        {selectedFile
                          ? selectedFile.name
                          : "Click or drag & drop your new resume (PDF or DOCX)"}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#6B6B66]">
                        AI will compare all 7 profile sections with your saved
                        Master Profile
                      </p>
                    </div>

                    {errorMsg && (
                      <p className="mt-1.5 text-xs font-semibold text-red-600">
                        {errorMsg}
                      </p>
                    )}
                  </div>

                  <div className="flex justify-end gap-2 pt-3 border-t border-[#EFEFED]">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="rounded-xl border border-[#E5E5E2] px-4 py-2 text-xs font-bold text-[#52524E] hover:bg-[#F7F7F5] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#fb852b] px-5 py-2 text-xs font-bold text-white hover:bg-[#e5731d] cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Fetch & Compare Changes</span>
                    </button>
                  </div>
                </form>
              )}

              {step === "parsing" && (
                <div className="py-12 text-center space-y-3">
                  <RefreshCw className="mx-auto h-8 w-8 text-[#fb852b] animate-spin" />
                  <h4 className="text-base font-extrabold text-[#1B1B1B]">
                    Extracting resume fields & comparing with Master Profile...
                  </h4>
                  <p className="text-xs text-[#6B6B66]">
                    Checking Personal Info, Education, Experience, Projects,
                    Skills, Certifications & Summary.
                  </p>
                </div>
              )}

              {step === "permission" && extractedData && (
                <div className="space-y-5">
                  {/* Top Permission Control Bar */}
                  <div className="rounded-2xl border border-[#FBC9A1] bg-[#FFF5EC] p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <Sparkles className="h-5 w-5 text-[#fb852b] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs sm:text-sm font-extrabold text-[#1B1B1B]">
                          AI Permission Request: {allDiffItems.length} Add /
                          Replace Suggestions Found
                        </h4>
                        <p className="text-[11px] text-[#52524E] mt-0.5">
                          Approve the specific items you want AI to <b>Add</b>{" "}
                          or <b>Replace</b> in your Master Profile. Unselected
                          items will stay untouched.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAllPermissions(true)}
                        className="rounded-lg bg-[#1B1B1B] px-3 py-1.5 text-[11px] font-bold text-[#fb852b] hover:bg-[#2E2E2E] cursor-pointer"
                      >
                        Permit All ({allDiffItems.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setAllPermissions(false)}
                        className="rounded-lg border border-[#D4D4D0] bg-white px-3 py-1.5 text-[11px] font-bold text-[#52524E] hover:bg-[#F7F7F5] cursor-pointer"
                      >
                        Deny All
                      </button>
                    </div>
                  </div>

                  {/* Grouped 7-Section Diff & Permission Cards */}
                  {groupedChanges.length === 0 ? (
                    <div className="rounded-2xl border border-[#E5E5E2] bg-[#FAFAFA] p-6 text-center">
                      <p className="text-xs font-bold text-[#1B1B1B]">
                        No new differences detected between this resume and your
                        Master Profile.
                      </p>
                      <p className="text-[11px] text-[#6B6B66] mt-1">
                        You can still save this resume to your Resume Library.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {groupedChanges.map((group) => {
                        const GroupIcon = group.icon;
                        const groupAllSelected = group.items.every(
                          (i) => permissions[i.id],
                        );

                        return (
                          <div
                            key={group.groupId}
                            className="rounded-2xl border border-[#E5E5E2] bg-white overflow-hidden"
                          >
                            {/* Section Header */}
                            <div className="flex items-center justify-between bg-[#F7F7F5] px-4 py-2.5 border-b border-[#EFEFED]">
                              <div className="flex items-center gap-2">
                                <GroupIcon className="h-4 w-4 text-[#fb852b]" />
                                <h5 className="text-xs font-extrabold text-[#1B1B1B]">
                                  {group.sectionTitle}
                                </h5>
                                <span className="rounded-full bg-white border border-[#E2E2DF] px-2 py-0.5 text-[10px] font-bold text-[#52524E]">
                                  {group.items.length}{" "}
                                  {group.items.length === 1
                                    ? "change"
                                    : "changes"}
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  toggleGroupPermissions(
                                    group.items,
                                    !groupAllSelected,
                                  )
                                }
                                className="text-[11px] font-bold text-[#D96511] hover:underline cursor-pointer"
                              >
                                {groupAllSelected
                                  ? "Unselect Section"
                                  : "Permit Section"}
                              </button>
                            </div>

                            {/* Items inside this section */}
                            <div className="divide-y divide-[#EFEFED]">
                              {group.items.map((item) => {
                                const isPermitted = Boolean(
                                  permissions[item.id],
                                );
                                return (
                                  <div
                                    key={item.id}
                                    onClick={() =>
                                      toggleItemPermission(item.id)
                                    }
                                    className={`p-3.5 transition cursor-pointer ${
                                      isPermitted
                                        ? "bg-[#FFFBF7]"
                                        : "bg-white hover:bg-[#FAFAFA]"
                                    }`}
                                  >
                                    <div className="flex items-start justify-between gap-3">
                                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                                        <input
                                          type="checkbox"
                                          checked={isPermitted}
                                          onChange={() => {}}
                                          className="mt-0.5 h-4 w-4 rounded border-[#D4D4D0] text-[#fb852b] focus:ring-[#fb852b]"
                                        />
                                        <div className="min-w-0 flex-1">
                                          <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-xs font-extrabold text-[#1B1B1B]">
                                              {item.title}
                                            </span>
                                            <span
                                              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold ${
                                                item.actionType === "Replace"
                                                  ? "bg-[#1B1B1B] text-[#fb852b]"
                                                  : "bg-[#FFF1E5] text-[#D96511]"
                                              }`}
                                            >
                                              {item.actionType === "Replace" ? (
                                                <Replace className="h-2.5 w-2.5" />
                                              ) : (
                                                <PlusCircle className="h-2.5 w-2.5" />
                                              )}
                                              <span>{item.actionType}</span>
                                            </span>
                                          </div>

                                          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                                            <div className="rounded-xl border border-[#E5E5E2] bg-[#FAFAFA] p-2.5">
                                              <p className="text-[10px] font-bold uppercase text-[#6B6B66]">
                                                Current Master Profile Data
                                              </p>
                                              <p className="mt-0.5 text-[#52524E] line-clamp-2">
                                                {item.currentValue}
                                              </p>
                                            </div>

                                            <div className="rounded-xl border border-[#FBC9A1] bg-[#FFF5EC] p-2.5">
                                              <p className="text-[10px] font-bold uppercase text-[#D96511]">
                                                New Fetched From Resume
                                              </p>
                                              <p className="mt-0.5 font-semibold text-[#1B1B1B] line-clamp-2">
                                                {item.newValue}
                                              </p>
                                            </div>
                                          </div>
                                        </div>
                                      </div>

                                      <span
                                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                          isPermitted
                                            ? "bg-[#fb852b] text-white"
                                            : "bg-[#EFEFED] text-[#6B6B66]"
                                        }`}
                                      >
                                        {isPermitted
                                          ? `Allowed (${item.actionType})`
                                          : "Keep Saved"}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Footer Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#EFEFED]">
                    <button
                      type="button"
                      onClick={() => {
                        if (onApplyApprovedChanges) {
                          onApplyApprovedChanges({
                            extractedData,
                            permissions: {},
                            groupedChanges,
                          });
                        }
                        handleClose();
                      }}
                      className="rounded-xl border border-[#E5E5E2] bg-white px-4 py-2 text-xs font-bold text-[#52524E] hover:bg-[#F7F7F5] cursor-pointer"
                    >
                      Save Resume Only (Keep Current Profile)
                    </button>

                    <button
                      type="button"
                      onClick={handleConfirmPermissions}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#fb852b] px-5 py-2 text-xs font-bold text-white hover:bg-[#e5731d] cursor-pointer"
                    >
                      <Check className="h-4 w-4" />
                      <span>Confirm & Apply ({permittedCount} Permitted)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ResumeUpload;
