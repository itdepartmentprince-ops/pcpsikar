"use client";

import { useMemo, useState } from "react";

const BADGE_STYLES = {
  active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  enrolled: "bg-emerald-50 text-emerald-700 border-emerald-200",
  draft: "bg-amber-50 text-amber-800 border-amber-200",
  contacted: "bg-amber-50 text-amber-800 border-amber-200",
  new: "bg-purple-50 text-[#280063] border-purple-200",
  archived: "bg-slate-100 text-slate-600 border-slate-200",
  closed: "bg-slate-100 text-slate-600 border-slate-200",
  inactive: "bg-rose-50 text-rose-700 border-rose-200",
  super_admin: "bg-[#280063] text-[#FFCC00] border-[#280063]",
  admin: "bg-purple-50 text-[#280063] border-purple-200",
  editor: "bg-sky-50 text-sky-700 border-sky-200",
  NEET: "bg-emerald-50 text-emerald-700 border-emerald-200",
  JEE: "bg-indigo-50 text-indigo-700 border-indigo-200",
  "JEE Main": "bg-indigo-50 text-indigo-700 border-indigo-200",
  "JEE Advanced": "bg-purple-50 text-[#280063] border-purple-200",
  "Pre-Foundation": "bg-amber-50 text-amber-800 border-amber-200",
  Foundation: "bg-amber-50 text-amber-800 border-amber-200",
};

function getInitialValues(fields, row = null) {
  const values = {};
  for (const field of fields) {
    if (row && row[field.name] !== undefined && row[field.name] !== null) {
      values[field.name] =
        field.type === "checkbox" ? Boolean(row[field.name]) : String(row[field.name]);
    } else if (row && field.clearOnEdit) {
      values[field.name] = "";
    } else if (field.type === "checkbox") {
      values[field.name] = Boolean(field.defaultValue);
    } else {
      values[field.name] = field.defaultValue !== undefined ? String(field.defaultValue) : "";
    }
  }
  return values;
}

export default function AdminResourceManager({
  resourceLabel,
  singularLabel,
  endpoint,
  initialRows,
  columns,
  fields,
  searchKeys = [],
  filterField,
  filterOptions = [],
  currentUserId = null,
}) {
  const [rows, setRows] = useState(initialRows || []);
  const [search, setSearch] = useState("");
  const [filterVal, setFilterVal] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [formValues, setFormValues] = useState(() => getInitialValues(fields));
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((row) => {
      if (filterField && filterVal !== "all" && String(row[filterField]) !== filterVal) {
        return false;
      }
      if (!q) return true;
      return searchKeys.some((k) =>
        String(row[k] ?? "")
          .toLowerCase()
          .includes(q)
      );
    });
  }, [rows, search, filterVal, filterField, searchKeys]);

  function openCreate() {
    setEditingRow(null);
    setFormValues(getInitialValues(fields));
    setFeedback({ type: "", text: "" });
    setModalOpen(true);
  }

  function openEdit(row) {
    setEditingRow(row);
    setFormValues(getInitialValues(fields, row));
    setFeedback({ type: "", text: "" });
    setModalOpen(true);
  }

  async function refreshFromApi() {
    const res = await fetch(endpoint, { cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success && Array.isArray(data.data)) {
      setRows(data.data);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: "", text: "" });

    try {
      const payload = {};
      for (const field of fields) {
        const val = formValues[field.name];
        if (editingRow && field.clearOnEdit && (!val || !String(val).trim())) {
          continue;
        }
        if (field.type === "number") {
          payload[field.name] = val === "" ? undefined : Number(val);
        } else if (field.type === "checkbox") {
          payload[field.name] = Boolean(val);
        } else {
          payload[field.name] = val;
        }
      }

      const url = editingRow ? `${endpoint}/${editingRow.id}` : endpoint;
      const method = editingRow ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        setFeedback({
          type: "error",
          text: data.message || `Failed to save ${singularLabel}.`,
        });
        setSaving(false);
        return;
      }

      await refreshFromApi();
      setModalOpen(false);
      setFeedback({
        type: "success",
        text: editingRow
          ? `${singularLabel} updated successfully.`
          : `${singularLabel} added successfully.`,
      });
    } catch {
      setFeedback({ type: "error", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(row) {
    if (!window.confirm(`Delete this ${singularLabel}?`)) return;
    setDeletingId(row.id);
    setFeedback({ type: "", text: "" });

    try {
      const res = await fetch(`${endpoint}/${row.id}`, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setFeedback({
          type: "error",
          text: data.message || `Unable to delete ${singularLabel}.`,
        });
        return;
      }
      setRows((prev) => prev.filter((item) => item.id !== row.id));
      setFeedback({ type: "success", text: `${singularLabel} deleted.` });
    } catch {
      setFeedback({ type: "error", text: "Network error while deleting." });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="bg-white rounded-2xl border border-purple-100/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          {searchKeys.length > 0 && (
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${resourceLabel.toLowerCase()}...`}
              className="w-full sm:w-64 px-3.5 py-2 rounded-xl border border-purple-200 bg-slate-50/70 focus:bg-white text-sm text-slate-900 focus:border-[#280063]"
            />
          )}

          {filterField && filterOptions.length > 0 && (
            <select
              value={filterVal}
              onChange={(e) => setFilterVal(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-purple-200 bg-white text-sm font-medium text-slate-800 focus:border-[#280063]"
            >
              <option value="all">All ({rows.length})</option>
              {filterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="px-4 py-2.5 rounded-xl bg-[#280063] hover:bg-[#360082] text-white text-sm font-bold shadow-sm transition-colors shrink-0"
        >
          + Add {singularLabel}
        </button>
      </div>

      {feedback.text && !modalOpen && (
        <div
          className={`rounded-xl px-4 py-3 text-sm font-medium border ${
            feedback.type === "error"
              ? "bg-rose-50 text-rose-700 border-rose-200"
              : "bg-emerald-50 text-emerald-800 border-emerald-200"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Data Table */}
      <div className="bg-white rounded-2xl border border-purple-100/90 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-purple-50/70 border-b border-purple-100 text-xs font-bold uppercase tracking-wider text-[#280063]">
                {columns.map((col) => (
                  <th key={col.key} className="px-4 py-3.5 whitespace-nowrap">
                    {col.label}
                  </th>
                ))}
                <th className="px-4 py-3.5 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-100/70 text-sm">
              {filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length + 1}
                    className="px-4 py-10 text-center text-slate-500"
                  >
                    No {resourceLabel.toLowerCase()} matched your filter.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => {
                  const isSelf = currentUserId !== null && Number(row.id) === Number(currentUserId);
                  return (
                    <tr key={row.id} className="hover:bg-purple-50/30 transition-colors">
                      {columns.map((col) => {
                        const rawVal = row[col.key];
                        if (col.type === "badge") {
                          const display = col.trueLabel && col.falseLabel
                            ? rawVal
                              ? col.trueLabel
                              : col.falseLabel
                            : String(rawVal ?? "-");
                          const style =
                            BADGE_STYLES[String(rawVal)] ||
                            (rawVal === 1 || rawVal === true
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-slate-100 text-slate-700 border-slate-200");
                          return (
                            <td key={col.key} className="px-4 py-3.5 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${style}`}
                              >
                                {display}
                              </span>
                            </td>
                          );
                        }

                        return (
                          <td key={col.key} className="px-4 py-3.5 text-slate-800">
                            <div className={col.bold ? "font-bold text-[#280063]" : ""}>
                              {rawVal !== null && rawVal !== undefined && rawVal !== ""
                                ? String(rawVal)
                                : "—"}
                            </div>
                            {col.subKey && row[col.subKey] && (
                              <div className="text-xs text-slate-500 mt-0.5 truncate max-w-[260px]">
                                {String(row[col.subKey])}
                              </div>
                            )}
                          </td>
                        );
                      })}

                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEdit(row)}
                            className="px-3 py-1.5 rounded-lg border border-purple-200 text-xs font-bold text-[#280063] hover:bg-purple-50 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            disabled={isSelf || deletingId === row.id}
                            onClick={() => handleDelete(row)}
                            title={isSelf ? "Cannot delete your active account" : undefined}
                            className="px-3 py-1.5 rounded-lg border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-50 transition-colors disabled:opacity-40"
                          >
                            {deletingId === row.id ? "..." : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white w-full max-w-lg rounded-3xl border border-purple-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 bg-[#280063] text-white flex items-center justify-between">
              <h2 className="text-base font-extrabold text-white">
                {editingRow ? `Edit ${singularLabel}` : `Add New ${singularLabel}`}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 overflow-y-auto">
              {feedback.text && (
                <div className="rounded-xl px-3.5 py-2.5 text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                  {feedback.text}
                </div>
              )}

              {fields.map((field) => {
                const isRequired =
                  editingRow && field.clearOnEdit ? false : Boolean(field.required);
                const val = formValues[field.name];

                if (field.type === "checkbox") {
                  return (
                    <label key={field.name} className="flex items-center gap-2.5 text-sm font-semibold text-slate-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(val)}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            [field.name]: e.target.checked,
                          }))
                        }
                        className="w-4 h-4 rounded accent-[#280063]"
                      />
                      <span>{field.label}</span>
                    </label>
                  );
                }

                if (field.type === "select") {
                  return (
                    <div key={field.name}>
                      <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1">
                        {field.label}
                      </label>
                      <select
                        required={isRequired}
                        value={val}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            [field.name]: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-purple-200 bg-white text-sm text-slate-900 focus:border-[#280063]"
                      >
                        {field.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                }

                if (field.type === "textarea") {
                  return (
                    <div key={field.name}>
                      <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1">
                        {field.label}
                      </label>
                      <textarea
                        rows={3}
                        required={isRequired}
                        value={val}
                        placeholder={field.placeholder || ""}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            [field.name]: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-purple-200 bg-slate-50/70 focus:bg-white text-sm text-slate-900 focus:border-[#280063]"
                      />
                    </div>
                  );
                }

                return (
                  <div key={field.name}>
                    <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1">
                      {field.label}
                      {editingRow && field.clearOnEdit && (
                        <span className="ml-1 font-normal lowercase text-slate-500">
                          (leave blank to keep unchanged)
                        </span>
                      )}
                    </label>
                    <input
                      type={field.type || "text"}
                      required={isRequired}
                      value={val}
                      placeholder={field.placeholder || ""}
                      onChange={(e) =>
                        setFormValues((prev) => ({
                          ...prev,
                          [field.name]: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-purple-200 bg-slate-50/70 focus:bg-white text-sm text-slate-900 focus:border-[#280063]"
                    />
                  </div>
                );
              })}

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-purple-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-[#280063] hover:bg-[#360082] text-white text-sm font-bold disabled:opacity-60"
                >
                  {saving ? "Saving..." : editingRow ? "Save Changes" : `Create ${singularLabel}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
