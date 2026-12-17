import React, { useState, useEffect, useMemo } from "react";
import {
  LayoutGrid,
  User,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Code2,
  Sliders,
  FileText,
} from "lucide-react";

import ProfileHeader from "./ProfileHeader.jsx";
import ProfileOverview from "./ProfileOverview.jsx";
import PersonalInfoSection from "./PersonalInfoSection.jsx";
import ProfessionalInfoSection from "./ProfessionalInfoSection.jsx";
import EducationSection from "./EducationSection.jsx";
import ExperienceSection from "./ExperienceSection.jsx";
import ProjectsSection from "./ProjectsSection.jsx";
import SkillsSection from "./SkillsSection.jsx";
import CertificationsSection from "./CertificationsSection.jsx";
import CareerPreferencesSection from "./CareerPreferencesSection.jsx";
import ResumeLibrarySection from "./ResumeLibrarySection.jsx";

const SUB_TABS = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "personal", label: "Personal & Pro", icon: User },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "skills", label: "Skills & Certs", icon: Code2 },
  { id: "preferences", label: "Preferences", icon: Sliders },
  { id: "resumes", label: "Resume Library", icon: FileText },
];

const MasterProfile = ({
  user,
  initialSubTab = "overview",
  profileData,
  onUpdateProfileData,
  onSyncDashboardSkills,
}) => {
  const [activeSubTab, setActiveSubTab] = useState(initialSubTab);
  const [forceEditPersonal, setForceEditPersonal] = useState(false);

  useEffect(() => {
    setActiveSubTab(initialSubTab);
  }, [initialSubTab]);

  const {
    personalInfo,
    professionalInfo,
    educationList,
    experienceList,
    projects,
    skills,
    certifications,
    preferences,
    resumes,
  } = profileData;

  const updateField = (key, value) => {
    onUpdateProfileData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSkillsChange = (updatedSkills) => {
    updateField("skills", updatedSkills);
    if (onSyncDashboardSkills) {
      const confirmedNames = updatedSkills
        .filter((s) => s.confirmed)
        .map((s) => s.name);
      onSyncDashboardSkills(confirmedNames);
    }
  };

  const handleSendSuggestionsToProfile = (extractedSkillNames) => {
    const existingLower = new Set(skills.map((s) => s.name.toLowerCase()));
    const newSuggestions = extractedSkillNames
      .filter((name) => !existingLower.has(name.toLowerCase()))
      .map((name, idx) => ({
        id: `sk-sug-${Date.now()}-${idx}`,
        name,
        category: "Other skills",
        proficiency: "Intermediate",
        years: "",
        source: "Resume extracted",
        confirmed: false,
      }));

    if (newSuggestions.length > 0) {
      updateField("skills", [...skills, ...newSuggestions]);
    }
    setActiveSubTab("skills");
  };

  const completion = useMemo(() => {
    const confirmedSkillCount = skills.filter((s) => s.confirmed).length;
    const checks = [
      {
        id: "identity",
        label: "Complete phone & location in Personal Info",
        done: Boolean(
          personalInfo.fullName &&
          personalInfo.email &&
          (personalInfo.phone ||
            personalInfo.city ||
            personalInfo.currentLocation),
        ),
        tab: "personal",
      },
      {
        id: "links",
        label: "Add LinkedIn, GitHub, or Portfolio URL",
        done: Boolean(
          personalInfo.linkedinUrl ||
          personalInfo.githubUrl ||
          personalInfo.portfolioUrl,
        ),
        tab: "personal",
      },
      {
        id: "summary",
        label: "Write your Professional Summary",
        done: Boolean(
          professionalInfo.headline &&
          professionalInfo.summary.trim().length >= 15,
        ),
        tab: "personal",
      },
      {
        id: "education",
        label: "Add at least one Education record",
        done: educationList.length > 0,
        tab: "education",
      },
      {
        id: "projects",
        label: "Showcase at least one Portfolio Project",
        done: projects.length > 0,
        tab: "projects",
      },
      {
        id: "skills",
        label: "Confirm at least 3 Technical Skills",
        done: confirmedSkillCount >= 3,
        tab: "skills",
      },
      {
        id: "preferences",
        label: "Set Career Preferences & Work Mode",
        done: Boolean(
          preferences.preferredJobTitles && preferences.workModes.length > 0,
        ),
        tab: "preferences",
      },
      {
        id: "resumes",
        label: "Maintain at least one Resume in Library",
        done: resumes.length > 0,
        tab: "resumes",
      },
    ];

    const completedCount = checks.filter((c) => c.done).length;
    const percentage = Math.round((completedCount / checks.length) * 100);
    const missingItems = checks.filter((c) => !c.done);

    return {
      percentage,
      completedCount,
      totalCount: checks.length,
      missingItems,
    };
  }, [
    personalInfo,
    professionalInfo,
    educationList,
    projects,
    skills,
    preferences,
    resumes,
  ]);

  const confirmedSkillsCount = skills.filter((s) => s.confirmed).length;

  return (
    <div className="space-y-4 pb-4">
      <ProfileHeader
        user={user}
        personalInfo={personalInfo}
        professionalInfo={professionalInfo}
        completion={completion}
        stats={{
          resumes: resumes.length,
          skills: confirmedSkillsCount,
          projects: projects.length,
        }}
        onEditProfile={() => {
          setActiveSubTab("personal");
          setForceEditPersonal(true);
        }}
      />

      <div className="sticky top-0 z-20 rounded-2xl border border-[#E5E5E2] bg-white/95 p-1.5 backdrop-blur-md shadow-2xs overflow-x-auto">
        <div className="flex items-center gap-1 min-w-max">
          {SUB_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSubTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
                  isActive
                    ? "bg-[#1B1B1B] text-[#fb852b] shadow-2xs"
                    : "text-[#52524E] hover:bg-[#F4F4F2] hover:text-[#1B1B1B]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeSubTab === "overview" && (
        <ProfileOverview
          completion={completion}
          skills={skills}
          educationCount={educationList.length}
          experienceCount={experienceList.length}
          projectsCount={projects.length}
          resumesCount={resumes.length}
          onJumpToSection={(tabId) => setActiveSubTab(tabId)}
        />
      )}

      {activeSubTab === "personal" && (
        <div className="space-y-4">
          <PersonalInfoSection
            personalInfo={personalInfo}
            onSave={(val) => updateField("personalInfo", val)}
            forceEdit={forceEditPersonal}
            onCancelForceEdit={() => setForceEditPersonal(false)}
          />
          <ProfessionalInfoSection
            professionalInfo={professionalInfo}
            onSave={(val) => updateField("professionalInfo", val)}
          />
        </div>
      )}

      {activeSubTab === "education" && (
        <EducationSection
          educationList={educationList}
          onChange={(val) => updateField("educationList", val)}
        />
      )}

      {activeSubTab === "experience" && (
        <ExperienceSection
          experienceList={experienceList}
          onChange={(val) => updateField("experienceList", val)}
        />
      )}

      {activeSubTab === "projects" && (
        <ProjectsSection
          projects={projects}
          onChange={(val) => updateField("projects", val)}
        />
      )}

      {activeSubTab === "skills" && (
        <div className="space-y-4">
          <SkillsSection skills={skills} onChange={handleSkillsChange} />
          <CertificationsSection
            certifications={certifications}
            onChange={(val) => updateField("certifications", val)}
          />
        </div>
      )}

      {activeSubTab === "preferences" && (
        <CareerPreferencesSection
          preferences={preferences}
          onSave={(val) => updateField("preferences", val)}
        />
      )}

      {activeSubTab === "resumes" && (
        <ResumeLibrarySection
          resumes={resumes}
          onResumesChange={(val) => updateField("resumes", val)}
          masterSkills={skills}
          projects={projects}
          onSendSuggestionsToProfile={handleSendSuggestionsToProfile}
        />
      )}
    </div>
  );
};

export default MasterProfile;
