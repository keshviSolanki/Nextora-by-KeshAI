import React, { useState, useRef, useMemo } from "react";
import {
  FileText,
  UploadCloud,
  Star,
  Eye,
  Download,
  Trash2,
  Pencil,
  RefreshCw,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  ShieldAlert,
  FileCheck2,
  Layers,
} from "lucide-react";
import ProfileModal from "./ProfileModal";

const SAMPLE_ROLE_TEMPLATES = [
  {
    id: "jd-mern",
    role: "MERN Stack Developer",
    requiredSkills: [
      "React",
      "JavaScript",
      "MongoDB",
      "Node.js",
      "Express.js",
      "Git",
    ],
    keywords: [
      "REST APIs",
      "Component Architecture",
      "State Management",
      "Responsive UI",
    ],
  },
  {
    id: "jd-ai",
    role: "AI / Python Engineer",
    requiredSkills: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "LangChain",
      "Docker",
      "RAG",
    ],
    keywords: [
      "Vector Search",
      "LLM Pipelines",
      "Async Microservices",
      "Evaluation",
    ],
  },
  {
    id: "jd-swe",
    role: "Software Engineer (General)",
    requiredSkills: [
      "Python",
      "JavaScript",
      "React",
      "PostgreSQL",
      "Git",
      "System Design",
    ],
    keywords: ["Data Structures", "API Design", "Testing", "Cloud Deployment"],
  },
];

const ResumeLibrarySection = ({
  resumes,
  onResumesChange,
  masterSkills,
  projects,
  onSendSuggestionsToProfile,
}) => {
  const fileInputRef = useRef(null);
  const replaceInputRef = useRef(null);

  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [previewResume, setPreviewResume] = useState(null);
  const [renamingId, setRenamingId] = useState(null);
  const [renameText, setRenameText] = useState("");
  const [replacingId, setReplacingId] = useState(null);
  const [statusBanner, setStatusBanner] = useState(null);

  // Upload form state
  const [newResumeName, setNewResumeName] = useState("");
  const [newTargetRole, setNewTargetRole] = useState("Software Engineer");
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileError, setFileError] = useState("");

  // Section L: Future-ready AI Resume Analysis state
  const [selectedAnalysisResumeId, setSelectedAnalysisResumeId] = useState(
    resumes[0]?.id || "",
  );
  const [selectedTargetJdId, setSelectedTargetJdId] = useState("jd-mern");

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    setFileError("");
    if (!file) return;

    const ext = file.name.split(".").pop()?.toLowerCase();
    if (ext !== "pdf" && ext !== "docx") {
      setFileError("Only PDF and DOCX files are supported.");
      return;
    }
    setSelectedFile(file);
    if (!newResumeName) {
      setNewResumeName(file.name.replace(/\.[^/.]+$/, ""));
    }
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setFileError("Please select a PDF or DOCX resume file.");
      return;
    }

    const ext = selectedFile.name.split(".").pop()?.toUpperCase() || "PDF";
    const created = {
      id: `res-${Date.now()}`,
      resumeName: newResumeName.trim() || selectedFile.name,
      targetRole: newTargetRole.trim() || "General Software Role",
      originalFilename: selectedFile.name,
      uploadDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      fileType: ext,
      parsingStatus: "Parsed (Mock Preview)",
      isDefault: resumes.length === 0,
      extractedSkills: ["React", "Python", "Git"],
      associatedProjects: projects.slice(0, 1).map((p) => p.name),
      summarySnippet:
        "Role-tailored resume stored independently. Extracted items are isolated to this resume until you choose to review them.",
    };

    onResumesChange([created, ...resumes]);
    setSelectedAnalysisResumeId(created.id);
    setUploadModalOpen(false);
    setSelectedFile(null);
    setNewResumeName("");
    setStatusBanner(
      `Added "${created.resumeName}". Existing Master Profile fields were not overwritten.`,
    );
  };

  const triggerReplace = (id) => {
    setReplacingId(id);
    replaceInputRef.current?.click();
  };

  const handleReplaceFile = (e) => {
    const file = e.target.files?.[0];
    if (!file || !replacingId) return;
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (ext !== "pdf" && ext !== "docx") {
      setStatusBanner("Replacement failed: Please choose a PDF or DOCX file.");
      return;
    }

    onResumesChange(
      resumes.map((r) =>
        r.id === replacingId
          ? {
              ...r,
              originalFilename: file.name,
              fileType: ext.toUpperCase(),
              uploadDate: new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              }),
              parsingStatus: "Re-parsed (Mock)",
            }
          : r,
      ),
    );
    setReplacingId(null);
    e.target.value = "";
    setStatusBanner(
      "Resume file replaced. Confirmed Master Profile data remains untouched.",
    );
  };

  const handleSetDefault = (id) => {
    onResumesChange(resumes.map((r) => ({ ...r, isDefault: r.id === id })));
  };

  const handleDelete = (id) => {
    const remaining = resumes.filter((r) => r.id !== id);
    if (remaining.length > 0 && !remaining.some((r) => r.isDefault)) {
      remaining[0].isDefault = true;
    }
    onResumesChange(remaining);
    if (selectedAnalysisResumeId === id) {
      setSelectedAnalysisResumeId(remaining[0]?.id || "");
    }
  };

  const handleSaveRename = (id) => {
    if (renameText.trim()) {
      onResumesChange(
        resumes.map((r) =>
          r.id === id ? { ...r, resumeName: renameText.trim() } : r,
        ),
      );
    }
    setRenamingId(null);
  };

  const handleMockDownload = (resume) => {
    const blob = new Blob(
      [
        `Nextora Resume Export Preview\nResume Name: ${resume.resumeName}\nTarget Role: ${resume.targetRole}\nOriginal File: ${resume.originalFilename}\nSkills: ${resume.extractedSkills.join(", ")}`,
      ],
      { type: "text/plain;charset=utf-8" },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${resume.resumeName.replace(/\s+/g, "_")}_summary.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Section L: Future-Ready AI Resume Comparison Calculation
  const activeResume =
    resumes.find((r) => r.id === selectedAnalysisResumeId) || resumes[0];
  const activeTargetJd =
    SAMPLE_ROLE_TEMPLATES.find((t) => t.id === selectedTargetJdId) ||
    SAMPLE_ROLE_TEMPLATES[0];

  const analysisBreakdown = useMemo(() => {
    if (!activeResume || !activeTargetJd) return null;

    const resumeSkillSet = new Set(
      activeResume.extractedSkills.map((s) => s.toLowerCase()),
    );
    const masterConfirmedSet = new Set(
      masterSkills.filter((s) => s.confirmed).map((s) => s.name.toLowerCase()),
    );

    const matchingSkills = [];
    const missingInResumeButInMaster = [];
    const lackingInBoth = [];

    activeTargetJd.requiredSkills.forEach((reqSkill) => {
      const lower = reqSkill.toLowerCase();
      if (resumeSkillSet.has(lower)) {
        matchingSkills.push(reqSkill);
      } else if (masterConfirmedSet.has(lower)) {
        // Candidate HAS the skill in Master Profile, just omitted from this specific resume!
        missingInResumeButInMaster.push(reqSkill);
      } else {
        // Candidate lacks the skill in both resume and Master Profile
        lackingInBoth.push(reqSkill);
      }
    });

    const heuristicAlignment = Math.round(
      (matchingSkills.length / activeTargetJd.requiredSkills.length) * 100,
    );

    return {
      matchingSkills,
      missingInResumeButInMaster,
      lackingInBoth,
      heuristicAlignment,
      relevantProjects: projects.slice(0, 2),
      keywords: activeTargetJd.keywords,
    };
  }, [activeResume, activeTargetJd, masterSkills, projects]);

  return (
    <div className="space-y-5">
      {/* Hidden input for replacing an existing resume */}
      <input
        ref={replaceInputRef}
        type="file"
        accept=".pdf,.docx"
        onChange={handleReplaceFile}
        className="hidden"
      />

      {/* Status Notification */}
      {statusBanner && (
        <div className="flex items-center justify-between rounded-xl border border-[#FBC9A1] bg-[#FFF5EC] px-4 py-2.5 text-xs font-semibold text-[#1B1B1B]">
          <span>{statusBanner}</span>
          <button
            type="button"
            onClick={() => setStatusBanner(null)}
            className="text-xs font-bold text-[#D96511] hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* K. RESUME LIBRARY */}
      <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEFED] pb-3.5 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1B1B1B] text-[#fb852b]">
              <FileText className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-[15px] font-extrabold text-[#1B1B1B]">
                Resume Library ({resumes.length})
              </h3>
              <p className="text-[11px] text-[#6B6B66]">
                Maintain isolated role-specific resumes (PDF & DOCX) without
                overwriting your Master Profile
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setFileError("");
              setSelectedFile(null);
              setUploadModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#fb852b] px-4 py-2 text-xs font-bold text-white hover:bg-[#e5731d] transition cursor-pointer"
          >
            <UploadCloud className="h-4 w-4" />
            <span>Upload Resume</span>
          </button>
        </div>

        {resumes.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-[#D4D4D0] bg-[#FAFAFA] p-8 text-center">
            <UploadCloud className="mx-auto h-9 w-9 text-[#fb852b]" />
            <p className="mt-2 text-sm font-extrabold text-[#1B1B1B]">
              No resumes uploaded yet
            </p>
            <p className="mt-1 text-xs text-[#6B6B66]">
              Upload separate PDF or DOCX resumes tailored for Software
              Engineering, AI, or Frontend roles.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {resumes.map((resume) => (
              <div
                key={resume.id}
                className={`rounded-2xl border p-4 flex flex-col justify-between transition ${
                  resume.isDefault
                    ? "border-[#fb852b]/70 bg-[#FFFBF7]"
                    : "border-[#EAEAE7] bg-[#FAFAFA]"
                }`}
              >
                <div>
                  {/* Top Row: Title + Default Badge */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      {renamingId === resume.id ? (
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            value={renameText}
                            onChange={(e) => setRenameText(e.target.value)}
                            autoFocus
                            className="flex-1 rounded-lg border border-[#fb852b] bg-white px-2.5 py-1 text-xs font-bold text-[#1B1B1B] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveRename(resume.id)}
                            className="rounded-lg bg-[#1B1B1B] px-2.5 py-1 text-[11px] font-bold text-[#fb852b] cursor-pointer"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-extrabold text-[#1B1B1B] truncate">
                            {resume.resumeName}
                          </h4>
                          <button
                            type="button"
                            onClick={() => {
                              setRenamingId(resume.id);
                              setRenameText(resume.resumeName);
                            }}
                            title="Rename resume"
                            className="text-[#6B6B66] hover:text-[#1B1B1B] cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" />
                          </button>
                        </div>
                      )}

                      <p className="mt-0.5 text-xs font-bold text-[#D96511]">
                        Target Role: {resume.targetRole}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSetDefault(resume.id)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition cursor-pointer shrink-0 ${
                        resume.isDefault
                          ? "bg-[#1B1B1B] text-[#fb852b]"
                          : "border border-[#E2E2DF] bg-white text-[#6B6B66] hover:border-[#fb852b]"
                      }`}
                    >
                      <Star
                        className={`h-3 w-3 ${
                          resume.isDefault ? "fill-[#fb852b]" : ""
                        }`}
                      />
                      <span>
                        {resume.isDefault ? "Default" : "Set Default"}
                      </span>
                    </button>
                  </div>

                  {/* Metadata Chips */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-[#6B6B66]">
                    <span className="rounded bg-white border border-[#E5E5E2] px-2 py-0.5 font-bold text-[#1B1B1B]">
                      {resume.fileType}
                    </span>
                    <span className="truncate max-w-[180px]">
                      {resume.originalFilename}
                    </span>
                    <span>• {resume.uploadDate}</span>
                    <span className="inline-flex items-center gap-1 text-[#2E7D32] font-semibold">
                      <CheckCircle2 className="h-3 w-3" />{" "}
                      {resume.parsingStatus}
                    </span>
                  </div>

                  {/* Isolated Extracted Counters */}
                  <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl border border-[#EAEAE7] bg-white p-2.5 text-xs">
                    <div>
                      <p className="text-[10px] text-[#6B6B66]">
                        Extracted Skills (Isolated)
                      </p>
                      <p className="font-extrabold text-[#1B1B1B]">
                        {resume.extractedSkills.length} skills
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#6B6B66]">
                        Associated Projects
                      </p>
                      <p className="font-extrabold text-[#1B1B1B]">
                        {resume.associatedProjects.length} projects
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="mt-3.5 pt-3 border-t border-[#EFEFED] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreviewResume(resume)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5E2] bg-white px-2.5 py-1 text-[11px] font-bold text-[#1B1B1B] hover:border-[#fb852b] cursor-pointer"
                    >
                      <Eye className="h-3 w-3 text-[#fb852b]" />
                      <span>Preview</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => triggerReplace(resume.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5E2] bg-white px-2.5 py-1 text-[11px] font-bold text-[#1B1B1B] hover:border-[#fb852b] cursor-pointer"
                    >
                      <RefreshCw className="h-3 w-3" />
                      <span>Replace</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleMockDownload(resume)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5E2] bg-white px-2.5 py-1 text-[11px] font-bold text-[#1B1B1B] hover:border-[#fb852b] cursor-pointer"
                    >
                      <Download className="h-3 w-3" />
                      <span>Download</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onSendSuggestionsToProfile(resume.extractedSkills);
                        setStatusBanner(
                          `Sent ${resume.extractedSkills.length} extracted skills from "${resume.resumeName}" to your Skills review queue without overwriting confirmed skills.`,
                        );
                      }}
                      className="rounded-lg bg-[#FFF1E5] border border-[#FBC9A1] px-2.5 py-1 text-[10px] font-bold text-[#D96511] hover:bg-[#fb852b] hover:text-white transition cursor-pointer"
                    >
                      Send Skills to Review
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(resume.id)}
                      aria-label="Delete resume"
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E5E2] bg-white text-[#52524E] hover:border-red-300 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* L. FUTURE-READY AI RESUME ANALYSIS MODULE */}
      <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEFED] pb-3.5 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#fb852b]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[15px] font-extrabold text-[#1B1B1B]">
                  Role-Specific Resume Fit & Gap Preview
                </h3>
                <span className="rounded-full bg-[#1B1B1B] px-2.5 py-0.5 text-[10px] font-bold text-[#fb852b]">
                  AI Analysis Ready
                </span>
              </div>
              <p className="text-[11px] text-[#6B6B66]">
                Compare a selected resume against target job
                requirements—separating resume omissions from true skill gaps
              </p>
            </div>
          </div>

          {/* Selectors for Resume & Target Job Role */}
          {resumes.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={activeResume?.id || ""}
                onChange={(e) => setSelectedAnalysisResumeId(e.target.value)}
                className="rounded-xl border border-[#D4D4D0] bg-[#F7F7F5] px-3 py-1.5 text-xs font-semibold text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              >
                {resumes.map((r) => (
                  <option key={r.id} value={r.id}>
                    Resume: {r.resumeName}
                  </option>
                ))}
              </select>

              <select
                value={selectedTargetJdId}
                onChange={(e) => setSelectedTargetJdId(e.target.value)}
                className="rounded-xl border border-[#D4D4D0] bg-[#F7F7F5] px-3 py-1.5 text-xs font-semibold text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              >
                {SAMPLE_ROLE_TEMPLATES.map((tpl) => (
                  <option key={tpl.id} value={tpl.id}>
                    Target JD: {tpl.role}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {!analysisBreakdown ? (
          <p className="text-xs text-[#6B6B66]">
            Upload at least one resume above to preview role-specific skill and
            keyword coverage.
          </p>
        ) : (
          <div className="space-y-4">
            {/* Top Overview Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
                  Estimated Keyword & Skill Alignment
                </p>
                <p className="mt-1 text-xl font-extrabold text-[#1B1B1B]">
                  ~{analysisBreakdown.heuristicAlignment}%
                </p>
                <p className="mt-0.5 text-[10px] text-[#6B6B66]">
                  Heuristic preview only — not a guaranteed external ATS score
                </p>
              </div>

              <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
                  Omitted From Selected Resume
                </p>
                <p className="mt-1 text-xl font-extrabold text-[#fb852b]">
                  {analysisBreakdown.missingInResumeButInMaster.length} skills
                </p>
                <p className="mt-0.5 text-[10px] text-[#6B6B66]">
                  Already confirmed in your Master Profile—easy to add to this
                  resume
                </p>
              </div>

              <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
                  Target Role Keywords
                </p>
                <p className="mt-1 text-xl font-extrabold text-[#1B1B1B]">
                  {analysisBreakdown.keywords.length} themes
                </p>
                <p className="mt-0.5 text-[10px] text-[#6B6B66]">
                  Suggested terms to reinforce in bullet points
                </p>
              </div>
            </div>

            {/* Detailed Comparison Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Matching Skills */}
              <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3.5">
                <h4 className="text-xs font-extrabold text-[#1B1B1B] flex items-center gap-1.5 mb-2">
                  <FileCheck2 className="h-3.5 w-3.5 text-[#2E7D32]" />
                  <span>Matching Skills in Resume</span>
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {analysisBreakdown.matchingSkills.length === 0 ? (
                    <span className="text-[11px] text-[#6B6B66]">
                      No direct skill overlap detected
                    </span>
                  ) : (
                    analysisBreakdown.matchingSkills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-white border border-[#E2E2DF] px-2.5 py-0.5 text-[11px] font-semibold text-[#1B1B1B]"
                      >
                        {s}
                      </span>
                    ))
                  )}
                </div>
              </div>

              {/* Missing in Resume (Candidate already has them in Master Profile!) */}
              <div className="rounded-xl border border-[#FBC9A1] bg-[#FFF5EC] p-3.5">
                <h4 className="text-xs font-extrabold text-[#1B1B1B] flex items-center gap-1.5 mb-2">
                  <Layers className="h-3.5 w-3.5 text-[#fb852b]" />
                  <span>In Master Profile, Missing in Resume</span>
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {analysisBreakdown.missingInResumeButInMaster.length === 0 ? (
                    <span className="text-[11px] text-[#52524E]">
                      All matching Master Profile skills are already included
                    </span>
                  ) : (
                    analysisBreakdown.missingInResumeButInMaster.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-white border border-[#FBC9A1] px-2.5 py-0.5 text-[11px] font-bold text-[#D96511]"
                      >
                        + Highlight {s}
                      </span>
                    ))
                  )}
                </div>
              </div>

              {/* Skills Candidate Lacks in Both */}
              <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3.5">
                <h4 className="text-xs font-extrabold text-[#1B1B1B] flex items-center gap-1.5 mb-2">
                  <AlertCircle className="h-3.5 w-3.5 text-[#6B6B66]" />
                  <span>Not Yet in Master Profile</span>
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {analysisBreakdown.lackingInBoth.length === 0 ? (
                    <span className="text-[11px] text-[#6B6B66]">
                      You cover all listed core skills for this role
                    </span>
                  ) : (
                    analysisBreakdown.lackingInBoth.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-[#EFEFED] px-2.5 py-0.5 text-[11px] font-semibold text-[#52524E]"
                      >
                        {s}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Formatting & Project Relevance Note */}
            <div className="rounded-xl border border-[#EAEAE7] bg-[#F7F7F5] p-3.5 flex items-start gap-2.5 text-xs text-[#52524E]">
              <ShieldAlert className="h-4 w-4 text-[#fb852b] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-[#1B1B1B]">
                  Resume Formatting & Project Alignment Recommendations
                </p>
                <p className="text-[11px] leading-relaxed">
                  Keep standard single-column section headings, include
                  measurable outcomes on{" "}
                  <span className="font-semibold text-[#1B1B1B]">
                    {analysisBreakdown.relevantProjects
                      .map((p) => p.name)
                      .join(", ") || "your portfolio projects"}
                  </span>
                  , and weave target domain keywords (
                  {analysisBreakdown.keywords.join(", ")}) naturally into your
                  experience and project descriptions. Live LLM job-description
                  parsing will connect here when backend AI analysis endpoints
                  are enabled.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Upload Resume Modal */}
      <ProfileModal
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        title="Upload Role-Specific Resume"
        subtitle="Supported formats: PDF and DOCX. Stored separately without overwriting confirmed profile fields."
        maxWidth="max-w-md"
      >
        <form onSubmit={handleUploadSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Resume Display Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g., AI Engineer Resume - Dec 2026"
              value={newResumeName}
              onChange={(e) => setNewResumeName(e.target.value)}
              className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Target Job Role *
            </label>
            <input
              type="text"
              required
              placeholder="e.g., MERN Stack Developer / Python Engineer"
              value={newTargetRole}
              onChange={(e) => setNewTargetRole(e.target.value)}
              className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Select File (PDF or DOCX) *
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx"
              onChange={handleFilePick}
              className="hidden"
            />
            <div
              onClick={() => fileInputRef.current?.click()}
              className="rounded-2xl border-2 border-dashed border-[#D4D4D0] bg-[#FAFAFA] p-5 text-center hover:border-[#fb852b] transition cursor-pointer"
            >
              <UploadCloud className="mx-auto h-7 w-7 text-[#fb852b]" />
              <p className="mt-1.5 text-xs font-bold text-[#1B1B1B]">
                {selectedFile
                  ? selectedFile.name
                  : "Click to choose a PDF or DOCX file"}
              </p>
              <p className="text-[10px] text-[#6B6B66] mt-0.5">
                Frontend mock upload preview — no external upload yet
              </p>
            </div>
            {fileError && (
              <p className="mt-1 text-[11px] font-semibold text-red-600">
                {fileError}
              </p>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#EFEFED]">
            <button
              type="button"
              onClick={() => setUploadModalOpen(false)}
              className="rounded-xl border border-[#E5E5E2] px-4 py-2 text-xs font-bold text-[#52524E] hover:bg-[#F7F7F5] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#fb852b] px-4 py-2 text-xs font-bold text-white hover:bg-[#e5731d] cursor-pointer"
            >
              Save to Library
            </button>
          </div>
        </form>
      </ProfileModal>

      {/* Preview Resume Modal */}
      <ProfileModal
        isOpen={Boolean(previewResume)}
        onClose={() => setPreviewResume(null)}
        title={previewResume?.resumeName || "Resume Preview"}
        subtitle={
          previewResume
            ? `${previewResume.originalFilename} • Target Role: ${previewResume.targetRole}`
            : ""
        }
      >
        {previewResume && (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
                Extracted Role Summary
              </p>
              <p className="mt-1 text-xs text-[#1B1B1B] leading-relaxed">
                {previewResume.summarySnippet}
              </p>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66] mb-1.5">
                Isolated Extracted Skills (
                {previewResume.extractedSkills.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {previewResume.extractedSkills.map((sk) => (
                  <span
                    key={sk}
                    className="rounded-full border border-[#E2E2DF] bg-[#F4F4F2] px-2.5 py-1 text-xs font-semibold text-[#1B1B1B]"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66] mb-1.5">
                Associated Projects
              </p>
              {previewResume.associatedProjects.length === 0 ? (
                <p className="text-xs text-[#6B6B66]">
                  No projects linked to this resume yet.
                </p>
              ) : (
                <ul className="list-disc pl-4 text-xs text-[#1B1B1B] space-y-1">
                  {previewResume.associatedProjects.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </ProfileModal>
    </div>
  );
};

export default ResumeLibrarySection;
