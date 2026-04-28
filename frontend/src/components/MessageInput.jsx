import { useMemo, useRef, useState } from "react";
import { useChatActions } from "../store/useChatStore";
import { Image, Send, Sparkles, X } from "lucide-react";

const MessageInput = () => {
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const { sendMessage } = useChatActions();
  const trimmedText = text.trim();
  const characterCount = useMemo(() => trimmedText.length, [trimmedText]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;

    try {
      await sendMessage({
        text: text.trim(),
        image: imagePreview,
      });

      // Clear form
      setText("");
      setImagePreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return (
    <div className="composer-surface w-full px-4 pb-4 pt-3 sm:px-5">
      {imagePreview && (
        <div className="mb-3 flex items-center gap-3 rounded-2xl soft-pill p-3">
          <div className="relative shrink-0">
            <img
              src={imagePreview}
              alt="Preview"
              className="h-16 w-16 rounded-xl object-cover ring-1 ring-base-300"
            />
            <button
              onClick={removeImage}
              className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-base-300"
              type="button"
            >
              <X className="size-3" />
            </button>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">Attachment ready</p>
            <p className="truncate text-sm text-base-content/60">This image will travel with the next message.</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSendMessage} className="soft-pill flex items-end gap-2 rounded-[24px] p-2 sm:p-3">
        <button
          type="button"
          className={`btn btn-circle btn-sm sm:btn-md border-0 ${imagePreview ? "bg-primary text-primary-content" : "bg-base-200 text-base-content/60"}`}
          onClick={() => fileInputRef.current?.click()}
          aria-label="Attach image"
        >
          <Image size={18} />
        </button>

        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2 px-1 text-[11px] uppercase tracking-[0.2em] text-base-content/45">
            <Sparkles className="size-3.5 text-primary" />
            <span>Compose</span>
          </div>

          <input
            type="text"
            className="w-full bg-transparent px-1 text-sm outline-none placeholder:text-base-content/35 sm:text-[15px]"
            placeholder="Write something sharp, quick, or visual..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleImageChange}
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden min-w-10 text-right text-xs text-base-content/45 sm:block">
            {characterCount}
          </span>
        <button
          type="submit"
          className="btn btn-circle btn-sm sm:btn-md bg-primary text-primary-content border-0 shadow-none"
          disabled={!trimmedText && !imagePreview}
          aria-label="Send message"
        >
          <Send size={20} />
        </button>
        </div>
      </form>
    </div>
  );
};

export default MessageInput;
