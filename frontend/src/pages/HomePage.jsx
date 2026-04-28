import SideBar from "../components/SideBar";
import ChatContainer from "../components/ChatContainer";
import NoChatSelected from "../components/NoChatSelected";

import { useSelectedUser } from "../store/useChatStore";

const HomePage = () => {
const selectedUser = useSelectedUser();


  return (
    <div className="min-h-screen bg-base-200">
      <div className="mx-auto flex max-w-7xl justify-center px-4 pb-5 pt-24 sm:px-6">
        <div className="app-frame w-full max-w-6xl rounded-[28px] h-[calc(100vh-7.5rem)]">
          <div className="flex h-full overflow-hidden rounded-[28px]">
            <SideBar />
            
            {!selectedUser ? <NoChatSelected /> : <ChatContainer />}

          </div>

        </div>
      </div>
      
</div>
  )
}

export default HomePage
