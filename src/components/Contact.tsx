"use client";

import { useState } from "react";

const GITHUB = "https://github.com/kaetojn";

/**
 * Contact links. LinkedIn and email live in server environment variables, never in the repo or the page HTML:
 * LinkedIn is a redirect through /api/contact/linkedin, and the email address is fetched on click.
 */
export function ContactLinks({ className = "", linkClass = "" }: { className?: string; linkClass?: string }) {
  const [failed, setFailed] = useState(false);

  // fetch the address on click and go straight to a new email; the address is never shown on the page
  async function openEmail() {
    try {
      const res = await fetch("/api/contact/email", { method: "POST", headers: { "x-portfolio": "1" } });
      if (!res.ok) throw new Error();
      const { email } = (await res.json()) as { email: string };
      window.location.href = `mailto:${email}`;
    } catch {
      setFailed(true);
    }
  }

  return (
    <ul className={className}>
      <li>
        <a className={linkClass} href={GITHUB} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </li>
      <li>
        <a className={linkClass} href="/api/contact/linkedin" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </li>
      <li>
        <button type="button" className={linkClass} onClick={openEmail}>
          {failed ? "Email unavailable" : "Email"}
        </button>
      </li>
    </ul>
  );
}
