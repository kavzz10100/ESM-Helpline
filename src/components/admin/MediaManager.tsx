"use client";

import { useCallback, useEffect, useState } from "react";
import { Film, Plus, Trash2, Upload, Video } from "lucide-react";
import { MEDIA_CATEGORIES, type MediaVideoItem } from "@/data/mediaVideos";

export function MediaManager() {
  const [videos, setVideos] = useState<MediaVideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<"video" | "poster" | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  const [form, setForm] = useState({
    title: "",
    category: MEDIA_CATEGORIES[0],
    duration: "03:00",
    description: "",
    posterImage: "/banners/sparsh-ppo-guidance.webp",
    sourceType: "mp4" as "mp4" | "embed",
    videoUrl: "/videos/",
    embedUrl: "",
    publishedDate: new Date().toISOString().slice(0, 10),
    relatedServiceHref: "/services",
    relatedServiceLabel: "View Service Guide",
  });

  const loadVideos = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/media");
      if (res.ok) {
        const data = await res.json();
        setVideos(data.videos || []);
      }
    } catch {
      setFeedback({ type: "err", msg: "Failed to load media videos." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadVideos();
  }, [loadVideos]);

  const handleFileUpload = async (
    field: "video" | "poster",
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingField(field);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append("folder", "media");
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      if (field === "video") {
        setForm((p) => ({ ...p, sourceType: "mp4", videoUrl: data.url }));
      } else {
        setForm((p) => ({ ...p, posterImage: data.url }));
      }
      setFeedback({ type: "ok", msg: `Uploaded to ${data.url}.` });
    } catch (err) {
      setFeedback({
        type: "err",
        msg: err instanceof Error ? err.message : "Upload failed.",
      });
    } finally {
      setUploadingField(null);
      e.target.value = "";
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not add video.");
      }
      setFeedback({ type: "ok", msg: `Added video "${data.video.title}".` });
      setForm((prev) => ({
        ...prev,
        title: "",
        description: "",
        embedUrl: "",
        videoUrl: "/videos/",
      }));
      await loadVideos();
    } catch (err) {
      setFeedback({
        type: "err",
        msg: err instanceof Error ? err.message : "Failed to save video.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setFeedback(null);
    const res = await fetch(`/api/admin/media?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback({ type: "err", msg: data.error || "Delete failed." });
      return;
    }
    setFeedback({ type: "ok", msg: "Custom video deleted." });
    await loadVideos();
  };

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2.5 border-b border-[#E5E7EB] pb-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#183D2B] text-[#E6CB84]">
            <Film className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-[#202938]">Media &amp; Video Showcase Manager</h2>
            <p className="text-xs text-[#64748B]">
              Add MP4 clips (`/videos/...` or Supabase Storage public URLs) or YouTube/Instagram embeds.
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
          <div>
            <label className="label text-xs" htmlFor="media-title">Title</label>
            <input
              id="media-title"
              className="input text-sm"
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. How to Download SPARSH Form 16"
            />
          </div>
          <div>
            <label className="label text-xs" htmlFor="media-category">Category</label>
            <select
              id="media-category"
              className="input text-sm"
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value as (typeof MEDIA_CATEGORIES)[number] }))}
            >
              {MEDIA_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label text-xs" htmlFor="media-source-type">Source Type</label>
            <select
              id="media-source-type"
              className="input text-sm"
              value={form.sourceType}
              onChange={(e) => setForm((p) => ({ ...p, sourceType: e.target.value as "mp4" | "embed" }))}
            >
              <option value="mp4">MP4 Video File (/videos/... or Storage URL)</option>
              <option value="embed">YouTube / Instagram URL</option>
            </select>
          </div>
          {form.sourceType === "mp4" ? (
            <div>
              <label className="label text-xs" htmlFor="media-mp4">MP4 URL, /videos/ Path, or Upload</label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="media-mp4"
                  className="input text-sm"
                  required
                  value={form.videoUrl}
                  onChange={(e) => setForm((p) => ({ ...p, videoUrl: e.target.value }))}
                  placeholder="/videos/guide.mp4 or https://.../video.mp4"
                />
                <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#CFD8C9] bg-[#F7F8F2] px-3 py-2 text-xs font-bold text-[#183D2B] hover:border-[#183D2B]">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{uploadingField === "video" ? "Uploading..." : "Upload MP4"}</span>
                  <input
                    type="file"
                    accept="video/mp4,video/webm"
                    onChange={(e) => handleFileUpload("video", e)}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>
          ) : (
            <div>
              <label className="label text-xs" htmlFor="media-embed">YouTube / Instagram URL</label>
              <input
                id="media-embed"
                className="input text-sm"
                required
                value={form.embedUrl}
                onChange={(e) => setForm((p) => ({ ...p, embedUrl: e.target.value }))}
                placeholder="https://www.youtube.com/watch?v=..."
              />
            </div>
          )}
          <div>
            <label className="label text-xs" htmlFor="media-poster">Poster Thumbnail Path / Upload</label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="media-poster"
                className="input text-sm"
                required
                value={form.posterImage}
                onChange={(e) => setForm((p) => ({ ...p, posterImage: e.target.value }))}
              />
              <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#CFD8C9] bg-[#F7F8F2] px-3 py-2 text-xs font-bold text-[#183D2B] hover:border-[#183D2B]">
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{uploadingField === "poster" ? "Uploading..." : "Upload Image"}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => handleFileUpload("poster", e)}
                  className="sr-only"
                />
              </label>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label text-xs" htmlFor="media-duration">Duration</label>
              <input
                id="media-duration"
                className="input text-sm"
                required
                value={form.duration}
                onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))}
              />
            </div>
            <div>
              <label className="label text-xs" htmlFor="media-date">Published Date</label>
              <input
                id="media-date"
                type="date"
                className="input text-sm"
                required
                value={form.publishedDate}
                onChange={(e) => setForm((p) => ({ ...p, publishedDate: e.target.value }))}
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className="label text-xs" htmlFor="media-desc">Brief Description</label>
            <textarea
              id="media-desc"
              rows={2}
              className="input text-sm"
              required
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            />
          </div>
          <div className="sm:col-span-2 flex justify-end">
            <button type="submit" disabled={saving} className="btn btn-primary btn-sm">
              <Plus className="h-4 w-4" />
              <span>{saving ? "Saving..." : "Add Media Video"}</span>
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <h3 className="text-base font-bold text-[#202938]">Published Videos ({videos.length})</h3>
        {loading ? (
          <p className="mt-3 text-sm text-[#64748B]">Loading videos...</p>
        ) : (
          <div className="mt-4 divide-y divide-[#E5E7EB]">
            {videos.map((v) => (
              <div key={v.id} className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <Video className="mt-1 h-4 w-4 shrink-0 text-[#183D2B]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#202938]">{v.title}</p>
                    <p className="text-xs text-[#64748B]">
                      {v.category} &bull; {v.duration} &bull; {v.sourceType.toUpperCase()} ({v.videoUrl || v.embedUrl})
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(v.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Remove</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
