import React from "react";
import CompanyLogo from "../shared/CompanyLogo";

const JobsView = ({ jobs, onApply }) => (
  <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs space-y-3.5">
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-extrabold text-[#1B1B1B]">
        All Matched Job Opportunities
      </h2>
      <span className="text-xs font-bold text-[#fb852b]">
        {jobs.length} Available
      </span>
    </div>
    <div className="space-y-3">
      {jobs.map((job) => (
        <div
          key={job.id}
          className="rounded-2xl border border-[#EAEAE7] bg-[#FAFAFA] p-4 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E5E2] bg-white">
              <CompanyLogo type={job.logoType} />
            </div>
            <div>
              <h4 className="text-[15px] font-extrabold text-[#1B1B1B]">
                {job.title}
              </h4>
              <p className="text-xs text-[#6B6B66]">
                {job.company} • {job.location} • {job.type} ({job.mode})
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#FFF1E5] px-3 py-0.5 text-xs font-bold text-[#D96511]">
              {job.match}%
            </span>
            <button
              onClick={() => onApply(job.id)}
              disabled={job.applied}
              className={`rounded-xl px-4 py-1.5 text-xs font-bold cursor-pointer ${
                job.applied
                  ? "bg-[#EFEFED] text-[#262626] border border-[#DCDCD8]"
                  : "bg-[#fb852b] text-white hover:bg-[#e5731d]"
              }`}
            >
              {job.applied ? "Applied ✓" : "Apply Now"}
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default JobsView;
