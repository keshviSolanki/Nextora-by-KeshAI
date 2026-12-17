import React, { useState, useEffect } from "react";
import { Briefcase, Pencil, Check, X, Plus } from "lucide-react";

const EMPLOYMENT_STATUS_OPTIONS = [
  "Student",
  "Fresher",
  "Working professional",
  "Currently unemployed",
];

const CAREER_LEVEL_OPTIONS = [
  "Student",
  "Entry level",
  "Junior",
  "Mid-level",
  "Senior",
];

const ProfessionalInfoSection = ({ professionalInfo, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(professionalInfo);
  const [roleInput, setRoleInput] = useState("");

  useEffect(() => {
    setFormData(professionalInfo);
  }, [professionalInfo]);

  const handleAddRole = () => {
    const trimmed = roleInput.trim();
    if (trimmed && !formData.preferredJobTitles.includes(trimmed)) {
      setFormData((prev) => ({
        ...prev,
        preferredJobTitles: [...prev.preferredJobTitles, trimmed],
      }));
      setRoleInput("");
    }
  };

  const handleRemoveRole = (role) => {
    setFormData((prev) => ({
      ...prev,
      preferredJobTitles: prev.preferredJobTitles.filter((r) => r !== role),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setIsEditing(false);
  };

  return (
    <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs">
      <div className="flex items-center justify-between border-b border-[#EFEFED] pb-3.5 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#fb852b]">
            <Briefcase className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-[15px] font-extrabold text-[#1B1B1B]">
              Professional Information
            </h3>
            <p className="text-[11px] text-[#6B6B66]">
              Career positioning, summary & target role level
            </p>
          </div>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E2] bg-[#FAFAFA] px-3 py-1.5 text-xs font-bold text-[#1B1B1B] hover:border-[#fb852b] hover:text-[#D96511] transition cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>Edit</span>
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Professional Headline
              </label>
              <input
                type="text"
                placeholder="e.g., Full-Stack Software Developer | React, FastAPI & AI"
                value={formData.headline}
                onChange={(e) =>
                  setFormData({ ...formData, headline: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Current Job Title
              </label>
              <input
                type="text"
                placeholder="e.g., Software Engineering Student"
                value={formData.currentJobTitle}
                onChange={(e) =>
                  setFormData({ ...formData, currentJobTitle: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Total Experience (Years)
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                placeholder="0"
                value={formData.totalExperienceYears}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    totalExperienceYears: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Employment Status
              </label>
              <select
                value={formData.employmentStatus}
                onChange={(e) =>
                  setFormData({ ...formData, employmentStatus: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              >
                {EMPLOYMENT_STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Career Level
              </label>
              <select
                value={formData.careerLevel}
                onChange={(e) =>
                  setFormData({ ...formData, careerLevel: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              >
                {CAREER_LEVEL_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Professional Summary
            </label>
            <textarea
              rows={3}
              placeholder="Write a concise summary of your technical strengths, projects, and career focus..."
              value={formData.summary}
              onChange={(e) =>
                setFormData({ ...formData, summary: e.target.value })
              }
              className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
            />
          </div>

          {/* Preferred Job Titles Tag Input */}
          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Preferred Job Titles
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {formData.preferredJobTitles.map((role) => (
                <span
                  key={role}
                  className="inline-flex items-center gap-1 rounded-full border border-[#FBC9A1] bg-[#FFF1E5] px-2.5 py-1 text-[11px] font-bold text-[#D96511]"
                >
                  {role}
                  <button
                    type="button"
                    onClick={() => handleRemoveRole(role)}
                    className="hover:text-[#1B1B1B] cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2 max-w-md">
              <input
                type="text"
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddRole();
                  }
                }}
                placeholder="Add target title (e.g., Frontend Engineer)"
                className="flex-1 rounded-xl border border-[#D4D4D0] bg-white px-3 py-1.5 text-xs focus:border-[#fb852b] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddRole}
                className="inline-flex items-center gap-1 rounded-xl bg-[#1B1B1B] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 text-[#fb852b]" />
                <span>Add</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EFEFED]">
            <button
              type="button"
              onClick={() => {
                setFormData(professionalInfo);
                setIsEditing(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E2] bg-white px-4 py-2 text-xs font-bold text-[#52524E] hover:bg-[#F7F7F5] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              <span>Cancel</span>
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#fb852b] px-4 py-2 text-xs font-bold text-white hover:bg-[#e5731d] cursor-pointer"
            >
              <Check className="h-3.5 w-3.5" />
              <span>Confirm & Save</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] px-3.5 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
                Current Role / Status
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#1B1B1B]">
                {professionalInfo.currentJobTitle ||
                  professionalInfo.employmentStatus}
              </p>
            </div>
            <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] px-3.5 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
                Employment Status
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#1B1B1B]">
                {professionalInfo.employmentStatus}
              </p>
            </div>
            <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] px-3.5 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
                Career Level
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#1B1B1B]">
                {professionalInfo.careerLevel}
              </p>
            </div>
            <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] px-3.5 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
                Total Experience
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#1B1B1B]">
                {Number(professionalInfo.totalExperienceYears) > 0
                  ? `${professionalInfo.totalExperienceYears} yrs`
                  : "Fresher / 0 yrs"}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
              Professional Summary
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#2E2E2E]">
              {professionalInfo.summary || (
                <span className="text-[#9E9E98]">
                  No summary added yet. Click Edit to add a brief overview of
                  your background.
                </span>
              )}
            </p>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66] mb-1.5">
              Preferred Job Titles
            </p>
            {professionalInfo.preferredJobTitles.length === 0 ? (
              <p className="text-xs text-[#9E9E98]">No target titles set</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {professionalInfo.preferredJobTitles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-[#FBC9A1] bg-[#FFF1E5] px-3 py-1 text-xs font-bold text-[#D96511]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfessionalInfoSection;
