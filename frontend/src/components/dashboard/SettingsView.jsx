import React from "react";
import { ShieldCheck } from "lucide-react";

const SettingsView = ({ user }) => (
  <div className="rounded-2xl border border-[#E5E5E2] bg-white p-5 shadow-2xs space-y-3">
    <h2 className="text-lg font-extrabold text-[#1B1B1B]">Settings</h2>
    <div className="rounded-2xl border border-[#EAEAE7] bg-[#FAFAFA] p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <ShieldCheck className="h-5 w-5 text-[#fb852b]" />
        <div>
          <p className="text-sm font-bold text-[#1B1B1B]">
            Google Account Connected
          </p>
          <p className="text-xs text-[#6B6B66]">
            {user?.email || "user@nextora.ai"}
          </p>
        </div>
      </div>
      <span className="text-xs font-bold text-[#D96511]">Verified</span>
    </div>
  </div>
);

export default SettingsView;
