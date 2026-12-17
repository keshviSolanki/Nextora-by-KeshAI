import React from "react";

const NotificationsView = () => (
  <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs space-y-2.5">
    <h2 className="text-lg font-extrabold text-[#1B1B1B]">Notifications</h2>
    {[
      "Google Software Engineer role is a 95% match for your profile.",
      "Microsoft posted a new Remote Frontend Developer opening.",
      "Your React assessment badge was verified.",
    ].map((n, i) => (
      <div
        key={i}
        className="rounded-2xl border border-[#EAEAE7] bg-[#FAFAFA] p-3.5 text-xs font-medium text-[#2E2E2E] flex items-center gap-2.5"
      >
        <span className="h-2 w-2 rounded-full bg-[#fb852b]" />
        {n}
      </div>
    ))}
  </div>
);

export default NotificationsView;
