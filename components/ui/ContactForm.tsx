"use client";

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot check
    if (data.get("website")) {
      setState("success");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          propertyType: data.get("propertyType"),
          message: data.get("message"),
        }),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        setState("success");
        form.reset();
      } else {
        const json = await res.json();
        setErrorMsg(json.error || "Something went wrong. Please email us directly.");
        setState("error");
      }
    } catch {
      setErrorMsg("Something went wrong. Please email us directly.");
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="bg-[#6B7F5C]/10 border border-[#6B7F5C]/30 rounded-2xl p-8 text-center">
        <p className="font-serif text-xl text-[#2A2A2A] mb-2">Message received.</p>
        <p className="text-sm text-[#5A5A5A]">
          We&apos;ll be in touch within 48 hours. — Eric &amp; Bonny
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot */}
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <label className="block text-sm font-sans text-[#2A2A2A] mb-1.5" htmlFor="name">
          Full name <span className="text-[#6B7F5C]">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full border border-[#E5DFD3] rounded-lg px-4 py-2.5 text-sm bg-white text-[#2A2A2A] placeholder:text-[#5A5A5A]/60 focus:outline-none focus:border-[#6B7F5C]"
          placeholder="Your name"
        />
      </div>

      <div>
        <label className="block text-sm font-sans text-[#2A2A2A] mb-1.5" htmlFor="email">
          Email <span className="text-[#6B7F5C]">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full border border-[#E5DFD3] rounded-lg px-4 py-2.5 text-sm bg-white text-[#2A2A2A] placeholder:text-[#5A5A5A]/60 focus:outline-none focus:border-[#6B7F5C]"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label className="block text-sm font-sans text-[#2A2A2A] mb-1.5" htmlFor="propertyType">
          Property type
        </label>
        <select
          id="propertyType"
          name="propertyType"
          className="w-full border border-[#E5DFD3] rounded-lg px-4 py-2.5 text-sm bg-white text-[#2A2A2A] focus:outline-none focus:border-[#6B7F5C]"
        >
          <option value="">Select (optional)</option>
          <option>Multifamily 30–99 units</option>
          <option>Multifamily 100+ units</option>
          <option>Family Office or Capital Allocator</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-sans text-[#2A2A2A] mb-1.5" htmlFor="message">
          What are you working on? <span className="text-[#6B7F5C]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          maxLength={500}
          rows={5}
          className="w-full border border-[#E5DFD3] rounded-lg px-4 py-2.5 text-sm bg-white text-[#2A2A2A] placeholder:text-[#5A5A5A]/60 focus:outline-none focus:border-[#6B7F5C] resize-none"
          placeholder="Tell us about your property or situation..."
        />
      </div>

      {state === "error" && (
        <p className="text-sm text-red-600">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="w-full bg-[#6B7F5C] text-white rounded-lg px-5 py-3 text-sm font-medium hover:bg-[#3F4F38] transition-colors disabled:opacity-60"
      >
        {state === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
