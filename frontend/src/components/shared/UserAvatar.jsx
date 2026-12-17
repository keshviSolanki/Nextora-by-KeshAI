import React, { useState } from "react";

const UserAvatar = ({
  user,
  sizeClass = "h-8 w-8",
  textClass = "text-xs",
  bgClass = "bg-[#1B1B1B] text-[#fb852b]",
  singleInitial = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const initials = user?.name
    ? singleInitial
      ? user.name.trim()[0].toUpperCase()
      : user.name
          .trim()
          .split(/\s+/)
          .map((n) => n[0])
          .slice(0, 2)
          .join("")
          .toUpperCase()
    : "U";

  if (user?.profile_picture && !imgFailed) {
    return (
      <img
        src={user.profile_picture}
        alt={user?.name || "Profile"}
        onError={() => setImgFailed(true)}
        referrerPolicy="no-referrer"
        className={`${sizeClass} shrink-0 rounded-full object-cover border border-[#fb852b]/40`}
      />
    );
  }

  return (
    <div
      className={`flex ${sizeClass} shrink-0 items-center justify-center rounded-full ${bgClass} ${textClass} font-bold`}
    >
      {initials}
    </div>
  );
};

export default UserAvatar;
