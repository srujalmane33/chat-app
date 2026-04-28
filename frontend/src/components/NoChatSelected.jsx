import { Image, MessageSquare, PenSquare, Waves } from "lucide-react";

const NoChatSelected = () => {
  return (
    <div className="chat-surface w-full flex flex-1 flex-col items-center justify-center px-8 py-14 lg:px-16">
      <div className="max-w-2xl space-y-8 text-center">
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full soft-pill px-4 py-2 text-xs uppercase tracking-[0.22em] text-base-content/60">
          <Waves className="size-3.5 text-primary" />
          Signal room
        </div>

        <div className="space-y-4">
          <div className="mx-auto flex size-20 items-center justify-center rounded-[24px] bg-primary/10 text-primary ring-1 ring-primary/15">
            <MessageSquare className="size-9" />
          </div>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Pick a thread and shape the room.
          </h2>
          <p className="mx-auto max-w-xl text-base leading-7 text-base-content/65">
            Your workspace is ready for quick back-and-forth, image drops, and longer idea trails.
          </p>
        </div>

        <div className="grid gap-3 text-left sm:grid-cols-3">
          <div className="soft-pill rounded-2xl p-4">
            <PenSquare className="mb-3 size-4 text-primary" />
            <p className="text-sm font-medium">Sketch the thought</p>
            <p className="mt-1 text-sm text-base-content/60">Start with a rough note and let the thread grow.</p>
          </div>
          <div className="soft-pill rounded-2xl p-4">
            <Image className="mb-3 size-4 text-primary" />
            <p className="text-sm font-medium">Drop visual context</p>
            <p className="mt-1 text-sm text-base-content/60">Images sit neatly inside the conversation flow.</p>
          </div>
          <div className="soft-pill rounded-2xl p-4">
            <Waves className="mb-3 size-4 text-primary" />
            <p className="text-sm font-medium">Stay in signal</p>
            <p className="mt-1 text-sm text-base-content/60">Presence stays live so the room feels active.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoChatSelected;
