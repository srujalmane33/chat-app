import { Link } from "react-router-dom";
import { useAuthActions, useAuthUser } from "../store/useAuthStore";
import { LogOut, MessageSquare, Settings, Sparkles, User } from "lucide-react";

const Navbar = () => {
  const authUser = useAuthUser();
  const { logout } = useAuthActions();

  return (
    <header
      className="fixed top-0 z-40 w-full border-b border-base-300/60 bg-base-100/72 backdrop-blur-xl"
    >
      <div className="container mx-auto h-[72px] px-4">
        <div className="flex items-center justify-between h-full">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3 transition-all hover:opacity-90">
              <div className="size-10 rounded-2xl bg-primary/12 text-primary flex items-center justify-center ring-1 ring-primary/15">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="flex flex-col leading-none">
                <h1 className="text-lg font-semibold tracking-tight">Chatty</h1>
                <span className="text-[11px] uppercase tracking-[0.22em] text-base-content/45">
                  Live room
                </span>
              </div>
            </Link>

            <div className="soft-pill hidden md:flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-base-content/70">
              <Sparkles className="size-3.5 text-primary" />
              <span>Signal stays live</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={"/settings"}
              className="btn btn-sm rounded-full border-base-300 bg-base-100/85 gap-2 shadow-none"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </Link>

            {authUser && (
              <>
                <Link to={"/profile"} className="btn btn-sm rounded-full border-base-300 bg-base-100/85 gap-2 shadow-none">
                  <User className="size-5" />
                  <span className="hidden sm:inline">Profile</span>
                </Link>

                <button className="btn btn-sm rounded-full btn-ghost gap-2" onClick={logout}>
                  <LogOut className="size-5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
