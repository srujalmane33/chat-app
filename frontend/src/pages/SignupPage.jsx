import { useState } from "react";
import { useAuthActions, useIsSigningUp } from "../store/useAuthStore";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, MessageSquare, Sparkles, User } from "lucide-react";
import { Link } from "react-router-dom";
import AuthImagePattern from "../components/AuthImagePattern";
import toast from "react-hot-toast";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const isSigningUp = useIsSigningUp();
  const { signup } = useAuthActions();

  const validateForm = () => {
    if (!formData.fullName.trim()) return toast.error("Full name is required");
    if (!formData.email.trim()) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(formData.email)) return toast.error("Invalid email format");
    if (!formData.password) return toast.error("Password is required");
    if (formData.password.length < 6) return toast.error("Password must be at least 6 characters");

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const success = validateForm();

    if (success === true) signup(formData);
  };

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[minmax(540px,0.95fr)_minmax(0,1fr)]">
      <AuthImagePattern
        title="Build your presence before the first message."
        subtitle="Create an account to start fresh threads, shape your profile, and step into a workspace that stays visually consistent end to end."
      />

      <div className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
        <div className="w-full max-w-xl">
          <div className="app-frame rounded-[34px] p-5 sm:p-6 lg:p-8">
            <div className="soft-pill rounded-[28px] p-6 sm:p-7">
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <div className="mb-4 flex w-fit items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-primary">
                    <Sparkles className="size-3.5" />
                    Create account
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary ring-1 ring-primary/15">
                      <MessageSquare className="size-5" />
                    </div>
                    <div>
                      <h1 className="text-3xl font-semibold tracking-tight">Start a cleaner workspace.</h1>
                      <p className="mt-2 text-sm leading-6 text-base-content/65">
                        Set up your identity, step into the room, and start your first thread with a sharper interface.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block">
                  <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-base-content/45">
                    Full name
                  </span>
                  <div className="soft-pill flex items-center gap-3 rounded-[22px] px-4 py-3">
                    <User className="size-4 text-primary" />
                    <input
                      type="text"
                      className="w-full bg-transparent text-sm outline-none placeholder:text-base-content/35"
                      placeholder="Your name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>
                </label>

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
                      placeholder="Minimum 6 characters"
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
                  disabled={isSigningUp}
                >
                  {isSigningUp ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      <span>Open my room</span>
                      <ArrowRight className="size-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 flex items-center justify-between gap-4 rounded-[22px] bg-base-100/70 px-4 py-3 ring-1 ring-base-300/80">
                <p className="text-sm text-base-content/65">Already set up? Step right back into your threads.</p>
                <Link to="/login" className="text-sm font-medium text-primary transition-opacity hover:opacity-80">
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
