import React from "react";

const AssessmentsView = () => (
  <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs space-y-3">
    <h2 className="text-lg font-extrabold text-[#1B1B1B]">Assessment Center</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      <div className="rounded-2xl border border-[#EAEAE7] bg-[#FAFAFA] p-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-extrabold text-[#1B1B1B]">
            React Developer Test
          </p>
          <p className="text-xs text-[#D96511] font-semibold">Score: 94%</p>
        </div>
        <span className="rounded-lg bg-[#FFF1E5] px-3 py-1 text-xs font-bold text-[#D96511]">
          Passed ✓
        </span>
      </div>
      <div className="rounded-2xl border border-[#EAEAE7] bg-[#FAFAFA] p-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-extrabold text-[#1B1B1B]">
            Python & FastAPI Backend
          </p>
          <p className="text-xs text-[#6B6B66]">20 mins • 15 MCQs</p>
        </div>
        <button className="rounded-lg bg-[#fb852b] px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer">
          Start
        </button>
      </div>
    </div>
  </div>
);

export default AssessmentsView;
