import { useState } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { TextArea } from "@react-spectrum/s2/TextArea";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface MessageComposerProps {
  name: string;
  onSend: (text: string) => void;
}

export default function MessageComposer({ name, onSend }: MessageComposerProps) {
  const [draft, setDraft] = useState("");
  function send() {
    const text = draft.trim();
    if (!text) return;
    onSend(text);
    setDraft("");
  }

  return (
    <footer className={`shrink-0 border-t border-solid px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 md:px-6 ${style({ borderColor: "gray-200" })}`}>
      <form className="mx-auto flex w-full max-w-4xl items-end gap-2" onSubmit={event => { event.preventDefault(); send(); }}>
        <div className="min-w-0 flex-1">
          <TextArea aria-label={`Message ${name}`} placeholder="Write a message..." value={draft} onChange={setDraft} styles={style({ width: "full" })} />
        </div>
        <Button variant="accent" type="submit" isDisabled={!draft.trim()}>Send</Button>
      </form>
    </footer>
  );
}
