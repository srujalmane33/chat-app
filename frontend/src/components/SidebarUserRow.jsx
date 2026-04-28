import React from "react";
import { useIsUserOnline } from "../store/useAuthStore";
import { useChatActions, useIsSelectedUser, useUser } from "../store/useChatStore";

const SidebarUserRow = ({ userId }) => {
  const user = useUser(userId);
  const isOnline = useIsUserOnline(userId);
  const isSelected = useIsSelectedUser(userId);
  const { setSelectedUser } = useChatActions();

  if (!user) return null;

  return (
    <button
      onClick={() => setSelectedUser(user)}
      className={`
        mb-2 flex w-full items-center gap-3 rounded-[22px] p-3 text-left transition-all
        hover:bg-base-100/80 hover:shadow-sm
        ${isSelected ? "bg-base-100 shadow-sm ring-1 ring-base-300/90" : ""}
      `}
    >
      <div className="relative mx-auto shrink-0 lg:mx-0">
        <img
          src={user.profilePic || "/avatar.png"}
          alt={user.fullName}
          className="size-12 rounded-2xl object-cover ring-1 ring-base-300"
        />
        {isOnline && (
          <span
            className="absolute bottom-0 right-0 size-3 rounded-full bg-emerald-500 ring-2 ring-base-100"
          />
        )}
      </div>

      <div className="hidden min-w-0 flex-1 lg:block">
        <div className="flex items-center justify-between gap-2">
          <div className="truncate font-medium">{user.fullName}</div>
          {isSelected && (
            <span className="rounded-full bg-primary/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
              Open
            </span>
          )}
        </div>
        <div className="mt-1 text-sm text-base-content/55">{isOnline ? "Available now" : "Quiet mode"}</div>
      </div>
    </button>
  );
};

export default React.memo(SidebarUserRow);
