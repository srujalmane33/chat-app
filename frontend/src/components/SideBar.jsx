import { useEffect, useState } from "react";
import { useChatActions, useIsUsersLoading, useVisibleUserIds } from "../store/useChatStore";
import SidebarSkeleton from "./skeletons/SideBarSkeleton";
import { Filter, Users } from "lucide-react";
import SidebarUserRow from "./SidebarUserRow";
import { useOnlineUsers } from "../store/useAuthStore";

const SideBar = () => {
    const isUsersLoading = useIsUsersLoading();
    const { getUsers } = useChatActions();
    const onlineUsers = useOnlineUsers();
    
    const [showOnlineOnly, setShowOnlineOnly] = useState(false);
    const filteredUserIds = useVisibleUserIds(showOnlineOnly);

    useEffect(() => {
        getUsers()
    }, [getUsers]); 

if(isUsersLoading) return <SidebarSkeleton/>
    


  return (
      <aside className="sidebar-surface flex h-full w-[88px] flex-col border-r border-base-300/75 lg:w-[320px] transition-all duration-200">
          <div className="border-b border-base-300/75 p-4 lg:p-5">
              <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
                    <Users className="size-5" />
                  </div>
                  <div className="hidden min-w-0 lg:block">
                    <p className="text-sm font-semibold tracking-tight">Contacts</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-base-content/45">
                      {onlineUsers.length} live now
                    </p>
                  </div>
              </div>

              <div className="mt-4 hidden lg:flex items-center justify-between rounded-2xl bg-base-100/70 px-3 py-2 ring-1 ring-base-300/80">
                <div className="flex items-center gap-2 text-sm text-base-content/70">
                  <Filter className="size-4 text-primary" />
                  <span>Online only</span>
                </div>
                <input
                  type="checkbox"
                  className="toggle toggle-sm"
                  checked={showOnlineOnly}
                  onChange={(e) => setShowOnlineOnly(e.target.checked)}
                  aria-label="Toggle online contacts"
                />
              </div>
          </div>

          <div className="overflow-y-auto px-3 py-3 lg:px-4">
                  {filteredUserIds.map((userId) => (
          <SidebarUserRow key={userId} userId={userId} />
        ))}
        </div>
   </aside>
  )
}

export default SideBar
