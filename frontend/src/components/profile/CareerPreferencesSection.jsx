import React, { useState, useEffect } from "react";
import { Sliders, Pencil, Check, X } from "lucide-react";

const WORK_MODES = ["Remote", "Hybrid", "On-site"];
const EMPLOYMENT_TYPES = ["Internship", "Full-time", "Part-time", "Contract"];

const CareerPreferencesSection = ({ preferences, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(preferences);

  useEffect(() => {
    setFormData(preferences);
  }, [preferences]);

  const toggleArrayItem = (field, value) => {
    setFormData((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists
          ? prev[field].filter((item) => item !== value)
          : [...prev[field], value],
      };
    });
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
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F2F2F0] text-[#1B1B1B]">
            <Sliders className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-[15px] font-extrabold text-[#1B1B1B]">
              Career Preferences
            </h3>
            <p className="text-[11px] text-[#6B6B66]">
              Target locations, work mode, compensation expectations &
              availability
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Preferred Job Titles (comma-separated)
              </label>
              <input
                type="text"
                placeholder="Software Engineer, Full-Stack Developer"
                value={formData.preferredJobTitles}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    preferredJobTitles: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Preferred Locations (comma-separated)
              </label>
              <input
                type="text"
                placeholder="Bengaluru, Ahmedabad, Remote"
                value={formData.preferredLocations}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    preferredLocations: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Expected Salary / Stipend
              </label>
              <input
                type="text"
                placeholder="e.g., ₹8 LPA or ₹35,000/month"
                value={formData.expectedSalary}
                onChange={(e) =>
                  setFormData({ ...formData, expectedSalary: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Minimum Acceptable Salary / Stipend
              </label>
              <input
                type="text"
                placeholder="e.g., ₹6 LPA or ₹25,000/month"
                value={formData.minimumSalary}
                onChange={(e) =>
                  setFormData({ ...formData, minimumSalary: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Availability
              </label>
              <select
                value={formData.availability}
                onChange={(e) =>
                  setFormData({ ...formData, availability: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              >
                <option value="Immediate">Immediate</option>
                <option value="Within 15 days">Within 15 days</option>
                <option value="Within 30 days">Within 30 days</option>
                <option value="After graduation / semester">
                  After graduation / semester
                </option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Notice Period
              </label>
              <input
                type="text"
                placeholder="e.g., Immediate / 30 days"
                value={formData.noticePeriod}
                onChange={(e) =>
                  setFormData({ ...formData, noticePeriod: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1.5">
                Work Mode Preference
              </label>
              <div className="flex flex-wrap gap-2">
                {WORK_MODES.map((mode) => {
                  const active = formData.workModes.includes(mode);
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => toggleArrayItem("workModes", mode)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition cursor-pointer ${
                        active
                          ? "border-[#fb852b] bg-[#FFF1E5] text-[#D96511]"
                          : "border-[#E2E2DF] bg-[#FAFAFA] text-[#52524E]"
                      }`}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1.5">
                Employment Type
              </label>
              <div className="flex flex-wrap gap-2">
                {EMPLOYMENT_TYPES.map((type) => {
                  const active = formData.employmentTypes.includes(type);
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => toggleArrayItem("employmentTypes", type)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition cursor-pointer ${
                        active
                          ? "border-[#1B1B1B] bg-[#1B1B1B] text-[#fb852b]"
                          : "border-[#E2E2DF] bg-[#FAFAFA] text-[#52524E]"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B1B1B] cursor-pointer">
            <input
              type="checkbox"
              checked={formData.willingToRelocate}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  willingToRelocate: e.target.checked,
                })
              }
              className="rounded border-[#D4D4D0] text-[#fb852b]"
            />
            <span>Willing to relocate for the right opportunity</span>
          </label>

          <div className="flex justify-end gap-2 pt-2 border-t border-[#EFEFED]">
            <button
              type="button"
              onClick={() => {
                setFormData(preferences);
                setIsEditing(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E2] px-4 py-2 text-xs font-bold text-[#52524E] hover:bg-[#F7F7F5] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              <span>Cancel</span>
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#fb852b] px-4 py-2 text-xs font-bold text-white hover:bg-[#e5731d] cursor-pointer"
            >
              <Check className="h-3.5 w-3.5" />
              <span>Save Preferences</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
              Preferred Titles
            </p>
            <p className="mt-1 text-xs font-semibold text-[#1B1B1B]">
              {preferences.preferredJobTitles || "Not specified"}
            </p>
          </div>

          <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
              Preferred Locations
            </p>
            <p className="mt-1 text-xs font-semibold text-[#1B1B1B]">
              {preferences.preferredLocations || "Not specified"}
            </p>
          </div>

          <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
              Work Mode
            </p>
            <p className="mt-1 text-xs font-semibold text-[#1B1B1B]">
              {preferences.workModes.join(", ") || "Flexible"}
            </p>
          </div>

          <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
              Employment Type
            </p>
            <p className="mt-1 text-xs font-semibold text-[#1B1B1B]">
              {preferences.employmentTypes.join(", ") || "Not specified"}
            </p>
          </div>

          <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
              Expected Compensation
            </p>
            <p className="mt-1 text-xs font-semibold text-[#1B1B1B]">
              {preferences.expectedSalary || "Not specified"}
            </p>
          </div>

          <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
              Minimum Acceptable
            </p>
            <p className="mt-1 text-xs font-semibold text-[#1B1B1B]">
              {preferences.minimumSalary || "Not specified"}
            </p>
          </div>

          <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
              Availability & Notice
            </p>
            <p className="mt-1 text-xs font-semibold text-[#1B1B1B]">
              {preferences.availability}
              {preferences.noticePeriod ? ` • ${preferences.noticePeriod}` : ""}
            </p>
          </div>

          <div className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
              Relocation
            </p>
            <p className="mt-1 text-xs font-semibold text-[#1B1B1B]">
              {preferences.willingToRelocate
                ? "Open to relocation"
                : "Preferred locations only"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerPreferencesSection;
