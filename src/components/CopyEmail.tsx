"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      const address = document.querySelector(".mail span");
      if (address) window.getSelection()?.selectAllChildren(address);
      setStatus("Select and copy the email");
    }
    timer.current = window.setTimeout(() => setStatus(""), 2500);
  }

  return (
    <button
      className="copy-email"
      onClick={copy}
      aria-label="Copy email address"
      title="Copy email address"
    >
      {status === "Email copied" ? <Check /> : <Copy />}
      <span role="status">{status}</span>
    </button>
  );
}
