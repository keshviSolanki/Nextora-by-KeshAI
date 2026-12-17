import React, { useState, useEffect } from "react";
import { User, Pencil, Check, X } from "lucide-react";

const PersonalInfoSection = ({
  personalInfo,
  onSave,
  forceEdit = false,
  onCancelForceEdit,
}) => {
  const [isEditing, setIsEditing] = useState(forceEdit);
  const [formData, setFormData] = useState(personalInfo);

  useEffect(() => {
    setFormData(personalInfo);
  }, [personalInfo]);

  useEffect(() => {
    if (forceEdit) setIsEditing(true);
  }, [forceEdit]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setIsEditing(false);
    if (onCancelForceEdit) onCancelForceEdit();
  };

  const handleCancel = () => {
    setFormData(personalInfo);
    setIsEditing(false);
    if (onCancelForceEdit) onCancelForceEdit();
  };

  const infoItems = [
    { label: "Full Name", value: personalInfo.fullName },
    { label: "Email (Google Auth)", value: personalInfo.email },
    { label: "Phone Number", value: personalInfo.phone },
    { label: "Date of Birth", value: personalInfo.dob },
    { label: "Current Location", value: personalInfo.currentLocation },
    { label: "City", value: personalInfo.city },
    { label: "State", value: personalInfo.state },
    { label: "Country", value: personalInfo.country },
    { label: "LinkedIn URL", value: personalInfo.linkedinUrl },
    { label: "GitHub URL", value: personalInfo.githubUrl },
    { label: "Portfolio URL", value: personalInfo.portfolioUrl },
  ];

  return (
    <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs">
      <div className="flex items-center justify-between border-b border-[#EFEFED] pb-3.5 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F2F2F0] text-[#1B1B1B]">
            <User className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-[15px] font-extrabold text-[#1B1B1B]">
              Personal Information
            </h3>
            <p className="text-[11px] text-[#6B6B66]">
              Core identity & public developer links (protected from resume
              overwrites)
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="w-full rounded-xl border border-[#D4D4D0] bg-[#F7F7F5] px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Date of Birth (Optional)
              </label>
              <input
                type="date"
                value={formData.dob}
                onChange={(e) => handleChange("dob", e.target.value)}
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Current Location
              </label>
              <input
                type="text"
                placeholder="e.g., Ahmedabad, Gujarat"
                value={formData.currentLocation}
                onChange={(e) =>
                  handleChange("currentLocation", e.target.value)
                }
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                City
              </label>
              <input
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={(e) => handleChange("city", e.target.value)}
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                State
              </label>
              <input
                type="text"
                placeholder="State"
                value={formData.state}
                onChange={(e) => handleChange("state", e.target.value)}
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Country
              </label>
              <input
                type="text"
                placeholder="Country"
                value={formData.country}
                onChange={(e) => handleChange("country", e.target.value)}
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                LinkedIn URL
              </label>
              <input
                type="url"
                placeholder="https://linkedin.com/in/username"
                value={formData.linkedinUrl}
                onChange={(e) => handleChange("linkedinUrl", e.target.value)}
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                GitHub URL
              </label>
              <input
                type="url"
                placeholder="https://github.com/username"
                value={formData.githubUrl}
                onChange={(e) => handleChange("githubUrl", e.target.value)}
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <label className="block text-[11px] font-bold text-[#52524E] mb-1">
                Portfolio URL
              </label>
              <input
                type="url"
                placeholder="https://yourportfolio.dev"
                value={formData.portfolioUrl}
                onChange={(e) => handleChange("portfolioUrl", e.target.value)}
                className="w-full rounded-xl border border-[#D4D4D0] bg-white px-3 py-2 text-xs text-[#1B1B1B] focus:border-[#fb852b] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EFEFED]">
            <button
              type="button"
              onClick={handleCancel}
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {infoItems.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#EAEAE7] bg-[#FAFAFA] px-3.5 py-2.5"
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B66]">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#1B1B1B] truncate">
                {item.value || (
                  <span className="text-[#9E9E98] font-normal">Not added</span>
                )}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PersonalInfoSection;
