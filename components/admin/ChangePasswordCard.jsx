"use client";

import { useState } from "react";

export default function ChangePasswordCard() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMsg({ type: "", text: "" });
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setMsg({ type: "error", text: data.message || "Failed to update password." });
      } else {
        setMsg({ type: "success", text: data.message || "Password updated." });
        setCurrentPassword("");
        setNewPassword("");
      }
    } catch {
      setMsg({ type: "error", text: "Network error while changing password." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-purple-100/90 p-5 sm:p-6 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-extrabold text-[#280063]">
            Update My Login Password
          </h2>
          <div className="text-xs text-slate-600 mt-0.5">
            Updates your password hash directly inside `pcpdb.login`.
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-3">
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Current password"
            className="px-3.5 py-2 rounded-xl border border-purple-200 bg-slate-50/70 focus:bg-white text-sm text-slate-900"
          />
          <input
            type="password"
            required
            minLength={6}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password (min 6)"
            className="px-3.5 py-2 rounded-xl border border-purple-200 bg-slate-50/70 focus:bg-white text-sm text-slate-900"
          />
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 rounded-xl bg-[#FFCC00] hover:bg-[#e6b800] text-[#280063] text-sm font-extrabold transition-colors disabled:opacity-60"
          >
            {saving ? "Updating..." : "Change Password"}
          </button>
        </form>
      </div>

      {msg.text && (
        <div
          className={`mt-3 rounded-xl px-3.5 py-2 text-xs font-semibold border ${
            msg.type === "error"
              ? "bg-rose-50 text-rose-700 border-rose-200"
              : "bg-emerald-50 text-emerald-800 border-emerald-200"
          }`}
        >
          {msg.text}
        </div>
      )}
    </div>
  );
}
