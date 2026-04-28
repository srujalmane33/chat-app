import { MessageSquare, Sparkles, Waves } from "lucide-react";

const previewMessages = [
  { id: 1, from: "Mila", text: "Moodboard is in. Feels sharper already.", align: "left" },
  { id: 2, from: "You", text: "Perfect. I am tightening the auth flow next.", align: "right" },
  { id: 3, from: "Noah", text: "The room finally feels cohesive.", align: "left" },
];

const AuthImagePattern = ({ title, subtitle }) => {
  return (
    <div className="hidden lg:flex min-h-screen items-center justify-center px-8 py-10 xl:px-12">
      <div className="app-frame flex h-full min-h-[680px] w-full max-w-2xl flex-col justify-between rounded-[34px] p-8">
        <div>
          <div className="mb-6 flex w-fit items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-primary">
            <Sparkles className="size-3.5" />
            Signal room
          </div>

          <h2 className="max-w-lg text-4xl font-semibold tracking-tight leading-tight">{title}</h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-base-content/65">{subtitle}</p>
        </div>

        <div className="grid gap-5">
          <div className="soft-pill rounded-[28px] p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <MessageSquare className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold tracking-tight">Live conversation</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-base-content/45">Preview flow</p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-600">
                <Waves className="size-3.5" />
                Active
              </div>
            </div>

            <div className="space-y-3">
              {previewMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.align === "right" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-[22px] border px-4 py-3 shadow-sm ${
                      message.align === "right"
                        ? "border-primary/10 bg-primary text-primary-content"
                        : "border-base-300/80 bg-base-100 text-base-content"
                    }`}
                  >
                    <p className="text-[11px] uppercase tracking-[0.2em] opacity-65">{message.from}</p>
                    <p className="mt-2 text-sm leading-6">{message.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-3">
            <div className="soft-pill rounded-[24px] p-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-base-content/45">Fast start</p>
              <p className="mt-3 text-sm leading-6 text-base-content/65">
                Jump straight into your threads without friction.
              </p>
            </div>

            <div className="soft-pill rounded-[24px] p-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-base-content/45">Theme aware</p>
              <p className="mt-3 text-sm leading-6 text-base-content/65">
                The entire room keeps the same visual language from entry to chat.
              </p>
            </div>

            <div className="soft-pill rounded-[24px] p-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-base-content/45">Live presence</p>
              <p className="mt-3 text-sm leading-6 text-base-content/65">
                Presence and messages stay in motion once you are inside.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthImagePattern;
