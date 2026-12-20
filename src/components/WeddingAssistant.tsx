"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  CreditCard,
  HelpCircle,
  LayoutGrid,
  Minus,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { FloralEmblem } from "@/components/FloralEmblem";
import type { ChatActionLink } from "@/lib/chatbot/types";

interface UIMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: ChatActionLink[];
  followUpSuggestions?: string[];
}

const WELCOME_TEXT = `Hello! Welcome to our wedding world. ❤️

I'm your Wedding Assistant. I can help you explore our invitation designs, understand our packages, and guide you through creating your perfect wedding invitation.

How can I help you today?`;

const QUICK_ACTIONS = [
  {
    label: "Explore Invitation Templates",
    prompt: "Explore Invitation Templates",
    icon: LayoutGrid,
  },
  {
    label: "Create My Wedding Invitation",
    prompt: "Create My Wedding Invitation",
    icon: Sparkles,
  },
  {
    label: "View Pricing & Packages",
    prompt: "View Pricing & Packages",
    icon: Calendar,
  },
  {
    label: "How Does It Work?",
    prompt: "How Does It Work?",
    icon: HelpCircle,
  },
  {
    label: "Payment & Support",
    prompt: "Payment & Support",
    icon: CreditCard,
  },
];

function renderFormattedText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return (
      <React.Fragment key={lineIdx}>
        {parts.map((part, idx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={idx} className="font-semibold text-[#22191B]">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith("`") && part.endsWith("`")) {
            return (
              <code
                key={idx}
                className="px-1.5 py-0.5 rounded bg-[#EAE1D8] text-[#5C1E2B] text-[11.5px] font-mono"
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        })}
        {lineIdx < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
}

export function WeddingAssistant() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showCallout, setShowCallout] = useState(true);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [messages, setMessages] = useState<UIMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: WELCOME_TEXT,
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Initialize persistent anonymous session ID
  useEffect(() => {
    try {
      let sid = sessionStorage.getItem("wedding_assistant_sid");
      if (!sid) {
        sid = `wa_${Math.random().toString(36).slice(2, 12)}${Date.now().toString(36)}`;
        sessionStorage.setItem("wedding_assistant_sid", sid);
      }
      setSessionId(sid);
    } catch {
      setSessionId(`wa_${Date.now().toString(36)}`);
    }
  }, []);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => inputRef.current?.focus(), 180);
    }
  }, [messages, isLoading, isOpen, isMinimized]);

  // Hide inside raw invitation renders or admin console
  if (pathname?.startsWith("/invite/") || pathname?.startsWith("/admin")) {
    return null;
  }

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMsg: UIMessage = {
      id: `u_${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);
    setShowCallout(false);

    try {
      const historyPayload = nextMessages
        .filter((m) => m.id !== "welcome")
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          sessionId,
          history: historyPayload.slice(0, -1),
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err_${Date.now()}`,
            role: "assistant",
            content:
              data?.error ||
              "I'm having a brief connection hiccup. Please try asking again, or explore our designs at /templates.",
            links: [
              { label: "Explore Templates", href: "/templates" },
              { label: "View Pricing", href: "/pricing" },
            ],
          },
        ]);
      } else {
        if (data.sessionId && data.sessionId !== sessionId) {
          setSessionId(data.sessionId);
        }
        setMessages((prev) => [
          ...prev,
          {
            id: `a_${Date.now()}`,
            role: "assistant",
            content: data.reply,
            links: Array.isArray(data.links) ? data.links : [],
            followUpSuggestions: Array.isArray(data.followUpSuggestions)
              ? data.followUpSuggestions
              : [],
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `net_${Date.now()}`,
          role: "assistant",
          content:
            "It looks like there was a network issue reaching our assistant. You can browse our templates or pricing anytime, or try sending your question again.",
          links: [
            { label: "Explore Templates", href: "/templates" },
            { label: "View Pricing", href: "/pricing" },
          ],
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
    setShowCallout(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end font-sans">
      {/* EXPANDED CHAT WINDOW */}
      <AnimatePresence>
        {isOpen && !isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            role="dialog"
            aria-label="Wedding Assistant Chat"
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[395px] h-[min(78vh,590px)] rounded-[24px] bg-white border border-[#E5D8D2] shadow-[0_28px_70px_-12px_rgba(40,12,18,0.28)] flex flex-col overflow-hidden"
          >
            {/* BURGUNDY HEADER */}
            <div className="bg-[#5C1E2B] text-white px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <FloralEmblem className="w-5 h-5 text-[#5C1E2B]" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-serif text-[17px] font-normal text-white leading-tight truncate">
                    Wedding Assistant
                  </h2>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-[#4ADE80] shrink-0" />
                    <span className="text-[11px] text-white/85">Online</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsMinimized(true)}
                  aria-label="Minimize Wedding Assistant"
                  className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center text-white/90 hover:text-white transition-colors bg-transparent border-0 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setIsMinimized(false);
                  }}
                  aria-label="Close Wedding Assistant"
                  className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center text-white/90 hover:text-white transition-colors bg-transparent border-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* CHAT MESSAGES BODY */}
            <div className="flex-1 overflow-y-auto bg-[#FBF9F6] px-4 py-4 space-y-4">
              {messages.map((msg, index) => {
                const isUser = msg.role === "user";
                const isWelcome = msg.id === "welcome" && index === 0;
                return (
                  <div key={msg.id} className="space-y-3">
                    <div
                      className={`flex items-start gap-2.5 ${
                        isUser ? "justify-end" : "justify-start"
                      }`}
                    >
                      {!isUser && (
                        <div className="w-7 h-7 rounded-full bg-white border border-[#E5D7D0] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                          <FloralEmblem className="w-4 h-4 text-[#5C1E2B]" />
                        </div>
                      )}

                      <div
                        className={`max-w-[82%] px-3.5 py-2.5 text-[13px] leading-[1.55] ${
                          isUser
                            ? "bg-[#5C1E2B] text-white rounded-2xl rounded-tr-sm shadow-sm"
                            : "bg-[#F2ECE6] text-[#281F21] rounded-2xl rounded-tl-sm"
                        }`}
                      >
                        {isUser ? msg.content : renderFormattedText(msg.content)}

                        {/* Relevant Website Destination Links */}
                        {!isUser && msg.links && msg.links.length > 0 && (
                          <div className="mt-2.5 pt-2 border-t border-[#E1D7CD] flex flex-wrap gap-1.5">
                            {msg.links.map((link) => (
                              <Link
                                key={link.href}
                                href={link.href}
                                className="inline-flex items-center gap-1 rounded-full bg-white hover:bg-[#5C1E2B] text-[#5C1E2B] hover:text-white border border-[#D8C6B8] px-2.5 py-1 text-[11px] font-medium transition-colors"
                              >
                                <span>{link.label}</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Welcome Quick Actions (Always visible under welcome when chat starts) */}
                    {isWelcome && messages.length === 1 && (
                      <div className="pl-9 flex flex-wrap gap-2">
                        {QUICK_ACTIONS.map((action) => {
                          const Icon = action.icon;
                          return (
                            <button
                              key={action.label}
                              type="button"
                              onClick={() => sendMessage(action.prompt)}
                              className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#F7F1EB] border border-[#DCCEC2] hover:border-[#5C1E2B]/50 px-3 py-1.5 text-[11.5px] font-medium text-[#34282A] shadow-sm transition-all cursor-pointer text-left"
                            >
                              <Icon className="w-3.5 h-3.5 text-[#5C1E2B] shrink-0" strokeWidth={1.75} />
                              <span>{action.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-white border border-[#E5D7D0] flex items-center justify-center shrink-0">
                    <FloralEmblem className="w-4 h-4 text-[#5C1E2B]" />
                  </div>
                  <div className="bg-[#F2ECE6] rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5C1E2B]/70 animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5C1E2B]/70 animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5C1E2B]/70 animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* INPUT FOOTER */}
            <form
              onSubmit={handleSubmit}
              className="bg-white border-t border-[#EFE7E0] p-3 shrink-0"
            >
              <div className="flex items-center gap-2 rounded-full bg-[#F5F0EB] border border-[#E5D8CE] focus-within:border-[#5C1E2B]/50 pl-4 pr-1.5 py-1.5 transition-colors">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  maxLength={800}
                  disabled={isLoading}
                  className="flex-1 bg-transparent text-[13px] text-[#261D1F] placeholder:text-[#8E817D] focus:outline-none border-0 min-w-0"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Send message"
                  className="w-9 h-9 rounded-full bg-[#5C1E2B] hover:bg-[#481520] disabled:opacity-45 text-white flex items-center justify-center transition-colors border-0 cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4 -ml-0.5" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MINIMIZED PILL */}
      {isOpen && isMinimized && (
        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          className="mb-3 inline-flex items-center gap-2.5 rounded-full bg-[#5C1E2B] hover:bg-[#481520] text-white pl-2 pr-4 py-1.5 shadow-xl border border-white/15 cursor-pointer transition-transform hover:scale-[1.02]"
        >
          <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
            <FloralEmblem className="w-4 h-4 text-[#5C1E2B]" />
          </span>
          <span className="font-serif text-[14px]">Wedding Assistant</span>
          <span className="w-2 h-2 rounded-full bg-[#4ADE80]" />
        </button>
      )}

      {/* LAUNCHER ROW WITH OPTIONAL CALLOUT */}
      <div className="flex items-center gap-3">
        {!isOpen && showCallout && (
          <div className="hidden sm:flex items-center gap-2.5 bg-[#FBF8F4] border border-[#E4D5C9] rounded-2xl px-3.5 py-2 shadow-[0_12px_28px_rgba(40,14,20,0.12)]">
            <button
              type="button"
              onClick={handleOpen}
              className="text-left bg-transparent border-0 p-0 cursor-pointer"
            >
              <span className="block font-serif text-[14px] text-[#35181E] leading-tight">
                Wedding Assistant
              </span>
              <span className="block text-[11px] text-[#7A6A64]">
                Ask me anything!
              </span>
            </button>
            <button
              type="button"
              onClick={() => setShowCallout(false)}
              aria-label="Dismiss chat prompt"
              className="text-[#9E8F89] hover:text-[#5C1E2B] bg-transparent border-0 p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* FLOATING CIRCULAR LAUNCHER (Exact Brand Identity) */}
        <button
          type="button"
          onClick={() => {
            if (isOpen && !isMinimized) {
              setIsOpen(false);
            } else {
              handleOpen();
            }
          }}
          aria-label="Open Wedding Assistant"
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FBF9F6] border-[1.75px] border-[#5C1E2B] shadow-[0_14px_34px_rgba(42,14,20,0.24)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <FloralEmblem className="w-8 h-8 sm:w-9 sm:h-9 text-[#5C1E2B]" />
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#5C1E2B] ring-2 ring-white flex items-center justify-center"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
          </span>
        </button>
      </div>
    </div>
  );
}

export default WeddingAssistant;
