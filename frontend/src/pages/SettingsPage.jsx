import { THEMES } from "../constants";
import { useThemeStore } from "../store/useThemeStore";
import { Check, Palette, Send, Sparkles, SwatchBook, Wand2 } from "lucide-react";

const PREVIEW_MESSAGES = [
  { id: 1, content: "Can you send the updated direction?", isSent: false, time: "09:10" },
  { id: 2, content: "Already in motion. I cleaned up the layout and tuned the theme.", isSent: true, time: "09:12" },
  { id: 3, content: "Perfect. The whole room feels much sharper now.", isSent: false, time: "09:13" },
];

const THEME_NOTES = {
  light: "Crisp and balanced for long sessions.",
  dark: "Moody contrast for late-night focus.",
  retro: "Warm and tactile with softer edges.",
  cyberpunk: "High-voltage contrast and neon accents.",
  valentine: "Lighter, friendlier, and a bit playful.",
  aqua: "Cool and fresh with airy brightness.",
};

const formatThemeName = (theme) => theme.charAt(0).toUpperCase() + theme.slice(1);

const SettingsPage = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="min-h-screen px-4 pb-10 pt-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="app-frame rounded-[30px] p-5 sm:p-6 lg:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_minmax(0,0.95fr)]">
            <section className="space-y-6">
              <div className="soft-pill rounded-[28px] p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="mb-4 flex w-fit items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-primary">
                      <Sparkles className="size-3.5" />
                      Theme lab
                    </div>
                    <h1 className="text-3xl font-semibold tracking-tight">Tune the room</h1>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-base-content/65">
                      Pick the atmosphere that makes the workspace feel right. Every option updates the app instantly, so you can feel the change instead of guessing.
                    </p>
                  </div>

                  <div className="hidden rounded-full bg-base-100/80 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-base-content/50 ring-1 ring-base-300/80 sm:block">
                    Live preview
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {THEMES.map((themeOption) => {
                  const isActive = theme === themeOption;

                  return (
                    <button
                      key={themeOption}
                      onClick={() => setTheme(themeOption)}
                      className={`
                        group soft-pill rounded-[24px] p-4 text-left transition-all duration-200
                        hover:-translate-y-0.5 hover:shadow-lg
                        ${isActive ? "ring-2 ring-primary/35 bg-base-100/95" : ""}
                      `}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <Palette className="size-4" />
                        </div>

                        {isActive && (
                          <div className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-content">
                            <Check className="size-4" />
                          </div>
                        )}
                      </div>

                      <div className="mt-4">
                        <div className="text-base font-semibold tracking-tight">
                          {formatThemeName(themeOption)}
                        </div>
                        <p className="mt-1 text-sm leading-6 text-base-content/60">
                          {THEME_NOTES[themeOption]}
                        </p>
                      </div>

                      <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-base-300/80" data-theme={themeOption}>
                        <div className="bg-base-100 p-3">
                          <div className="mb-3 flex items-center gap-2">
                            <div className="size-8 rounded-xl bg-primary/15" />
                            <div className="space-y-1">
                              <div className="h-2 w-18 rounded-full bg-base-content/20" />
                              <div className="h-2 w-12 rounded-full bg-base-content/10" />
                            </div>
                          </div>

                          <div className="grid grid-cols-4 gap-2">
                            <div className="h-8 rounded-xl bg-primary" />
                            <div className="h-8 rounded-xl bg-secondary" />
                            <div className="h-8 rounded-xl bg-accent" />
                            <div className="h-8 rounded-xl bg-neutral" />
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="space-y-6">
              <div className="soft-pill rounded-[28px] p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <SwatchBook className="size-5" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-base-content/45">Current mood</p>
                    <h2 className="mt-1 text-2xl font-semibold tracking-tight">{formatThemeName(theme)}</h2>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-base-content/65">
                  {THEME_NOTES[theme]} You can bounce between themes anytime without affecting messages or account data.
                </p>
              </div>

              <div className="soft-pill rounded-[28px] p-4 sm:p-5" data-theme={theme}>
                <div className="app-frame overflow-hidden rounded-[26px]">
                  <div className="border-b border-base-300/80 bg-base-100/75 px-4 py-3 backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/15 text-primary-content ring-1 ring-primary/15">
                          <span className="text-sm font-semibold text-primary">J</span>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold tracking-tight">Jordan Hale</h3>
                          <p className="text-xs text-base-content/60">Online now</p>
                        </div>
                      </div>

                      <div className="rounded-full bg-base-100/85 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-base-content/45 ring-1 ring-base-300/80">
                        Preview
                      </div>
                    </div>
                  </div>

                  <div className="chat-stream space-y-4 bg-base-100 px-4 py-5">
                    {PREVIEW_MESSAGES.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.isSent ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`
                            max-w-[85%] rounded-[22px] border px-4 py-3 shadow-sm
                            ${message.isSent
                              ? "border-primary/10 bg-primary text-primary-content"
                              : "border-base-300/80 bg-base-100 text-base-content"}
                          `}
                        >
                          <p className="text-sm leading-6">{message.content}</p>
                          <p
                            className={`
                              mt-2 text-[10px] uppercase tracking-[0.2em]
                              ${message.isSent ? "text-primary-content/75" : "text-base-content/45"}
                            `}
                          >
                            {message.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="composer-surface bg-base-100 px-4 pb-4 pt-3">
                    <div className="soft-pill flex items-end gap-2 rounded-[24px] p-2 sm:p-3">
                      <button type="button" className="btn btn-circle btn-sm border-0 bg-base-200 text-base-content/65">
                        <Wand2 className="size-4" />
                      </button>

                      <div className="flex-1 px-1">
                        <div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-base-content/45">
                          <Sparkles className="size-3.5 text-primary" />
                          <span>Compose</span>
                        </div>
                        <input
                          type="text"
                          className="w-full bg-transparent text-sm outline-none placeholder:text-base-content/35"
                          placeholder="This is a live preview"
                          readOnly
                        />
                      </div>

                      <button type="button" className="btn btn-circle btn-sm border-0 bg-primary text-primary-content shadow-none">
                        <Send size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="soft-pill rounded-[24px] p-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-base-content/45">Best for</p>
                  <p className="mt-3 text-sm leading-6 text-base-content/65">
                    Use lighter themes for daytime scanning and higher-contrast themes when you want the interface to recede and the conversation to stand forward.
                  </p>
                </div>

                <div className="soft-pill rounded-[24px] p-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-base-content/45">Persistence</p>
                  <p className="mt-3 text-sm leading-6 text-base-content/65">
                    Your chosen theme is stored locally, so the room opens the same way the next time you come back.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
