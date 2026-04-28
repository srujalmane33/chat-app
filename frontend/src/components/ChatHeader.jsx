import { Circle, X } from "lucide-react";
import { useIsUserOnline } from "../store/useAuthStore";
import { useChatActions, useSelectedUser } from "../store/useChatStore";

const ChatHeader = () => {
  const selectedUser = useSelectedUser();
  const isUserOnline = useIsUserOnline(selectedUser?._id);
  const { setSelectedUser } = useChatActions();

  return (
    <div className="border-b border-base-300/80 bg-base-100/75 px-4 py-3 backdrop-blur-xl sm:px-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="size-11 rounded-2xl relative ring-1 ring-base-300">
              <img src={selectedUser.profilePic || "/avatar.png"} alt={selectedUser.fullName} />
            </div>
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold tracking-tight">{selectedUser.fullName}</h3>
            <div className="mt-1 flex items-center gap-2 text-sm text-base-content/65">
              <Circle className={`size-2.5 fill-current ${isUserOnline ? "text-emerald-500" : "text-base-content/35"}`} />
              <span>{isUserOnline ? "Live now" : "Away right now"}</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setSelectedUser(null)}
          className="btn btn-sm btn-circle border-base-300 bg-base-100/80 shadow-none"
          aria-label="Close conversation"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
};
export default ChatHeader;
