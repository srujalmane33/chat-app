import { useState } from "react";
import { useAuthActions, useIsLoggingIn } from "../store/useAuthStore";
import AuthImagePattern from "../components/AuthImagePattern";
import { Link } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, MessageSquare, Sparkles } from "lucide-react";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const isLoggingIn = useIsLoggingIn();
  const { login } = useAuthActions();

  const handleSubmit = async (e) => {
    e.preventDefault();
    login(formData);
  };

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(540px,0.95fr)]">
      <div className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
        <div className="w-full max-w-xl">
          <div className="app-frame rounded-[34px] p-5 sm:p-6 lg:p-8">
            <div className="soft-pill rounded-[28px] p-6 sm:p-7">
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <div className="mb-4 flex w-fit items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-primary">
                    <Sparkles className="size-3.5" />
                    Welcome back
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary ring-1 ring-primary/15">
                      <MessageSquare className="size-5" />
                    </div>
                    <div>
                      <h1 className="text-3xl font-semibold tracking-tight">Step back into the room.</h1>
                      <p className="mt-2 text-sm leading-6 text-base-content/65">
                        Sign in to continue your threads, live updates, and visual notes.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block">
                  <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-base-content/45">
                    Email
                  </span>
                  <div className="soft-pill flex items-center gap-3 rounded-[22px] px-4 py-3">
                    <Mail className="size-4 text-primary" />
                    <input
                      type="email"
                      className="w-full bg-transparent text-sm outline-none placeholder:text-base-content/35"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-base-content/45">
                    Password
                  </span>
                  <div className="soft-pill flex items-center gap-3 rounded-[22px] px-4 py-3">
                    <Lock className="size-4 text-primary" />
                    <input
                      type={showPassword ? "text" : "password"}
                      className="w-full bg-transparent text-sm outline-none placeholder:text-base-content/35"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                    <button
                      type="button"
                      className="text-base-content/45 transition-colors hover:text-base-content/75"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </label>

                <button
                  type="submit"
                  className="btn h-13 w-full rounded-[22px] border-0 bg-primary text-primary-content shadow-none"
                  disabled={isLoggingIn}
                >
                  {isLoggingIn ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      <span>Enter Chatty</span>
                      <ArrowRight className="size-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 flex items-center justify-between gap-4 rounded-[22px] bg-base-100/70 px-4 py-3 ring-1 ring-base-300/80">
                <p className="text-sm text-base-content/65">New here? Build your profile and open your first room.</p>
                <Link to="/signup" className="text-sm font-medium text-primary transition-opacity hover:opacity-80">
                  Create account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AuthImagePattern
        title="Your threads are waiting."
        subtitle="Sign back in to keep the conversation moving, catch up on live changes, and return to the same visual workspace."
      />
    </div>
  );
};

export default LoginPage;
