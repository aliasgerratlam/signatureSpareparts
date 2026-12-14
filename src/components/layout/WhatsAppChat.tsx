"use client";

import { useEffect, useRef, useState } from "react";
import { SendHorizontal, X } from "lucide-react";
import { site, whatsappLink } from "@/lib/content";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

const GREETING = "Hello! 👋 Which spare part are you looking for? Send us the machine model or part number.";
const STARTER_MESSAGE = "Hello Signature Spares, I'd like to enquire about a spare part.";

/**
 * Floating chat window that hands the typed message over to WhatsApp.
 * Sits below the header (z-50) so the mobile menu covers it.
 */
export function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState(STARTER_MESSAGE);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const send = useRef<HTMLAnchorElement>(null);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  // Focus the window rather than the text box, so phones don't pop the keyboard over it.
  useEffect(() => {
    if (open) panel.current?.focus({ preventScroll: true });
  }, [open]);

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) close();
      }}
    >
      {open && (
        <div
          ref={panel}
          id="whatsapp-chat"
          role="dialog"
          aria-label="WhatsApp chat"
          tabIndex={-1}
          data-lenis-prevent
          className="fixed bottom-[5.75rem] right-5 z-40 flex max-h-[calc(100dvh-11rem)] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl shadow-ink/30 outline-none transition-opacity duration-200 starting:opacity-0 md:bottom-[6.25rem] md:right-7"
        >
          <div className="flex shrink-0 items-center gap-3 bg-[#0e7469] py-3 pl-4 pr-2 text-white">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15">
              <WhatsAppIcon className="size-6" />
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="font-semibold">{site.shortName}</p>
              <p className="mt-0.5 text-[0.8rem]">Chat with us on WhatsApp</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close chat"
              className="inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-white/15"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto bg-[#efeae2] px-4 py-6">
            <p className="max-w-[85%] rounded-xl rounded-tl-none bg-white px-3.5 py-2.5 text-[0.92rem] leading-snug text-[#111b21] shadow-sm">
              {GREETING}
            </p>
          </div>

          <div className="flex shrink-0 items-end gap-2 bg-[#f0f2f5] p-3">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  send.current?.click();
                }
              }}
              rows={3}
              maxLength={1000}
              aria-label="Your message"
              placeholder="Type a message"
              className="min-w-0 flex-1 resize-none rounded-xl border border-transparent bg-white px-3.5 py-2.5 text-base leading-snug text-[#111b21] placeholder:text-steel focus:border-[#128C7E] focus:outline-none"
            />
            <a
              ref={send}
              href={whatsappLink(message.trim() || STARTER_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Send on WhatsApp (opens in new tab)"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#128C7E] text-white transition-colors hover:bg-[#0e7469]"
            >
              <SendHorizontal aria-hidden className="size-5" />
            </a>
          </div>
        </div>
      )}

      <button
        ref={toggle}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls={open ? "whatsapp-chat" : undefined}
        aria-label={open ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-lg shadow-ink/25 transition-colors duration-300 hover:bg-[#0e7469] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:bottom-7 md:right-7"
      >
        {open ? <X aria-hidden className="size-7" /> : <WhatsAppIcon className="size-8" />}
      </button>
    </div>
  );
}
