import React from "react";

const ApplicationsView = ({ jobs }) => {
  const list = jobs.filter((j) => j.applied);

  return (
    <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs space-y-3">
      <h2 className="text-lg font-extrabold text-[#1B1B1B]">
        My Applications ({list.length})
      </h2>
      {list.length === 0 ? (
        <p className="text-xs text-[#6B6B66]">
          No new applications yet. Click &quot;Apply Now&quot; on any job!
        </p>
      ) : (
        list.map((j) => (
          <div
            key={j.id}
            className="rounded-2xl border border-[#EAEAE7] bg-[#FAFAFA] p-4 flex items-center justify-between"
          >
            <div>
              <p className="text-sm font-extrabold text-[#1B1B1B]">{j.title}</p>
              <p className="text-xs text-[#6B6B66]">{j.company}</p>
            </div>
            <span className="rounded-full bg-[#FFF1E5] px-3 py-1 text-xs font-bold text-[#D96511]">
              Submitted ✓
            </span>
          </div>
        ))
      )}
    </div>
  );
};

export default ApplicationsView;
