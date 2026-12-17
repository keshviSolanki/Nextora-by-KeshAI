import React, { useState } from "react";
import {
  FolderGit2,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  Calendar,
  Sparkles,
} from "lucide-react";
import ProfileModal from "./ProfileModal";

const GithubIcon = ({ className = "h-3 w-3" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
  </svg>
);

const EMPTY_PROJECT = {
  name: "",
  category: "Full-Stack Web Application",
  shortDescription: "",
  detailedDescription: "",
  technologies: "",
  githubUrl: "",
  liveUrl: "",
  thumbnail: "",
  startDate: "",
  endDate: "",
  achievements: "",
  source: "Manually added",
};

const ProjectsSection = ({ projects, onChange }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_PROJECT);
  const [expandedId, setExpandedId] = useState(null);

  const openAdd = () => {
    setEditingId(null);
    setFormData(EMPTY_PROJECT);
    setModalOpen(true);
  };

  const openEdit = (proj) => {
    setEditingId(proj.id);
    setFormData({
      ...proj,
      technologies: Array.isArray(proj.technologies)
        ? proj.technologies.join(", ")
        : proj.technologies || "",
    });
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    onChange(projects.filter((p) => p.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const techArray = formData.technologies
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      ...formData,
      githubUrl: formData.githubUrl.trim(),
      liveUrl: formData.liveUrl.trim(),
      thumbnail: formData.thumbnail.trim(),
      technologies: techArray,
      source: "Manually added",
    };

    if (editingId) {
      onChange(
        projects.map((p) =>
          p.id === editingId ? { ...payload, id: editingId } : p,
        ),
      );
    } else {
      onChange([...projects, { ...payload, id: `proj-${Date.now()}` }]);
    }
    setModalOpen(false);
  };

  return (
    <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs">
      <div className="flex items-center justify-between border-b border-[#EFEFED] pb-3.5 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#fb852b]">
            <FolderGit2 className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-[15px] font-extrabold text-[#1B1B1B]">
              Projects Portfolio ({projects.length})
            </h3>
            <p className="text-[11px] text-[#6B6B66]">
              Highlight your technical builds, architecture, repositories & live
              demos
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#fb852b] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#e5731d] transition cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Project</span>
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D4D4D0] bg-[#FAFAFA] p-7 text-center">
          <p className="text-xs font-bold text-[#1B1B1B]">
            No projects in your portfolio yet
          </p>
          <p className="mt-1 text-[11px] text-[#6B6B66]">
            Add personal, academic, hackathon, or open-source projects with your
            tech stack and verified links.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((proj) => {
            const isExpanded = expandedId === proj.id;
            return (
              <div
                key={proj.id}
                className="rounded-2xl border border-[#EAEAE7] bg-[#FAFAFA] overflow-hidden flex flex-col justify-between transition hover:border-[#fb852b]/60 hover:bg-white hover:shadow-xs"
              >
                <div>
                  {proj.thumbnail && (
                    <div className="h-36 w-full bg-[#1B1B1B] overflow-hidden border-b border-[#EAEAE7]">
                      <img
                        src={proj.thumbnail}
                        alt={proj.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-[#FFF3E8] px-2 py-0.5 text-[10px] font-bold text-[#C95E0E]">
                            {proj.category || "Software Project"}
                          </span>
                          {proj.source === "Resume extracted" && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-[#1B1B1B] px-2 py-0.5 text-[10px] font-semibold text-[#fb852b]">
                              <Sparkles className="h-2.5 w-2.5" /> Extracted
                            </span>
                          )}
                        </div>
                        <h4 className="mt-1.5 text-sm font-extrabold text-[#1B1B1B]">
                          {proj.name}
                        </h4>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEdit(proj)}
                          aria-label="Edit project"
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E5E2] bg-white text-[#52524E] hover:border-[#fb852b] hover:text-[#D96511] cursor-pointer"
                        >
                          <Pencil className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(proj.id)}
                          aria-label="Delete project"
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E5E2] bg-white text-[#52524E] hover:border-red-300 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {(proj.startDate || proj.endDate) && (
                      <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#6B6B66]">
                        <Calendar className="h-3 w-3" />
                        <span>
                          {proj.startDate || "Start"} –{" "}
                          {proj.endDate || "Present"}
                        </span>
                      </p>
                    )}

                    <p className="mt-2 text-xs text-[#2E2E2E] leading-relaxed">
                      {proj.shortDescription}
                    </p>

                    {proj.detailedDescription && (
                      <div className="mt-1.5">
                        {isExpanded && (
                          <p className="text-xs text-[#52524E] leading-relaxed mb-1">
                            {proj.detailedDescription}
                          </p>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : proj.id)
                          }
                          className="text-[11px] font-bold text-[#fb852b] hover:underline cursor-pointer"
                        >
                          {isExpanded
                            ? "Show less"
                            : "Read architecture details"}
                        </button>
                      </div>
                    )}

                    {proj.achievements && (
                      <p className="mt-2 rounded-lg border border-[#EAEAE7] bg-white px-2.5 py-1.5 text-[11px] text-[#52524E]">
                        <span className="font-bold text-[#1B1B1B]">
                          Highlight:{" "}
                        </span>
                        {proj.achievements}
                      </p>
                    )}
                  </div>
                </div>

                {/* Footer: Tech Stack + Conditional Links */}
                <div className="px-4 pb-4 pt-2 border-t border-[#EFEFED] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {proj.technologies?.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#E2E2DF] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#262626]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5E2] bg-white px-2.5 py-1 text-[11px] font-bold text-[#1B1B1B] hover:border-[#1B1B1B] transition"
                      >
                        <GithubIcon className="h-3 w-3" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#1B1B1B] px-2.5 py-1 text-[11px] font-bold text-[#fb852b] hover:bg-[#2E2E2E] transition"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add/Edit Project Modal */}
      <ProfileModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Project" : "Add Portfolio Project"}
        subtitle="Only add verified GitHub or live demo links that belong to this project."
      >
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Project Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Agentic SQL Query Assistant"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Project Category
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              >
                <option value="Full-Stack Web Application">
                  Full-Stack Web Application
                </option>
                <option value="AI / Agentic System">AI / Agentic System</option>
                <option value="Frontend / UI Engineering">
                  Frontend / UI Engineering
                </option>
                <option value="Backend / API Microservice">
                  Backend / API Microservice
                </option>
                <option value="Mobile Application">Mobile Application</option>
                <option value="Developer Tool / Library">
                  Developer Tool / Library
                </option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Start Date
              </label>
              <input
                type="month"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                End Date
              </label>
              <input
                type="text"
                placeholder="e.g., 2026-11 or Present"
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Short Description *
            </label>
            <input
              type="text"
              required
              placeholder="One-line overview of what the project solves"
              value={formData.shortDescription}
              onChange={(e) =>
                setFormData({ ...formData, shortDescription: e.target.value })
              }
              className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Detailed Description
            </label>
            <textarea
              rows={3}
              placeholder="Architecture, database design, APIs, and technical decisions..."
              value={formData.detailedDescription}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  detailedDescription: e.target.value,
                })
              }
              className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Technologies Used (comma-separated) *
            </label>
            <input
              type="text"
              required
              placeholder="React, FastAPI, PostgreSQL, Tailwind CSS"
              value={formData.technologies}
              onChange={(e) =>
                setFormData({ ...formData, technologies: e.target.value })
              }
              className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                GitHub Repository URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://github.com/username/repo"
                value={formData.githubUrl}
                onChange={(e) =>
                  setFormData({ ...formData, githubUrl: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Live Demo URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://your-live-app.com"
                value={formData.liveUrl}
                onChange={(e) =>
                  setFormData({ ...formData, liveUrl: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Project Image / Thumbnail URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={formData.thumbnail}
                onChange={(e) =>
                  setFormData({ ...formData, thumbnail: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Key Achievements
              </label>
              <input
                type="text"
                placeholder="e.g., Reduced API response latency by 40%"
                value={formData.achievements}
                onChange={(e) =>
                  setFormData({ ...formData, achievements: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#EFEFED]">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-[#E5E5E2] px-4 py-2 text-xs font-bold text-[#52524E] hover:bg-[#F7F7F5] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#fb852b] px-4 py-2 text-xs font-bold text-white hover:bg-[#e5731d] cursor-pointer"
            >
              Save Project
            </button>
          </div>
        </form>
      </ProfileModal>
    </div>
  );
};

export default ProjectsSection;
