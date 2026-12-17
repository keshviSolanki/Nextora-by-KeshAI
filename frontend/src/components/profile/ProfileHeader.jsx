import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Pencil,
  CheckCircle2,
  FileText,
  Code2,
  FolderGit2,
} from "lucide-react";
import UserAvatar from "../shared/UserAvatar";

const LinkedinIcon = ({ className = "h-3.5 w-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
  </svg>
);

const GithubIcon = ({ className = "h-3.5 w-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
  </svg>
);

const ProfileHeader = ({
  user,
  personalInfo,
  professionalInfo,
  completion,
  stats,
  onEditProfile,
}) => {
  const displayName =
    personalInfo.fullName?.trim() || user?.name || "Nextora Candidate";
  const displayEmail =
    personalInfo.email?.trim() || user?.email || "No email provided";

  const locationParts = [
    personalInfo.city,
    personalInfo.state,
    personalInfo.country,
  ].filter(Boolean);
  const displayLocation =
    locationParts.length > 0
      ? locationParts.join(", ")
      : personalInfo.currentLocation || "Location not set";

  const avatarUser = {
    name: displayName,
    profile_picture: user?.profile_picture,
  };

  return (
    <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 sm:p-6 shadow-2xs">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
        {/* Left: Avatar + Identity + Contact + Socials */}
        <div className="flex flex-col sm:flex-row items-start gap-4 min-w-0">
          <div className="relative shrink-0">
            <UserAvatar
              user={avatarUser}
              sizeClass="h-20 w-20"
              textClass="text-2xl"
              bgClass="bg-[#1B1B1B] text-[#fb852b]"
            />
            <span
              title="Authenticated via Google"
              className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#1B1B1B] text-[#fb852b]"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1B1B1B] truncate">
                {displayName}
              </h1>
              {professionalInfo.employmentStatus && (
                <span className="rounded-full border border-[#FBC9A1] bg-[#FFF1E5] px-2.5 py-0.5 text-[11px] font-bold text-[#D96511]">
                  {professionalInfo.employmentStatus}
                </span>
              )}
              {professionalInfo.careerLevel && (
                <span className="rounded-full border border-[#E2E2DF] bg-[#F7F7F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#52524E]">
                  {professionalInfo.careerLevel}
                </span>
              )}
            </div>

            <p className="mt-1 text-sm font-medium text-[#52524E]">
              {professionalInfo.headline ||
                "Add a professional headline to highlight your target role"}
            </p>

            {/* Contact Meta Row */}
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#6B6B66]">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[#fb852b]" />
                <span>{displayEmail}</span>
              </span>

              {personalInfo.phone && (
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#1B1B1B]" />
                  <span>{personalInfo.phone}</span>
                </span>
              )}

              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#1B1B1B]" />
                <span>{displayLocation}</span>
              </span>
            </div>

            {/* External Profile Links (Only shown when provided) */}
            {(personalInfo.linkedinUrl ||
              personalInfo.githubUrl ||
              personalInfo.portfolioUrl) && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {personalInfo.linkedinUrl && (
                  <a
                    href={personalInfo.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E2] bg-[#FAFAFA] px-2.5 py-1 text-xs font-semibold text-[#1B1B1B] hover:border-[#fb852b] hover:text-[#D96511] transition"
                  >
                    <LinkedinIcon className="h-3.5 w-3.5 text-[#fb852b]" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {personalInfo.githubUrl && (
                  <a
                    href={personalInfo.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E2] bg-[#FAFAFA] px-2.5 py-1 text-xs font-semibold text-[#1B1B1B] hover:border-[#fb852b] hover:text-[#D96511] transition"
                  >
                    <GithubIcon className="h-3.5 w-3.5 text-[#1B1B1B]" />
                    <span>GitHub</span>
                  </a>
                )}
                {personalInfo.portfolioUrl && (
                  <a
                    href={personalInfo.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E2] bg-[#FAFAFA] px-2.5 py-1 text-xs font-semibold text-[#1B1B1B] hover:border-[#fb852b] hover:text-[#D96511] transition"
                  >
                    <Globe className="h-3.5 w-3.5 text-[#fb852b]" />
                    <span>Portfolio</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Edit Button + Completion Meter + Quick Stats */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-3.5 shrink-0 lg:w-72">
          <button
            type="button"
            onClick={onEditProfile}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B1B1B] px-4 py-2 text-xs font-bold text-white hover:bg-[#2E2E2E] transition cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5 text-[#fb852b]" />
            <span>Edit Profile</span>
          </button>

          {/* Profile Completion Card */}
          <div className="w-full rounded-xl border border-[#EAEAE7] bg-[#F7F7F5] p-3">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-bold text-[#1B1B1B]">Profile Strength</span>
              <span className="font-extrabold text-[#fb852b]">
                {completion.percentage}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#E5E5E2] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#fb852b] transition-all duration-500"
                style={{ width: `${completion.percentage}%` }}
              />
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5 pt-2 border-t border-[#E5E5E2] text-center">
              <div>
                <p className="text-xs font-extrabold text-[#1B1B1B] flex items-center justify-center gap-1">
                  <FileText className="h-3 w-3 text-[#fb852b]" />
                  {stats.resumes}
                </p>
                <p className="text-[10px] text-[#6B6B66]">Resumes</p>
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#1B1B1B] flex items-center justify-center gap-1">
                  <Code2 className="h-3 w-3 text-[#fb852b]" />
                  {stats.skills}
                </p>
                <p className="text-[10px] text-[#6B6B66]">Skills</p>
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#1B1B1B] flex items-center justify-center gap-1">
                  <FolderGit2 className="h-3 w-3 text-[#fb852b]" />
                  {stats.projects}
                </p>
                <p className="text-[10px] text-[#6B6B66]">Projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
