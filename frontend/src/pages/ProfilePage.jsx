import { useState } from "react";
import { useAuthActions, useAuthUser, useIsUpdatingProfile } from "../store/useAuthStore";
import { Camera, CheckCircle2, Mail, ShieldCheck, Sparkles, User } from "lucide-react";

const ProfilePage = () => {
  const authUser = useAuthUser();
  const isUpdatingProfile = useIsUpdatingProfile();
  const { updateProfile } = useAuthActions();
  const [selectedImg, setSelectedImg] = useState(null);

  const memberSince = authUser?.createdAt
    ? new Date(authUser.createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Unknown";

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  return (
    <div className="min-h-screen px-4 pb-10 pt-24 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="app-frame rounded-[30px] p-5 sm:p-6 lg:p-8">
          <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
            <section className="soft-pill rounded-[28px] p-6 text-center sm:p-7">
              <div className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-primary">
                <Sparkles className="size-3.5" />
                Profile studio
              </div>

              <h1 className="text-3xl font-semibold tracking-tight">Your profile</h1>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-base-content/65">
                Keep your presence sharp so every conversation starts with a clearer signal.
              </p>

              <div className="mt-8 flex flex-col items-center gap-4">
                <div className="relative">
                  <div className="rounded-[32px] bg-primary/8 p-2 ring-1 ring-primary/12">
                    <img
                      src={selectedImg || authUser?.profilePic || "/avatar.png"}
                      alt="Profile"
                      className="size-36 rounded-[26px] object-cover shadow-sm sm:size-40"
                    />
                  </div>
                  <label
                    htmlFor="avatar-upload"
                    className={`
                      absolute -bottom-2 -right-2 flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl
                      bg-primary text-primary-content shadow-lg transition-all duration-200 hover:scale-105
                      ${isUpdatingProfile ? "pointer-events-none animate-pulse" : ""}
                    `}
                  >
                    <Camera className="size-5" />
                    <input
                      type="file"
                      id="avatar-upload"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={isUpdatingProfile}
                    />
                  </label>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl font-semibold tracking-tight">{authUser?.fullName}</h2>
                  <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 text-sm text-emerald-600">
                    <CheckCircle2 className="size-4" />
                    <span>{isUpdatingProfile ? "Uploading avatar..." : "Profile active"}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-3 text-left">
                <div className="soft-pill rounded-2xl p-4">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-base-content/45">Member since</p>
                  <p className="mt-2 text-sm font-medium">{memberSince}</p>
                </div>
                <div className="soft-pill rounded-2xl p-4">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-base-content/45">Status</p>
                  <div className="mt-2 flex items-center gap-2 text-sm font-medium">
                    <ShieldCheck className="size-4 text-primary" />
                    <span>Trusted and ready for chat</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <div className="soft-pill rounded-[28px] p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-base-content/45">
                      Identity
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight">Public details</h2>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-base-content/65">
                      These details shape how you appear across the app and help other people recognize you quickly.
                    </p>
                  </div>

                  <div className="hidden rounded-full bg-base-100/80 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-base-content/50 ring-1 ring-base-300/80 sm:block">
                    Synced
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="soft-pill rounded-[24px] p-5">
                  <div className="flex items-center gap-3 text-sm text-base-content/55">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <User className="size-4" />
                    </div>
                    <span className="uppercase tracking-[0.2em]">Full name</span>
                  </div>
                  <p className="mt-4 text-lg font-medium tracking-tight">{authUser?.fullName}</p>
                </div>

                <div className="soft-pill rounded-[24px] p-5">
                  <div className="flex items-center gap-3 text-sm text-base-content/55">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Mail className="size-4" />
                    </div>
                    <span className="uppercase tracking-[0.2em]">Email</span>
                  </div>
                  <p className="mt-4 break-all text-lg font-medium tracking-tight">{authUser?.email}</p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="soft-pill rounded-[24px] p-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-base-content/45">Photo update</p>
                  <p className="mt-3 text-sm leading-6 text-base-content/65">
                    {isUpdatingProfile
                      ? "Your new avatar is being processed and synced."
                      : "Tap the camera badge on your portrait to refresh your profile image."}
                  </p>
                </div>

                <div className="soft-pill rounded-[24px] p-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-base-content/45">Account health</p>
                  <div className="mt-3 flex items-center gap-2 text-sm font-medium">
                    <CheckCircle2 className="size-4 text-emerald-500" />
                    <span>Everything looks good</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
