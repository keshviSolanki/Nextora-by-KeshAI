import React, { useState, useMemo } from "react";
import {
  Code2,
  Plus,
  Search,
  Pencil,
  Trash2,
  Check,
  X,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { SKILL_CATEGORIES } from "../../data/mockData";
import ProfileModal from "./ProfileModal";

const PROFICIENCY_LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert"];

const EMPTY_SKILL = {
  name: "",
  category: SKILL_CATEGORIES[0],
  proficiency: "Intermediate",
  years: "",
  source: "Manually added",
  confirmed: true,
};

const SkillsSection = ({ skills, onChange }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_SKILL);

  const suggestedSkills = useMemo(
    () => skills.filter((s) => !s.confirmed),
    [skills],
  );

  const confirmedSkills = useMemo(
    () => skills.filter((s) => s.confirmed),
    [skills],
  );

  const filteredSkills = useMemo(() => {
    return confirmedSkills.filter((skill) => {
      const matchesSearch = skill.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || skill.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [confirmedSkills, searchTerm, selectedCategory]);

  const openAdd = () => {
    setEditingId(null);
    setFormData(EMPTY_SKILL);
    setModalOpen(true);
  };

  const openEdit = (skill) => {
    setEditingId(skill.id);
    setFormData(skill);
    setModalOpen(true);
  };

  const handleConfirmSuggestion = (id) => {
    onChange(skills.map((s) => (s.id === id ? { ...s, confirmed: true } : s)));
  };

  const handleConfirmAllSuggestions = () => {
    onChange(skills.map((s) => ({ ...s, confirmed: true })));
  };

  const handleRemove = (id) => {
    onChange(skills.filter((s) => s.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    if (!trimmedName) return;

    if (editingId) {
      onChange(
        skills.map((s) =>
          s.id === editingId
            ? { ...formData, name: trimmedName, id: editingId, confirmed: true }
            : s,
        ),
      );
    } else {
      const duplicate = skills.find(
        (s) => s.name.toLowerCase() === trimmedName.toLowerCase(),
      );
      if (duplicate) {
        onChange(
          skills.map((s) =>
            s.id === duplicate.id
              ? { ...s, ...formData, name: trimmedName, confirmed: true }
              : s,
          ),
        );
      } else {
        onChange([
          ...skills,
          {
            ...formData,
            name: trimmedName,
            id: `sk-${Date.now()}`,
            confirmed: true,
          },
        ]);
      }
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* AI-Extracted Unconfirmed Suggestions Queue */}
      {suggestedSkills.length > 0 && (
        <div className="rounded-2xl border border-[#FBC9A1] bg-[#FFF5EC] p-4 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#fb852b]" />
              <div>
                <h4 className="text-xs font-extrabold text-[#1B1B1B]">
                  AI-Extracted Skill Suggestions ({suggestedSkills.length})
                </h4>
                <p className="text-[11px] text-[#52524E]">
                  Extracted from uploaded resumes. Review and confirm before
                  adding to your Master Profile.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmAllSuggestions}
              className="rounded-xl bg-[#1B1B1B] px-3 py-1.5 text-[11px] font-bold text-[#fb852b] hover:bg-[#2E2E2E] cursor-pointer"
            >
              Confirm All ({suggestedSkills.length})
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {suggestedSkills.map((skill) => (
              <div
                key={skill.id}
                className="inline-flex items-center gap-2 rounded-xl border border-[#FBC9A1] bg-white px-3 py-1.5 text-xs"
              >
                <div>
                  <span className="font-bold text-[#1B1B1B]">{skill.name}</span>
                  <span className="ml-1.5 text-[10px] text-[#6B6B66]">
                    ({skill.category})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleConfirmSuggestion(skill.id)}
                  title="Confirm skill"
                  className="inline-flex items-center gap-0.5 rounded-lg bg-[#fb852b] px-2 py-0.5 text-[10px] font-bold text-white hover:bg-[#e5731d] cursor-pointer"
                >
                  <Check className="h-3 w-3" /> Confirm
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(skill.id)}
                  title="Dismiss suggestion"
                  className="text-[#6B6B66] hover:text-red-600 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Confirmed Technical Skills Manager */}
      <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEFED] pb-3.5 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F2F2F0] text-[#1B1B1B]">
              <Code2 className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-[15px] font-extrabold text-[#1B1B1B]">
                Technical Skills ({confirmedSkills.length})
              </h3>
              <p className="text-[11px] text-[#6B6B66]">
                Categorized proficiency inventory with source tracking
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#fb852b] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#e5731d] transition cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Skill</span>
          </button>
        </div>

        {/* Search + Category Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-2.5 mb-4">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#737370]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search skills..."
              className="w-full rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] pl-8 pr-3 py-1.5 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] px-3 py-1.5 text-xs font-semibold text-[#1B1B1B] focus:border-[#fb852b] focus:bg-white focus:outline-none"
          >
            <option value="All">
              All Categories ({confirmedSkills.length})
            </option>
            {SKILL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Skills Grid */}
        {filteredSkills.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D4D4D0] bg-[#FAFAFA] p-6 text-center">
            <p className="text-xs font-bold text-[#1B1B1B]">
              No matching skills found
            </p>
            <p className="mt-1 text-[11px] text-[#6B6B66]">
              Try clearing your filter or add a new skill to this category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] p-3 flex items-start justify-between gap-2 hover:border-[#fb852b]/50 hover:bg-white transition"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#fb852b] shrink-0" />
                    <h4 className="text-xs font-extrabold text-[#1B1B1B] truncate">
                      {skill.name}
                    </h4>
                  </div>
                  <p className="text-[10px] text-[#6B6B66] mt-0.5 truncate">
                    {skill.category}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px]">
                    <span className="rounded bg-[#1B1B1B] px-2 py-0.5 font-bold text-white">
                      {skill.proficiency}
                    </span>
                    {skill.years && (
                      <span className="rounded bg-[#EFEFED] px-2 py-0.5 font-semibold text-[#262626]">
                        {skill.years} yrs
                      </span>
                    )}
                    <span className="text-[#8A8A84]">• {skill.source}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEdit(skill)}
                    aria-label="Edit skill"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E5E2] bg-white text-[#52524E] hover:border-[#fb852b] hover:text-[#D96511] cursor-pointer"
                  >
                    <Pencil className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemove(skill.id)}
                    aria-label="Remove skill"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E5E2] bg-white text-[#52524E] hover:border-red-300 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Skill Modal */}
      <ProfileModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Technical Skill" : "Add Technical Skill"}
        subtitle="Specify category and proficiency level for accurate role matching."
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Skill Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g., TypeScript, PyTorch, AWS"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#52524E] mb-1">
              Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
            >
              {SKILL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Proficiency Level
              </label>
              <select
                value={formData.proficiency}
                onChange={(e) =>
                  setFormData({ ...formData, proficiency: e.target.value })
                }
                className="w-full rounded-xl border border-[#D4D4D0] px-3 py-2 text-xs focus:border-[#fb852b] focus:outline-none"
              >
                {PROFICIENCY_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Years of Exp (Optional)
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                placeholder="e.g., 1.5"
                value={formData.years}
                onChange={(e) =>
                  setFormData({ ...formData, years: e.target.value })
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
              Confirm Skill
            </button>
          </div>
        </form>
      </ProfileModal>
    </div>
  );
};

export default SkillsSection;
