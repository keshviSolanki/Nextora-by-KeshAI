import React, { useState } from "react";
import { GraduationCap, Plus, Pencil, Trash2 } from "lucide-react";
import ProfileModal from "./ProfileModal";

const EMPTY_EDUCATION = {
  degree: "",
  specialization: "",
  institution: "",
  university: "",
  startYear: "",
  endYear: "",
  currentlyStudying: false,
  grade: "",
  description: "",
};

const EducationSection = ({ educationList, onChange }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_EDUCATION);

  const openAdd = () => {
    setEditingId(null);
    setFormData(EMPTY_EDUCATION);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setFormData(item);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    onChange(educationList.filter((e) => e.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      onChange(
        educationList.map((item) =>
          item.id === editingId ? { ...formData, id: editingId } : item,
        ),
      );
    } else {
      onChange([...educationList, { ...formData, id: `edu-${Date.now()}` }]);
    }
    setModalOpen(false);
  };

  return (
    <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs">
      <div className="flex items-center justify-between border-b border-[#EFEFED] pb-3.5 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF3E8] text-[#fb852b]">
            <GraduationCap className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-[15px] font-extrabold text-[#1B1B1B]">
              Education
            </h3>
            <p className="text-[11px] text-[#6B6B66]">
              Degrees, specializations, institutions & academic scores
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#fb852b] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#e5731d] transition cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Education</span>
        </button>
      </div>

      {educationList.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D4D4D0] bg-[#FAFAFA] p-6 text-center">
          <p className="text-xs font-bold text-[#1B1B1B]">
            No education records added yet
          </p>
          <p className="mt-1 text-[11px] text-[#6B6B66]">
            Add your bachelor&apos;s, master&apos;s, diploma, or relevant
            academic qualifications.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {educationList.map((edu) => (
            <div
              key={edu.id}
              className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm font-extrabold text-[#1B1B1B]">
                    {edu.degree}
                    {edu.specialization ? ` — ${edu.specialization}` : ""}
                  </h4>
                  {edu.currentlyStudying && (
                    <span className="rounded-full bg-[#FFF1E5] border border-[#FBC9A1] px-2 py-0.5 text-[10px] font-bold text-[#D96511]">
                      Currently Studying
                    </span>
                  )}
                </div>

                <p className="text-xs font-semibold text-[#52524E]">
                  {edu.institution}
                  {edu.university ? ` • ${edu.university}` : ""}
                </p>

                <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#6B6B66]">
                  <span>
                    {edu.startYear || "Start"} –{" "}
                    {edu.currentlyStudying ? "Present" : edu.endYear || "End"}
                  </span>
                  {edu.grade && (
                    <span className="rounded bg-[#EFEFED] px-2 py-0.5 font-bold text-[#1B1B1B]">
                      {edu.grade}
                    </span>
                  )}
                </div>

                {edu.description && (
                  <p className="pt-1 text-xs text-[#6B6B66] leading-relaxed">
                    {edu.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(edu)}
                  aria-label="Edit education"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E5E2] bg-white text-[#52524E] hover:border-[#fb852b] hover:text-[#D96511] cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(edu.id)}
                  aria-label="Delete education"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E5E2] bg-white text-[#52524E] hover:border-red-300 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <ProfileModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Education Record" : "Add Education Record"}
        subtitle="Enter your academic details and confirm accuracy."
      >
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Degree *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., B.E. / B.Tech / B.Sc"
                value={formData.degree}
                onChange={(e) =>
                  setFormData({ ...formData, degree: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Specialization / Major
              </label>
              <input
                type="text"
                placeholder="e.g., Information Technology"
                value={formData.specialization}
                onChange={(e) =>
                  setFormData({ ...formData, specialization: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Institution / College *
              </label>
              <input
                type="text"
                required
                placeholder="College or School Name"
                value={formData.institution}
                onChange={(e) =>
                  setFormData({ ...formData, institution: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                University / Board
              </label>
              <input
                type="text"
                placeholder="University Name"
                value={formData.university}
                onChange={(e) =>
                  setFormData({ ...formData, university: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Start Year
              </label>
              <input
                type="text"
                placeholder="e.g., 2023"
                value={formData.startYear}
                onChange={(e) =>
                  setFormData({ ...formData, startYear: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                End Year
              </label>
              <input
                type="text"
                disabled={formData.currentlyStudying}
                placeholder="e.g., 2027"
                value={formData.endYear}
                onChange={(e) =>
                  setFormData({ ...formData, endYear: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs disabled:bg-[#F2F2F0] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                CGPA / Percentage
              </label>
              <input
                type="text"
                placeholder="e.g., 8.8 CGPA or 86%"
                value={formData.grade}
                onChange={(e) =>
                  setFormData({ ...formData, grade: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div className="flex items-center pt-5">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B1B1B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.currentlyStudying}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      currentlyStudying: e.target.checked,
                    })
                  }
                  className="rounded border-[#D4D4D0] text-[#fb852b] focus:ring-[#fb852b]"
                />
                <span>Currently studying here</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Description / Coursework (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="Relevant coursework, honors, or academic activities..."
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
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
              Save Education
            </button>
          </div>
        </form>
      </ProfileModal>
    </div>
  );
};

export default EducationSection;
