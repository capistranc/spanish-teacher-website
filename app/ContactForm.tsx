"use client";

export default function ContactForm() {
  return (
    <form
      className="bg-white rounded-2xl p-8 text-left shadow-xl"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="grid md:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Your Name
          </label>
          <input
            type="text"
            placeholder="Jane Smith"
            className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#c84b11] transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            placeholder="jane@example.com"
            className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#c84b11] transition-colors"
          />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Current Level
          </label>
          <select className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#c84b11] transition-colors bg-white text-stone-700">
            <option>Complete Beginner</option>
            <option>Elementary (A1–A2)</option>
            <option>Intermediate (B1–B2)</option>
            <option>Advanced (C1–C2)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Main Goal
          </label>
          <select className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#c84b11] transition-colors bg-white text-stone-700">
            <option>General / Conversational</option>
            <option>Business Spanish</option>
            <option>Exam Preparation (DELE)</option>
            <option>Travel</option>
            <option>Heritage / Family</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div className="mb-6">
        <label className="block text-sm font-medium text-stone-700 mb-1.5">
          Anything else I should know? (optional)
        </label>
        <textarea
          rows={3}
          placeholder="Tell me about your goals, schedule preferences, or any questions..."
          className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#c84b11] transition-colors resize-none"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-[#c84b11] text-white py-3.5 rounded-full font-semibold hover:bg-[#9e3a0c] transition-colors text-base"
      >
        Send My Request
      </button>
      <p className="text-center text-xs text-stone-400 mt-4">
        I&apos;ll reply within 24 hours to confirm your free lesson. No spam, ever.
      </p>
    </form>
  );
}
