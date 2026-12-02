"use client";

import { useState } from "react";
import { CheckCircleIcon } from "@/components/icons/PcpIcons";

export default function FooterSubscribeForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
    }, 2500);
  }

  return (
    <>
      <div
        id="footer-subscribe-success"
        className={`${
          subscribed ? "" : "hidden "
        }p-3 rounded-xl bg-purple-50 border border-purple-200 text-xs text-[#280063] font-bold flex items-center gap-2 shadow-2xs`}
      >
        <CheckCircleIcon className="w-4 h-4 text-emerald-600" />
        <span>Thank you for subscribing!</span>
      </div>

      <form
        id="footer-subscribe-form"
        onSubmit={handleSubmit}
        className={`${
          subscribed ? "hidden " : ""
        }space-y-2 max-w-md lg:max-w-none`}
      >
        <div className="relative">
          <input
            id="footer-subscribe-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter parent/student email"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-purple-200/90 text-slate-900 placeholder:text-slate-500 text-xs focus:border-[#280063] focus:ring-2 focus:ring-purple-100 outline-none shadow-2xs"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg bg-gradient-to-r from-[#280063] to-[#280063] text-white font-bold text-xs flex items-center gap-1 transition-all cursor-pointer"
          >
            <span>Join</span>
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
              <path d="m21.854 2.147-10.94 10.939" />
            </svg>
          </button>
        </div>
        <span className="text-xs text-slate-600 font-medium block">
          Official alerts only. No spam. Unsubscribe anytime.
        </span>
      </form>
    </>
  );
}
