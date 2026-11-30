"use client";

import { useCallback, useEffect, useState } from "react";
import { TButton } from "@/types/eventButton";
import {
  createButton,
  getAllButtons,
  updateButton,
} from "@/service/eventButon";

const emptyForm = { buttonName: "", buttonLink: "" };

export default function EventButtonDashboard() {
  const [buttons, setButtons] = useState<TButton[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getAllButtons();
      const data = res?.data;
      setButtons(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load buttons");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const activeButton = buttons.find((b) => b.buttonStatus === "active");

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (editingId) {
        await updateButton(editingId, form);
      } else {
        await createButton({ ...form, buttonStatus: "inactive" });
      }
      resetForm();
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save the button");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (btn: TButton) => {
    setEditingId(btn._id);
    setForm({ buttonName: btn.buttonName, buttonLink: btn.buttonLink });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Only one button can be active at a time, so turning one on turns the others off.
  const handleToggle = async (btn: TButton) => {
    setBusyId(btn._id);
    setError("");
    try {
      if (btn.buttonStatus === "active") {
        await updateButton(btn._id, { buttonStatus: "inactive" });
      } else {
        const others = buttons.filter(
          (b) => b._id !== btn._id && b.buttonStatus === "active",
        );
        await Promise.all(
          others.map((b) => updateButton(b._id, { buttonStatus: "inactive" })),
        );
        await updateButton(btn._id, { buttonStatus: "active" });
      }
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not change the status");
    } finally {
      setBusyId(null);
    }
  };

  const inputClass =
    "w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm placeholder:text-stone-400 focus:border-stone-900 focus:outline-none focus:ring-2 focus:ring-[#EEB84C]";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Event button</h1>
        <p className="mt-1 text-sm text-stone-600">
          {activeButton ? (
            <>
              The homepage is showing{" "}
              <span className="font-semibold">{activeButton.buttonName}</span>.
            </>
          ) : (
            "No button is active, so the homepage shows the Activities button."
          )}
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-lg border border-stone-200 bg-white p-5"
      >
        <h2 className="mb-4 text-base font-semibold">
          {editingId ? "Edit button" : "Add a button"}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="buttonName"
              className="mb-1 block text-sm font-medium"
            >
              Button name
            </label>
            <input
              id="buttonName"
              required
              value={form.buttonName}
              onChange={(e) => setForm({ ...form, buttonName: e.target.value })}
              placeholder="Donate for Ramadan"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="buttonLink"
              className="mb-1 block text-sm font-medium"
            >
              Button link
            </label>
            <input
              id="buttonLink"
              required
              value={form.buttonLink}
              onChange={(e) => setForm({ ...form, buttonLink: e.target.value })}
              placeholder="/donations or https://..."
              className={inputClass}
            />
          </div>
        </div>
        <div className="mt-5 flex gap-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-[#EEB84C] px-4 py-2 text-sm font-semibold text-stone-900 hover:bg-[#d9a53f] focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId ? "Save changes" : "Add button"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-md border border-stone-300 px-4 py-2 text-sm font-medium hover:bg-stone-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EEB84C]"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <section className="rounded-lg border border-stone-200 bg-white">
        <h2 className="border-b border-stone-200 px-5 py-4 text-base font-semibold">
          All buttons ({buttons.length})
        </h2>

        {loading ? (
          <p className="px-5 py-8 text-sm text-stone-500">Loading buttons...</p>
        ) : buttons.length === 0 ? (
          <p className="px-5 py-8 text-sm text-stone-500">
            No buttons yet. Add one using the form above.
          </p>
        ) : (
          <ul className="divide-y divide-stone-200">
            {buttons.map((btn) => {
              const isActive = btn.buttonStatus === "active";
              return (
                <li
                  key={btn._id}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate font-medium">{btn.buttonName}</p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          isActive
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-stone-100 text-stone-600"
                        }`}
                      >
                        {isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                    <p className="truncate text-sm text-stone-500">
                      {btn.buttonLink}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isActive}
                      aria-label={`${isActive ? "Deactivate" : "Activate"} ${btn.buttonName}`}
                      disabled={busyId === btn._id}
                      onClick={() => handleToggle(btn)}
                      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2 disabled:opacity-50 ${
                        isActive ? "bg-emerald-600" : "bg-stone-300"
                      }`}
                    >
                      <span
                        className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                          isActive ? "translate-x-5" : ""
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEdit(btn)}
                      className="rounded-md border border-stone-300 px-3 py-1.5 text-sm font-medium hover:bg-stone-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EEB84C]"
                    >
                      Edit
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
