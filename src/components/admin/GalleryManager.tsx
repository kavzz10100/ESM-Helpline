"use client";

import { useCallback, useEffect, useState } from "react";
import { Image as ImageIcon, Plus, Trash2, Upload } from "lucide-react";
import type { ManagedGalleryItem } from "@/lib/galleryStore";

export function GalleryManager() {
  const [items, setItems] = useState<ManagedGalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  const [form, setForm] = useState({
    src: "",
    alt: "",
    caption: "",
  });

  const loadGallery = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/gallery");
      if (res.ok) {
        const data = await res.json();
        setItems(data.items || []);
      }
    } catch {
      setFeedback({ type: "err", msg: "Failed to load gallery items." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGallery();
  }, [loadGallery]);

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append("folder", "gallery");
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setForm((p) => ({
        ...p,
        src: data.url,
        alt: p.alt || file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " "),
      }));
      setFeedback({ type: "ok", msg: `Uploaded image to ${data.url}. Click Publish Gallery Photo to save.` });
    } catch (err) {
      setFeedback({
        type: "err",
        msg: err instanceof Error ? err.message : "Could not upload image.",
      });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not add gallery photo.");
      setFeedback({ type: "ok", msg: `Published gallery photo "${data.item.alt}".` });
      setForm({ src: "", alt: "", caption: "" });
      await loadGallery();
    } catch (err) {
      setFeedback({
        type: "err",
        msg: err instanceof Error ? err.message : "Failed to save gallery photo.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    const res = await fetch(`/api/admin/gallery?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback({ type: "err", msg: data.error || "Delete failed." });
      return;
    }
    setFeedback({ type: "ok", msg: "Gallery photo removed." });
    await loadGallery();
  };

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2.5 border-b border-[#E5E7EB] pb-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#183D2B] text-[#E6CB84]">
            <ImageIcon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-[#202938]">Community &amp; Outreach Gallery Manager</h2>
            <p className="text-xs text-[#64748B]">
              Upload photos directly or paste a Supabase Storage / public image URL to display on the homepage gallery.
            </p>
          </div>
        </div>

        {feedback && (
          <div
            role="alert"
            className={`mt-4 rounded-lg border px-4 py-2.5 text-sm font-medium ${
              feedback.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {feedback.msg}
          </div>
        )}

        <form onSubmit={handleCreate} className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label text-xs" htmlFor="gallery-upload-file">Upload Photo File (PNG / JPG / WebP)</label>
            <label
              htmlFor="gallery-upload-file"
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#CFD8C9] bg-[#F7F8F2] px-4 py-2.5 text-xs font-bold text-[#183D2B] hover:border-[#183D2B]"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>{uploading ? "Uploading..." : "Choose Gallery Image File"}</span>
              <input
                id="gallery-upload-file"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleUploadImage}
                className="sr-only"
              />
            </label>
          </div>

          <div>
            <label className="label text-xs" htmlFor="gallery-src">Image Path or URL</label>
            <input
              id="gallery-src"
              className="input text-sm"
              required
              value={form.src}
              onChange={(e) => setForm((p) => ({ ...p, src: e.target.value }))}
              placeholder="/uploads/gallery/outreach.webp or https://..."
            />
          </div>

          <div>
            <label className="label text-xs" htmlFor="gallery-alt">Alt Text Description</label>
            <input
              id="gallery-alt"
              className="input text-sm"
              required
              value={form.alt}
              onChange={(e) => setForm((p) => ({ ...p, alt: e.target.value }))}
              placeholder="e.g. Polur veteran pension awareness camp"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="label text-xs" htmlFor="gallery-caption">Optional Caption</label>
            <input
              id="gallery-caption"
              className="input text-sm"
              value={form.caption}
              onChange={(e) => setForm((p) => ({ ...p, caption: e.target.value }))}
              placeholder="Short caption displayed below photo"
            />
          </div>

          <div className="sm:col-span-2 flex justify-end">
            <button type="submit" disabled={saving || uploading} className="btn btn-primary btn-sm">
              <Plus className="h-4 w-4" />
              <span>{saving ? "Publishing..." : "Publish Gallery Photo"}</span>
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <h3 className="text-base font-bold text-[#202938]">Gallery Photos ({items.length})</h3>
        {loading ? (
          <p className="mt-3 text-sm text-[#64748B]">Loading gallery photos...</p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div key={item.id} className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F8FAFC]">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#10291D]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.src} alt={item.alt} className="h-full w-full object-cover" />
                </div>
                <div className="flex items-start justify-between gap-2 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#202938]">{item.caption || item.alt}</p>
                    <p className="truncate text-[11px] text-[#64748B]">{item.src}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    aria-label={`Remove ${item.alt}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-red-200 px-2 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
