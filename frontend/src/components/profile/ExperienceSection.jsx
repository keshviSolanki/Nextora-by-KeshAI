import React, { useState } from "react";
import { Building2, Plus, Pencil, Trash2, MapPin } from "lucide-react";
import ProfileModal from "./ProfileModal";

const EMPTY_EXPERIENCE = {
  companyName: "",
  jobTitle: "",
  employmentType: "Internship",
  location: "",
  startDate: "",
  endDate: "",
  currentlyWorking: false,
  responsibilities: "",
  achievements: "",
  technologies: "",
};

const ExperienceSection = ({ experienceList, onChange }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_EXPERIENCE);

  const openAdd = () => {
    setEditingId(null);
    setFormData(EMPTY_EXPERIENCE);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      ...item,
      technologies: Array.isArray(item.technologies)
        ? item.technologies.join(", ")
        : item.technologies || "",
    });
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    onChange(experienceList.filter((e) => e.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const techArray = formData.technologies
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      ...formData,
      technologies: techArray,
    };

    if (editingId) {
      onChange(
        experienceList.map((item) =>
          item.id === editingId ? { ...payload, id: editingId } : item,
        ),
      );
    } else {
      onChange([...experienceList, { ...payload, id: `exp-${Date.now()}` }]);
    }
    setModalOpen(false);
  };

  return (
    <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEFED] pb-3.5 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F2F2F0] text-[#1B1B1B]">
            <Building2 className="h-4 w-4" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[15px] font-extrabold text-[#1B1B1B]">
                Work Experience
              </h3>
              <span className="rounded-full bg-[#F7F7F5] border border-[#E5E5E2] px-2 py-0.5 text-[10px] font-semibold text-[#6B6B66]">
                Optional for Freshers
              </span>
            </div>
            <p className="text-[11px] text-[#6B6B66]">
              Internships, full-time roles, freelance or industry engagements
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B1B1B] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#2E2E2E] transition cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5 text-[#fb852b]" />
          <span>Add Experience</span>
        </button>
      </div>

      {experienceList.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D4D4D0] bg-[#FAFAFA] p-6 text-center">
          <p className="text-xs font-bold text-[#1B1B1B]">
            No work experience added yet
          </p>
          <p className="mt-1 max-w-md mx-auto text-[11px] text-[#6B6B66]">
            If you are a student or fresher, you do not need to add work
            experience to reach 100% profile completion. Add internships or
            roles whenever applicable.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {experienceList.map((exp) => (
            <div
              key={exp.id}
              className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm font-extrabold text-[#1B1B1B]">
                    {exp.jobTitle}
                  </h4>
                  <span className="rounded bg-[#EFEFED] px-2 py-0.5 text-[10px] font-bold text-[#262626]">
                    {exp.employmentType}
                  </span>
                  {exp.currentlyWorking && (
                    <span className="rounded-full bg-[#FFF1E5] border border-[#FBC9A1] px-2 py-0.5 text-[10px] font-bold text-[#D96511]">
                      Current Role
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-[#52524E]">
                  <span className="font-bold">{exp.companyName}</span>
                  {exp.location && (
                    <span className="inline-flex items-center gap-1 text-[#6B6B66]">
                      <MapPin className="h-3 w-3" /> {exp.location}
                    </span>
                  )}
                  <span className="text-[11px] text-[#6B6B66]">
                    {exp.startDate || "Start"} –{" "}
                    {exp.currentlyWorking ? "Present" : exp.endDate || "End"}
                  </span>
                </div>

                {exp.responsibilities && (
                  <p className="text-xs text-[#2E2E2E] leading-relaxed">
                    <span className="font-bold">Responsibilities: </span>
                    {exp.responsibilities}
                  </p>
                )}

                {exp.achievements && (
                  <p className="text-xs text-[#2E2E2E] leading-relaxed">
                    <span className="font-bold text-[#D96511]">
                      Key Impact:{" "}
                    </span>
                    {exp.achievements}
                  </p>
                )}

                {exp.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#E2E2DF] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#262626]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(exp)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E5E2] bg-white text-[#52524E] hover:border-[#fb852b] hover:text-[#D96511] cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(exp.id)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E5E2] bg-white text-[#52524E] hover:border-red-300 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <ProfileModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Experience" : "Add Work Experience"}
        subtitle="Document internships, full-time positions, or freelance contracts."
      >
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Company Name *
              </label>
              <input
                type="text"
                required
                placeholder="Company or Organization"
                value={formData.companyName}
                onChange={(e) =>
                  setFormData({ ...formData, companyName: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Job Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Software Developer Intern"
                value={formData.jobTitle}
                onChange={(e) =>
                  setFormData({ ...formData, jobTitle: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Employment Type
              </label>
              <select
                value={formData.employmentType}
                onChange={(e) =>
                  setFormData({ ...formData, employmentType: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              >
                <option value="Internship">Internship</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Freelance">Freelance</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Location
              </label>
              <input
                type="text"
                placeholder="e.g., Bengaluru / Remote"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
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
                type="month"
                disabled={formData.currentlyWorking}
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs disabled:bg-[#F2F2F0] focus:border-[#fb852b] focus:outline-none"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B1B1B] cursor-pointer">
            <input
              type="checkbox"
              checked={formData.currentlyWorking}
              onChange={(e) =>
                setFormData({ ...formData, currentlyWorking: e.target.checked })
              }
              className="rounded border-[#D4D4D0] text-[#fb852b]"
            />
            <span>I currently work here</span>
          </label>

          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Responsibilities
            </label>
            <textarea
              rows={2}
              placeholder="Core engineering tasks and ownership..."
              value={formData.responsibilities}
              onChange={(e) =>
                setFormData({ ...formData, responsibilities: e.target.value })
              }
              className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Achievements
            </label>
            <textarea
              rows={2}
              placeholder="Measurable outcomes, optimizations, or deliverables..."
              value={formData.achievements}
              onChange={(e) =>
                setFormData({ ...formData, achievements: e.target.value })
              }
              className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Technologies Used (comma-separated)
            </label>
            <input
              type="text"
              placeholder="React, Node.js, PostgreSQL, Docker"
              value={formData.technologies}
              onChange={(e) =>
                setFormData({ ...formData, technologies: e.target.value })
              }
              className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
            />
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
              Save Experience
            </button>
          </div>
        </form>
      </ProfileModal>
    </div>
  );
};

export default ExperienceSection;
