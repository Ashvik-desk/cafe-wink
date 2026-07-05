"use client";

import { useState, useTransition } from "react";
import { deleteMessage, toggleMessageRead } from "@/lib/actions/admin";

interface MessageActionsProps {
  messageId: string;
  read: boolean;
}

export function MessageActions({ messageId, read }: MessageActionsProps) {
  const [pending, startTransition] = useTransition();
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          setError(null);
          startTransition(async () => {
            const result = await toggleMessageRead(messageId, !read);
            if (result.status === "error") setError(result.message ?? "Update failed");
          });
        }}
        className="cursor-pointer rounded-full bg-emerald/10 px-3.5 py-2 font-sans text-[11px] font-bold uppercase leading-none tracking-[0.08em] text-emerald transition-colors hover:bg-emerald/20 disabled:pointer-events-none disabled:opacity-50"
      >
        {read ? "Mark unread" : "Mark read"}
      </button>
      {confirming ? (
        <>
          <button
            type="button"
            disabled={pending}
            onClick={() => {
              setError(null);
              startTransition(async () => {
                const result = await deleteMessage(messageId);
                if (result.status === "error") setError(result.message ?? "Delete failed");
              });
            }}
            className="cursor-pointer rounded-full bg-nonveg px-3.5 py-2 font-sans text-[11px] font-bold uppercase leading-none tracking-[0.08em] text-white transition-colors hover:bg-nonveg/85 disabled:pointer-events-none disabled:opacity-50"
          >
            Confirm delete
          </button>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            className="cursor-pointer rounded-full bg-muted/10 px-3.5 py-2 font-sans text-[11px] font-bold uppercase leading-none tracking-[0.08em] text-muted transition-colors hover:bg-muted/20"
          >
            Keep
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="cursor-pointer rounded-full bg-nonveg/10 px-3.5 py-2 font-sans text-[11px] font-bold uppercase leading-none tracking-[0.08em] text-nonveg transition-colors hover:bg-nonveg/20"
        >
          Delete
        </button>
      )}
      {error ? (
        <span role="alert" className="font-sans text-[11px] font-semibold text-nonveg">
          {error}
        </span>
      ) : null}
    </div>
  );
}
