"use client";

import { useState, type FormEvent } from "react";

// Trang tĩnh không có máy chủ gửi mail, nên form mở ứng dụng email của
// người xem với nội dung đã điền sẵn.
export function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = name ? `Portfolio inquiry from ${name}` : "Portfolio inquiry";
    const body = `${message}\n\n— ${name}${from ? ` (${from})` : ""}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card flex w-full flex-col gap-3.5 p-7"
    >
      <label className="sr-only" htmlFor="contact-name">
        Full name
      </label>
      <input
        id="contact-name"
        className="field"
        type="text"
        placeholder="Full name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <label className="sr-only" htmlFor="contact-email">
        Email
      </label>
      <input
        id="contact-email"
        className="field"
        type="email"
        placeholder="Email"
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        required
      />
      <label className="sr-only" htmlFor="contact-message">
        Message
      </label>
      <textarea
        id="contact-message"
        className="field"
        rows={4}
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />
      <button type="submit" className="btn-primary w-fit">
        Send message
      </button>
    </form>
  );
}
