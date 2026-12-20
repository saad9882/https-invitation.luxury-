"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  MessageSquare,
  Plus,
  RefreshCw,
  Settings,
  Trash2,
} from "lucide-react";
import { Navbar, Footer } from "@/components";
import { FloralEmblem } from "@/components/FloralEmblem";
import type { KnowledgeCategory, KnowledgeDocument } from "@/lib/chatbot/types";

interface AdminConversation {
  sessionId: string;
  lastMessage: string;
  lastConfidence: string;
  updatedAt: string;
  messageCount: number;
  messages: Array<{ role: string; content: string; timestamp?: string }>;
}

interface AdminUnanswered {
  id: string;
  sessionId: string;
  question: string;
  createdAt: string;
  resolved: boolean;
}

type AdminTab = "knowledge" | "unanswered" | "conversations" | "settings";

export default function ChatbotAdminPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>("knowledge");

  const [knowledge, setKnowledge] = useState<KnowledgeDocument[]>([]);
  const [conversations, setConversations] = useState<AdminConversation[]>([]);
  const [unanswered, setUnanswered] = useState<AdminUnanswered[]>([]);
  const [systemInstructions, setSystemInstructions] = useState("");
  const [welcomeMessage, setWelcomeMessage] = useState("");

  // Knowledge Form State
  const [editingId, setEditingId] = useState("");
  const [formTitle, setFormTitle] = useState("");
  const [formCategory, setFormCategory] = useState<KnowledgeCategory>("faq");
  const [formContent, setFormContent] = useState("");
  const [formKeywords, setFormKeywords] = useState("");
  const [formUrl, setFormUrl] = useState("");

  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/chatbot");
      if (res.status === 401) {
        router.push("/login?redirect=/admin/chatbot");
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.success) {
        setAuthError(data.error || "Unable to access chatbot administration.");
        return;
      }
      setKnowledge(data.knowledge || []);
      setConversations(data.conversations || []);
      setUnanswered(data.unanswered || []);
      setSystemInstructions(data.settings?.systemInstructions || "");
      setWelcomeMessage(data.settings?.welcomeMessage || "");
    } catch {
      setAuthError("Network error loading chatbot admin console.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  const showToast = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 4000);
  };

  const handleSaveKnowledge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formContent.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "upsert_knowledge",
          id: editingId || undefined,
          title: formTitle,
          category: formCategory,
          content: formContent,
          keywords: formKeywords,
          url: formUrl,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setEditingId("");
        setFormTitle("");
        setFormContent("");
        setFormKeywords("");
        setFormUrl("");
        showToast("Knowledge entry saved and knowledge base re-indexed.");
        await loadAdminData();
      } else {
        showToast(data.error || "Could not save entry.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteKnowledge = async (id: string) => {
    const res = await fetch(`/api/admin/chatbot?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (data.success) {
      showToast("Admin knowledge entry removed.");
      await loadAdminData();
    }
  };

  const handleReindex = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reindex" }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(`Re-indexed ${data.indexInfo?.totalDocs ?? knowledge.length} documents.`);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_settings",
          systemInstructions,
          welcomeMessage,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast("Chatbot instructions and welcome message updated.");
      } else {
        showToast(data.error || "Failed to update settings.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleResolveUnanswered = async (id: string) => {
    const res = await fetch("/api/admin/chatbot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "resolve_unanswered", id }),
    });
    const data = await res.json();
    if (data.success) {
      setUnanswered((prev) => prev.filter((u) => u.id !== id));
      showToast("Marked question as resolved.");
    }
  };

  const handlePromoteToFaq = (u: AdminUnanswered) => {
    setActiveTab("knowledge");
    setEditingId("");
    setFormTitle(u.question);
    setFormCategory("faq");
    setFormKeywords(u.question.toLowerCase().split(/\s+/).slice(0, 6).join(", "));
    setFormContent("");
  };

  return (
    <div className="min-h-screen bg-[#FAF7F3] text-[#221D1C] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-16 px-5 sm:px-8 lg:px-12 max-w-[1280px] w-full mx-auto">
        {loading ? (
          <div className="py-24 text-center text-sm text-[#7A716D]">
            Loading Wedding Assistant Admin Console...
          </div>
        ) : authError ? (
          <div className="max-w-lg mx-auto mt-12 bg-white border border-[#E5D8D2] rounded-2xl p-8 text-center shadow-sm">
            <AlertCircle className="w-10 h-10 text-[#5C1E2B] mx-auto mb-3" />
            <h1 className="font-serif text-2xl text-[#221D1C]">Admin Authorization Required</h1>
            <p className="text-sm text-[#6E6460] mt-2 leading-relaxed">{authError}</p>
            <p className="text-xs text-[#8A7E79] mt-3">
              Configure <code className="bg-[#F4EFE9] px-1.5 py-0.5 rounded">CHATBOT_ADMIN_EMAILS</code> on the server or assign <code className="bg-[#F4EFE9] px-1.5 py-0.5 rounded">role: &quot;admin&quot;</code> to your account.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <Link
                href="/dashboard"
                className="rounded-full bg-[#5C1E2B] text-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
              >
                Go to Dashboard
              </Link>
              <Link
                href="/"
                className="rounded-full border border-[#DFD8CE] bg-white text-[#221D1C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
              >
                Home
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E7DDD4]">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-white border border-[#5C1E2B] flex items-center justify-center shadow-sm">
                  <FloralEmblem className="w-7 h-7 text-[#5C1E2B]" />
                </div>
                <div>
                  <h1 className="font-serif italic text-3xl text-[#221D1C]">
                    Wedding Assistant Knowledge Console
                  </h1>
                  <p className="text-xs text-[#7A716D] mt-0.5">
                    Manage FAQs, pricing notes, AI instructions, unanswered queries, and conversation logs.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReindex}
                disabled={saving}
                className="self-start inline-flex items-center gap-2 rounded-full bg-[#5C1E2B] hover:bg-[#481520] text-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider border-0 cursor-pointer transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${saving ? "animate-spin" : ""}`} />
                <span>Re-index Knowledge Base</span>
              </button>
            </div>

            {statusMsg && (
              <div className="mt-4 rounded-xl bg-[#EDF2EC] border border-[#C6DEC3] text-[#355438] px-4 py-3 text-xs font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{statusMsg}</span>
              </div>
            )}

            {/* Tabs */}
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { id: "knowledge" as const, label: `Knowledge Base (${knowledge.length})`, icon: BookOpen },
                { id: "unanswered" as const, label: `Unanswered (${unanswered.length})`, icon: AlertCircle },
                { id: "conversations" as const, label: `Conversations (${conversations.length})`, icon: MessageSquare },
                { id: "settings" as const, label: "Instructions & Welcome", icon: Settings },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors border cursor-pointer ${
                      active
                        ? "bg-[#5C1E2B] text-white border-[#5C1E2B]"
                        : "bg-white text-[#4D4244] border-[#E4DDD4] hover:border-[#5C1E2B]/50"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: KNOWLEDGE BASE */}
            {activeTab === "knowledge" && (
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={handleSaveKnowledge}
                  className="lg:col-span-5 bg-white border border-[#E7DDD4] rounded-2xl p-6 space-y-4 h-fit"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-xl text-[#221D1C]">
                      {editingId ? "Edit Knowledge Entry" : "Add FAQ / Pricing / Service"}
                    </h2>
                    <Plus className="w-4 h-4 text-[#5C1E2B]" />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E6460] mb-1">
                      Title / Question
                    </label>
                    <input
                      type="text"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      required
                      placeholder="e.g. Can guests update their RSVP later?"
                      className="w-full rounded-xl border border-[#DFD8CE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5C1E2B]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E6460] mb-1">
                        Category
                      </label>
                      <select
                        value={formCategory}
                        onChange={(e) => setFormCategory(e.target.value as KnowledgeCategory)}
                        className="w-full rounded-xl border border-[#DFD8CE] px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#5C1E2B]"
                      >
                        <option value="faq">FAQ</option>
                        <option value="pricing">Pricing</option>
                        <option value="features">Features</option>
                        <option value="templates">Templates</option>
                        <option value="save_the_dates">Save the Dates</option>
                        <option value="workflow">Workflow</option>
                        <option value="support">Support</option>
                        <option value="policy">Policy</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E6460] mb-1">
                        Destination URL (optional)
                      </label>
                      <input
                        type="text"
                        value={formUrl}
                        onChange={(e) => setFormUrl(e.target.value)}
                        placeholder="/pricing"
                        className="w-full rounded-xl border border-[#DFD8CE] px-3 py-2.5 text-sm focus:outline-none focus:border-[#5C1E2B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E6460] mb-1">
                      Keywords (comma separated)
                    </label>
                    <input
                      type="text"
                      value={formKeywords}
                      onChange={(e) => setFormKeywords(e.target.value)}
                      placeholder="rsvp, update, guests, changes"
                      className="w-full rounded-xl border border-[#DFD8CE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5C1E2B]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E6460] mb-1">
                      Verified Answer / Content
                    </label>
                    <textarea
                      rows={5}
                      value={formContent}
                      onChange={(e) => setFormContent(e.target.value)}
                      required
                      placeholder="Write the exact verified answer for the Wedding Assistant..."
                      className="w-full rounded-xl border border-[#DFD8CE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5C1E2B]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full rounded-full bg-[#5C1E2B] hover:bg-[#481520] text-white py-3 text-xs font-bold uppercase tracking-wider border-0 cursor-pointer transition-colors"
                  >
                    {saving ? "Saving..." : "Save to Knowledge Base"}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {knowledge.map((doc) => (
                    <div
                      key={doc.id}
                      className="bg-white border border-[#E7DDD4] rounded-2xl p-4 flex flex-col gap-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FAF6F1] border border-[#E7DDD4] text-[#5C1E2B]">
                              {doc.category}
                            </span>
                            <span
                              className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                doc.source === "admin"
                                  ? "bg-[#5C1E2B] text-white"
                                  : "bg-[#EFEBE5] text-[#6E6460]"
                              }`}
                            >
                              {doc.source}
                            </span>
                          </div>
                          <h3 className="font-serif text-lg text-[#221D1C] mt-1">{doc.title}</h3>
                        </div>

                        {doc.source === "admin" && (
                          <button
                            type="button"
                            onClick={() => handleDeleteKnowledge(doc.id)}
                            aria-label="Delete knowledge entry"
                            className="p-1.5 rounded-lg text-[#8A7E79] hover:text-red-600 bg-transparent border-0 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-[#6E6460] leading-relaxed whitespace-pre-line">
                        {doc.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: UNANSWERED QUESTIONS */}
            {activeTab === "unanswered" && (
              <div className="mt-6 space-y-3">
                {unanswered.length === 0 ? (
                  <div className="bg-white border border-[#E7DDD4] rounded-2xl p-10 text-center text-sm text-[#7A716D]">
                    No unanswered low-confidence questions at the moment.
                  </div>
                ) : (
                  unanswered.map((u) => (
                    <div
                      key={u.id}
                      className="bg-white border border-[#E7DDD4] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#221D1C]">&ldquo;{u.question}&rdquo;</p>
                        <span className="text-[11px] text-[#8A7E79]">
                          {new Date(u.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handlePromoteToFaq(u)}
                          className="rounded-full bg-[#5C1E2B] text-white px-4 py-2 text-xs font-semibold border-0 cursor-pointer"
                        >
                          Add as FAQ
                        </button>
                        <button
                          type="button"
                          onClick={() => handleResolveUnanswered(u.id)}
                          className="rounded-full border border-[#DFD8CE] bg-white text-[#4D4244] px-4 py-2 text-xs font-semibold cursor-pointer"
                        >
                          Mark Resolved
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 3: CONVERSATION LOGS */}
            {activeTab === "conversations" && (
              <div className="mt-6 space-y-4">
                {conversations.length === 0 ? (
                  <div className="bg-white border border-[#E7DDD4] rounded-2xl p-10 text-center text-sm text-[#7A716D]">
                    No chatbot conversations recorded yet.
                  </div>
                ) : (
                  conversations.map((conv) => (
                    <div
                      key={conv.sessionId}
                      className="bg-white border border-[#E7DDD4] rounded-2xl p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE9E2] pb-2">
                        <span className="text-xs font-mono text-[#6E6460]">
                          Session: {conv.sessionId}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-[#7A716D]">
                            {conv.messageCount} messages
                          </span>
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#FAF6F1] border border-[#E7DDD4] text-[#5C1E2B]">
                            {conv.lastConfidence}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-2 max-h-56 overflow-y-auto">
                        {conv.messages.map((m, idx) => (
                          <div key={idx} className="text-xs leading-relaxed">
                            <strong className="uppercase text-[10px] tracking-wider text-[#5C1E2B] mr-2">
                              {m.role}:
                            </strong>
                            <span className="text-[#3C3234]">{m.content}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 4: SETTINGS */}
            {activeTab === "settings" && (
              <form
                onSubmit={handleSaveSettings}
                className="mt-6 max-w-3xl bg-white border border-[#E7DDD4] rounded-2xl p-6 space-y-5"
              >
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C1E2B] mb-2">
                    AI System Instructions
                  </label>
                  <textarea
                    rows={8}
                    value={systemInstructions}
                    onChange={(e) => setSystemInstructions(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD8CE] px-4 py-3 text-sm leading-relaxed focus:outline-none focus:border-[#5C1E2B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C1E2B] mb-2">
                    Welcome Message
                  </label>
                  <textarea
                    rows={4}
                    value={welcomeMessage}
                    onChange={(e) => setWelcomeMessage(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD8CE] px-4 py-3 text-sm leading-relaxed focus:outline-none focus:border-[#5C1E2B]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-[#5C1E2B] hover:bg-[#481520] text-white px-7 py-3 text-xs font-bold uppercase tracking-wider border-0 cursor-pointer transition-colors"
                >
                  {saving ? "Saving..." : "Save Assistant Settings"}
                </button>
              </form>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
