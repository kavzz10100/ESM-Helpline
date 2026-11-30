"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText,
  MapPin,
  ExternalLink,
  BookOpen,
  Eye,
  CheckCircle2,
} from "lucide-react";
import { articles } from "@/lib/articles";
import { stateWelfareProfiles } from "@/lib/stateWelfareSchemesData";

export function ContentManager() {
  const [activeSubtab, setActiveSubtab] = useState<"blogs" | "welfare">("blogs");
  const statesList = Object.values(stateWelfareProfiles);

  return (
    <div className="space-y-4">
      {/* Subtab Selector */}
      <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-serif font-bold text-white flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-brass-400" />
            <span>Website Knowledge Base & Directory Management</span>
          </h2>
          <p className="text-xs text-stone-300">
            Audit published guides, verify state welfare department links, and inspect SEO content.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-stone-800 p-1 rounded-lg border border-stone-700">
          <button
            type="button"
            onClick={() => setActiveSubtab("blogs")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              activeSubtab === "blogs"
                ? "bg-brass-500 text-stone-950 shadow"
                : "text-stone-300 hover:text-white"
            }`}
          >
            Blog Articles ({articles.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveSubtab("welfare")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              activeSubtab === "welfare"
                ? "bg-brass-500 text-stone-950 shadow"
                : "text-stone-300 hover:text-white"
            }`}
          >
            State Directory ({statesList.length})
          </button>
        </div>
      </div>

      {activeSubtab === "blogs" ? (
        <div className="bg-stone-900 border border-stone-800 rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-stone-800 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <FileText className="h-4 w-4 text-brass-400" />
              <span>Published Veteran Assistance & Pension Articles</span>
            </h3>
            <Link
              href="/blog"
              target="_blank"
              className="text-xs text-brass-400 hover:text-brass-300 flex items-center gap-1 font-medium"
            >
              <span>View Public Blog</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-950 text-stone-400 uppercase tracking-wider border-b border-stone-800 text-[11px]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Title & Slug</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Published</th>
                  <th className="px-4 py-3 font-semibold">SEO & JSON-LD</th>
                  <th className="px-4 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/80 text-stone-200">
                {articles.map((post) => (
                  <tr key={post.slug} className="hover:bg-stone-800/60 transition-colors">
                    <td className="px-4 py-3 max-w-sm">
                      <div className="font-semibold text-white line-clamp-1">{post.title}</div>
                      <div className="text-[11px] text-stone-400 font-mono">/blog/{post.slug}</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-stone-800 text-stone-300 border border-stone-700">
                        {post.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-stone-400 text-[11px]">
                      {post.published}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Article & FAQ Schema</span>
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-right">
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="px-3 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium inline-flex items-center gap-1 border border-stone-700"
                      >
                        <Eye className="h-3 w-3" />
                        <span>Preview</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-stone-900 border border-stone-800 rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-stone-800 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brass-400" />
              <span>State & Union Territory Ex-Servicemen Welfare Directories</span>
            </h3>
            <Link
              href="/state-wise-welfare"
              target="_blank"
              className="text-xs text-brass-400 hover:text-brass-300 flex items-center gap-1 font-medium"
            >
              <span>View Interactive Map</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-950 text-stone-400 uppercase tracking-wider border-b border-stone-800 text-[11px]">
                <tr>
                  <th className="px-4 py-3 font-semibold">State / Union Territory</th>
                  <th className="px-4 py-3 font-semibold">Welfare Department / Board</th>
                  <th className="px-4 py-3 font-semibold">Documented Schemes</th>
                  <th className="px-4 py-3 font-semibold">Official Website</th>
                  <th className="px-4 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/80 text-stone-200">
                {statesList.map((st) => (
                  <tr key={st.slug} className="hover:bg-stone-800/60 transition-colors">
                    <td className="px-4 py-3 font-semibold text-white whitespace-nowrap">
                      {st.name}
                    </td>
                    <td className="px-4 py-3 text-stone-300 text-xs">
                      {st.boardInfo.departmentName || st.boardInfo.boardName}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-stone-300">
                      <span className="font-mono font-bold text-brass-400">{st.schemes.length}</span> schemes
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <a
                        href={st.boardInfo.officialWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 text-[11px]"
                      >
                        <span className="truncate max-w-[150px]">{st.boardInfo.officialWebsite}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-right">
                      <Link
                        href={`/state-wise-welfare?state=${st.slug}`}
                        target="_blank"
                        className="px-3 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium inline-flex items-center gap-1 border border-stone-700"
                      >
                        <Eye className="h-3 w-3" />
                        <span>View</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
