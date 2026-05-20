import { useEffect, useState } from "react";

type Phase = "typing" | "holding" | "deleting";

export function TypingTaglines({ items }: { items: string[] }) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    let to: ReturnType<typeof setTimeout> | undefined;
    const full = items[idx];
    if (phase === "typing") {
      if (text.length < full.length) {
        to = setTimeout(() => setText(full.slice(0, text.length + 1)), 45 + Math.random() * 40);
      } else {
        to = setTimeout(() => setPhase("holding"), 1400);
      }
    } else if (phase === "holding") {
      to = setTimeout(() => setPhase("deleting"), 1200);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        to = setTimeout(() => setText(text.slice(0, -1)), 22);
      } else {
        setIdx((idx + 1) % items.length);
        setPhase("typing");
      }
    }
    return () => {
      if (to) clearTimeout(to);
    };
  }, [text, phase, idx, items]);

  return (
    <span className="typing">
      {text}
      <span className="cursor" />
    </span>
  );
}
