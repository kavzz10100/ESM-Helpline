"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Archive,
  BellRing,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Eye,
  FileText,
  HelpCircle,
  MapPin,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  X,
} from "lucide-react";
import type { BlogCategory } from "@/lib/articles";
import type { ManagedArticleItem, ManagedFaqItem } from "@/lib/contentStore";

interface ContentManagerProps {
  onNavigateTab?: (tabId: string) => void;
  initialSubtab?: "blogs" | "faqs";
}

const BLOG_CATEGORIES: Exclude<BlogCategory, "All">[] = [
  "Pension & SPARSH",
  "Life Certificate & Jeevan Pramaan",
  "Family Pension",
  "ECHS & Medical Benefits",
  "Ex-Servicemen Welfare Schemes",
  "NOK Documentation",
  "Defence Welfare Updates",
];

export function ContentManager({ onNavigateTab, initialSubtab = "blogs" }: ContentManagerProps) {
  const [activeSubtab, setActiveSubtab] = useState<"blogs" | "faqs">(initialSubtab);
  const [articlesList, setArticlesList] = useState<ManagedArticleItem[]>([]);
  const [faqsList, setFaqsList] = useState<ManagedFaqItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Article modal state
  const [articleModalOpen, setArticleModalOpen] = useState(false);
  const [articleForm, setArticleForm] = useState({
    slug: "",
    title: "",
    description: "",
    category: BLOG_CATEGORIES[0] as Exclude<BlogCategory, "All">,
    altText: "",
    introductionText: "",
    status: "published" as "published" | "archived",
  });

  // FAQ modal state
  const [faqModalOpen, setFaqModalOpen] = useState(false);
  const [faqForm, setFaqForm] = useState({
    id: "",
    q: "",
    a: "",
    status: "published" as "published" | "archived",
  });

  const articleDialogRef = useRef<HTMLDialogElement>(null);
  const faqDialogRef = useRef<HTMLDialogElement>(null);

  const loadContent = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/content");
      if (res.ok) {
        const data = await res.json();
        setArticlesList(data.articles || []);
        setFaqsList(data.faqs || []);
      }
    } catch {
      setStatusMsg({ type: "error", text: "Failed to load content repository." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  useEffect(() => {
    const dlg = articleDialogRef.current;
    if (!dlg) return;
    if (articleModalOpen && !dlg.open) dlg.showModal();
    else if (!articleModalOpen && dlg.open) dlg.close();
  }, [articleModalOpen]);

  useEffect(() => {
    const dlg = faqDialogRef.current;
    if (!dlg) return;
    if (faqModalOpen && !dlg.open) dlg.showModal();
    else if (!faqModalOpen && dlg.open) dlg.close();
  }, [faqModalOpen]);

  const openNewArticle = () => {
    setArticleForm({
      slug: "",
      title: "",
      description: "",
      category: BLOG_CATEGORIES[0],
      altText: "",
      introductionText: "",
      status: "published",
    });
    setArticleModalOpen(true);
  };

  const openEditArticle = (post: ManagedArticleItem) => {
    setArticleForm({
      slug: post.slug,
      title: post.title,
      description: post.description,
      category: post.category,
      altText: post.altText || "",
      introductionText: (post.introduction || []).join("\n\n"),
      status: post.status || "published",
    });
    setArticleModalOpen(true);
  };

  const saveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "article", ...articleForm }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to save article." });
        return;
      }
      setArticleModalOpen(false);
      setStatusMsg({ type: "success", text: `Saved blog post "${data.article.title}".` });
      await loadContent();
    } finally {
      setSaving(false);
    }
  };

  const toggleArticleStatus = async (post: ManagedArticleItem) => {
    const next = post.status === "archived" ? "published" : "archived";
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "article", slug: post.slug, status: next }),
    });
    if (res.ok) {
      setStatusMsg({ type: "success", text: `Marked "${post.title}" as ${next}.` });
      await loadContent();
    }
  };

  const openNewFaq = () => {
    setFaqForm({ id: "", q: "", a: "", status: "published" });
    setFaqModalOpen(true);
  };

  const openEditFaq = (faq: ManagedFaqItem) => {
    setFaqForm({ id: faq.id, q: faq.q, a: faq.a, status: faq.status });
    setFaqModalOpen(true);
  };

  const saveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "faq",
          id: faqForm.id || undefined,
          q: faqForm.q,
          a: faqForm.a,
          status: faqForm.status,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: data.error || "Failed to save FAQ." });
        return;
      }
      setFaqModalOpen(false);
      setStatusMsg({ type: "success", text: "Saved FAQ entry." });
      await loadContent();
    } finally {
      setSaving(false);
    }
  };

  const deleteFaq = async (id: string) => {
    const faq = faqsList.find((item) => item.id === id);
    if (!faq || !window.confirm(`Delete this FAQ?\n\n${faq.q}`)) return;
    const res = await fetch(`/api/admin/content?type=faq&id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setStatusMsg({ type: "success", text: "Removed FAQ entry." });
      await loadContent();
    }
  };

  return (
    <div className="space-y-4">
      {/* Unified Content Hub Strip */}
      {onNavigateTab && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => onNavigateTab("welfare")}
            className="p-3.5 rounded-xl bg-white border border-[#E5E7EB] hover:border-brass-500/60 text-left transition-colors flex items-center gap-3"
          >
            <MapPin className="h-5 w-5 text-[#946A20] shrink-0" aria-hidden="true" />
            <div>
              <div className="text-xs font-bold text-[#202938]">Welfare Schemes &amp; RSB/ZSB Contacts</div>
              <div className="text-[11px] text-[#64748B]">Edit 36 state/UT schemes &amp; district offices</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab("updates")}
            className="p-3.5 rounded-xl bg-white border border-[#E5E7EB] hover:border-brass-500/60 text-left transition-colors flex items-center gap-3"
          >
            <BellRing className="h-5 w-5 text-[#946A20] shrink-0" aria-hidden="true" />
            <div>
              <div className="text-xs font-bold text-[#202938]">Official Circulars (/updates)</div>
              <div className="text-[11px] text-[#64748B]">Publish &amp; verify SPARSH, ECHS &amp; KSB notices</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab("jobs")}
            className="p-3.5 rounded-xl bg-white border border-[#E5E7EB] hover:border-brass-500/60 text-left transition-colors flex items-center gap-3"
          >
            <Briefcase className="h-5 w-5 text-[#946A20] shrink-0" aria-hidden="true" />
            <div>
              <div className="text-xs font-bold text-[#202938]">Veteran Job Listings (/veteran-jobs)</div>
              <div className="text-[11px] text-[#64748B]">Manage jobs, DGR schemes &amp; expiration flags</div>
            </div>
          </button>
        </div>
      )}

      {/* Subtab Selector */}
      <div className="p-4 rounded-xl bg-white border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-sans font-bold text-[#202938] flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[#946A20]" aria-hidden="true" />
            <span>Blog Posts &amp; FAQs Content Management</span>
          </h2>
          <p className="text-xs text-[#64748B]">
            Create, edit, publish, and archive verified veteran knowledge-base posts and FAQs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-[#F7F8FA] p-1 rounded-lg border border-[#E5E7EB]">
            <button
              type="button"
              onClick={() => setActiveSubtab("blogs")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                activeSubtab === "blogs"
                  ? "bg-brass-500 text-[#202938] shadow"
                  : "text-[#64748B] hover:text-[#202938]"
              }`}
            >
              Blog Posts ({articlesList.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveSubtab("faqs")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                activeSubtab === "faqs"
                  ? "bg-brass-500 text-[#202938] shadow"
                  : "text-[#64748B] hover:text-[#202938]"
              }`}
            >
              FAQs ({faqsList.length})
            </button>
          </div>

          <button
            type="button"
            onClick={activeSubtab === "blogs" ? openNewArticle : openNewFaq}
            className="px-3.5 py-2 rounded-lg bg-brass-500 hover:bg-brass-400 text-[#202938] text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{activeSubtab === "blogs" ? "Add Blog Post" : "Add FAQ"}</span>
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
            statusMsg.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          <span className="flex items-center gap-2">
            {statusMsg.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-600" aria-hidden="true" />
            )}
            {statusMsg.text}
          </span>
          <button
            type="button"
            onClick={() => setStatusMsg(null)}
            aria-label="Dismiss notification"
            className="text-[#64748B] hover:text-[#202938]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {activeSubtab === "blogs" ? (
        <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#202938] flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#946A20]" aria-hidden="true" />
              <span>Veteran Assistance &amp; Pension Blog Posts</span>
            </h3>
            <Link
              href="/blog"
              target="_blank"
              className="text-xs text-[#946A20] hover:text-[#946A20] flex items-center gap-1 font-medium"
            >
              <span>View Public Blog</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F8FA] text-[#64748B] uppercase tracking-wider border-b border-[#E5E7EB] text-[11px]">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Title &amp; Slug</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Updated</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]/80 text-[#202938]">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-[#64748B]">
                      Loading articles...
                    </td>
                  </tr>
                ) : (
                  articlesList.map((post) => (
                    <tr key={post.slug} className="hover:bg-[#F7F8FA] transition-colors">
                      <td className="px-4 py-3 max-w-sm">
                        <div className="font-semibold text-[#202938] line-clamp-1">{post.title}</div>
                        <div className="text-[11px] text-[#64748B] font-mono">/blog/{post.slug}</div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-[#F7F8FA] text-[#64748B] border border-[#E5E7EB]">
                          {post.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-[#64748B] text-[11px]">
                        {post.updated || post.published}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            post.status === "archived"
                              ? "bg-[#F7F8FA] text-[#64748B] border border-[#E5E7EB]"
                              : "bg-emerald-100 text-emerald-700 border border-emerald-200"
                          }`}
                        >
                          {post.status || "published"}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            aria-label={`Preview ${post.title}`}
                            className="p-1.5 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] text-[#202938] border border-[#E5E7EB]"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => openEditArticle(post)}
                            aria-label={`Edit ${post.title}`}
                            className="p-1.5 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] text-[#946A20] border border-[#E5E7EB]"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleArticleStatus(post)}
                            aria-label={
                              post.status === "archived"
                                ? `Restore ${post.title}`
                                : `Archive ${post.title}`
                            }
                            className="p-1.5 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] text-[#64748B] border border-[#E5E7EB]"
                          >
                            {post.status === "archived" ? (
                              <RotateCcw className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                            ) : (
                              <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#202938] flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-[#946A20]" aria-hidden="true" />
              <span>Frequently Asked Questions (FAQs)</span>
            </h3>
            <Link
              href="/faqs"
              target="_blank"
              className="text-xs text-[#946A20] hover:text-[#946A20] flex items-center gap-1 font-medium"
            >
              <span>View Public FAQs</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F8FA] text-[#64748B] uppercase tracking-wider border-b border-[#E5E7EB] text-[11px]">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Question &amp; Answer</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]/80 text-[#202938]">
                {loading ? (
                  <tr>
                    <td colSpan={3} className="px-4 py-8 text-center text-[#64748B]">
                      Loading FAQs...
                    </td>
                  </tr>
                ) : (
                  faqsList.map((faq) => (
                    <tr key={faq.id} className="hover:bg-[#F7F8FA] transition-colors">
                      <td className="px-4 py-3 max-w-xl">
                        <div className="font-semibold text-[#202938]">{faq.q}</div>
                        <div className="text-[11px] text-[#64748B] line-clamp-2 mt-0.5">{faq.a}</div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            faq.status === "archived"
                              ? "bg-[#F7F8FA] text-[#64748B] border border-[#E5E7EB]"
                              : "bg-emerald-100 text-emerald-700 border border-emerald-200"
                          }`}
                        >
                          {faq.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditFaq(faq)}
                            aria-label={`Edit FAQ ${faq.q}`}
                            className="p-1.5 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] text-[#946A20] border border-[#E5E7EB]"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteFaq(faq.id)}
                            aria-label={`Delete FAQ ${faq.q}`}
                            className="p-1.5 rounded-lg bg-[#F7F8FA] hover:bg-red-100 text-red-700 border border-[#E5E7EB]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Blog Article Modal */}
      <dialog
        ref={articleDialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="article-modal-title"
        onClose={() => setArticleModalOpen(false)}
        className="w-[95vw] max-w-2xl rounded-2xl bg-white text-[#202938] border border-[#E5E7EB] p-0 shadow-2xl m-auto"
      >
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-6 py-4">
          <h1 id="article-modal-title" className="text-lg font-sans font-bold text-[#202938]">
            {articleForm.slug ? "Edit Blog Post" : "Add Blog Post"}
          </h1>
          <button
            type="button"
            onClick={() => setArticleModalOpen(false)}
            aria-label="Close modal"
            className="p-1.5 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] text-[#64748B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={saveArticle} className="p-6 space-y-4 text-xs">
          <div>
            <label htmlFor="blog-title-in" className="block font-semibold text-[#64748B] mb-1">
              Article Title *
            </label>
            <input
              id="blog-title-in"
              type="text"
              required
              autoFocus
              value={articleForm.title}
              onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="blog-cat-in" className="block font-semibold text-[#64748B] mb-1">
                Category *
              </label>
              <select
                id="blog-cat-in"
                value={articleForm.category}
                onChange={(e) =>
                  setArticleForm({
                    ...articleForm,
                    category: e.target.value as Exclude<BlogCategory, "All">,
                  })
                }
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              >
                {BLOG_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="blog-status-in" className="block font-semibold text-[#64748B] mb-1">
                Status
              </label>
              <select
                id="blog-status-in"
                value={articleForm.status}
                onChange={(e) =>
                  setArticleForm({
                    ...articleForm,
                    status: e.target.value as "published" | "archived",
                  })
                }
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              >
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="blog-desc-in" className="block font-semibold text-[#64748B] mb-1">
              SEO Meta Description *
            </label>
            <textarea
              id="blog-desc-in"
              rows={2}
              required
              value={articleForm.description}
              onChange={(e) => setArticleForm({ ...articleForm, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
            />
          </div>

          <div>
            <label htmlFor="blog-alt-in" className="block font-semibold text-[#64748B] mb-1">
              Cover Image Alt Text
            </label>
            <input
              id="blog-alt-in"
              type="text"
              value={articleForm.altText}
              onChange={(e) => setArticleForm({ ...articleForm, altText: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
            />
          </div>

          <div>
            <label htmlFor="blog-intro-in" className="block font-semibold text-[#64748B] mb-1">
              Article Introduction Paragraphs
            </label>
            <textarea
              id="blog-intro-in"
              rows={4}
              value={articleForm.introductionText}
              onChange={(e) => setArticleForm({ ...articleForm, introductionText: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
            />
          </div>

          <div className="flex justify-end gap-2 border-t border-[#E5E7EB] pt-4">
            <button
              type="button"
              onClick={() => setArticleModalOpen(false)}
              className="px-4 py-2 rounded-lg bg-[#F7F8FA] text-[#202938]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-brass-500 text-[#202938] font-bold inline-flex items-center gap-1.5"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? "Saving..." : "Save Blog Post"}</span>
            </button>
          </div>
        </form>
      </dialog>

      {/* FAQ Modal */}
      <dialog
        ref={faqDialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="faq-modal-title"
        onClose={() => setFaqModalOpen(false)}
        className="w-[95vw] max-w-xl rounded-2xl bg-white text-[#202938] border border-[#E5E7EB] p-0 shadow-2xl m-auto"
      >
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-6 py-4">
          <h1 id="faq-modal-title" className="text-lg font-sans font-bold text-[#202938]">
            {faqForm.id ? "Edit FAQ Entry" : "Add FAQ Entry"}
          </h1>
          <button
            type="button"
            onClick={() => setFaqModalOpen(false)}
            aria-label="Close modal"
            className="p-1.5 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] text-[#64748B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={saveFaq} className="p-6 space-y-4 text-xs">
          <div>
            <label htmlFor="faq-q-in" className="block font-semibold text-[#64748B] mb-1">
              Question *
            </label>
            <input
              id="faq-q-in"
              type="text"
              required
              autoFocus
              value={faqForm.q}
              onChange={(e) => setFaqForm({ ...faqForm, q: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
            />
          </div>

          <div>
            <label htmlFor="faq-a-in" className="block font-semibold text-[#64748B] mb-1">
              Answer *
            </label>
            <textarea
              id="faq-a-in"
              rows={4}
              required
              value={faqForm.a}
              onChange={(e) => setFaqForm({ ...faqForm, a: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
            />
          </div>

          <div>
            <label htmlFor="faq-status-in" className="block font-semibold text-[#64748B] mb-1">
              Status
            </label>
            <select
              id="faq-status-in"
              value={faqForm.status}
              onChange={(e) =>
                setFaqForm({ ...faqForm, status: e.target.value as "published" | "archived" })
              }
              className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
            >
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 border-t border-[#E5E7EB] pt-4">
            <button
              type="button"
              onClick={() => setFaqModalOpen(false)}
              className="px-4 py-2 rounded-lg bg-[#F7F8FA] text-[#202938]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-brass-500 text-[#202938] font-bold inline-flex items-center gap-1.5"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? "Saving..." : "Save FAQ"}</span>
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
