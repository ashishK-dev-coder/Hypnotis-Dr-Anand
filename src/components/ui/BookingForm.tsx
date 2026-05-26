"use client";

import { useMemo, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function BookingForm({ cta }: { cta: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const startedAt = useMemo(() => Date.now(), []);

  async function submit(formData: FormData) {
    setStatus("loading");
    setMessage("");

    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: formData.get("fullName"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        seats: Number(formData.get("seats") || 1),
        website: formData.get("website"),
        startedAt,
      }),
    });

    const payload = await response.json();
    setStatus(response.ok ? "success" : "error");
    setMessage(payload.message || "Something went wrong.");
  }

  return (
    <form action={submit} className="mt-6 grid gap-3">
      <input
        className="hidden"
        name="website"
        tabIndex={-1}
        type="text"
        autoComplete="off"
      />
      <input
        className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-950"
        name="fullName"
        placeholder="Full name"
        required
      />
      <input
        className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-950"
        name="email"
        placeholder="Email"
        required
        type="email"
      />
      <input
        className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-950"
        name="phone"
        placeholder="Phone"
        required
      />
      <input
        className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-950"
        defaultValue={1}
        min={1}
        name="seats"
        placeholder="Seats"
        required
        type="number"
      />
      <button
        className="rounded-2xl bg-slate-950 px-6 py-4 font-black text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
        disabled={status === "loading"}
        type="submit"
      >
        {status === "loading" ? "Saving..." : cta}
      </button>
      {message ? (
        <p
          className={`rounded-2xl p-3 text-sm font-bold ${
            status === "success"
              ? "bg-emerald-50 text-emerald-800"
              : "bg-red-50 text-red-700"
          }`}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
