"use client";

import { useState } from "react";
import { MessageSquareIcon } from "@/components/icons/PcpIcons";

function makeAvatarSvg(name) {
  const ch = encodeURIComponent((name || "P")[0].toUpperCase());
  return (
    "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 40 40%27%3E%3Crect width=%2740%27 height=%2740%27 rx=%2720%27 fill=%27%23280063%27/%3E%3Ctext x=%2750%25%27 y=%2755%25%27 dominant-baseline=%27middle%27 text-anchor=%27middle%27 fill=%27%23ffffff%27 font-family=%27sans-serif%27 font-weight=%27bold%27 font-size=%2718%27%3E" +
    ch +
    "%3C/text%3E%3C/svg%3E"
  );
}

export function ReviewAvatar({ src, name }) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imgSrc}
      alt={name}
      width={28}
      height={28}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setImgSrc(makeAvatarSvg(name))}
      className="w-7 h-7 rounded-full object-cover border border-purple-200 shrink-0 shadow-2xs"
    />
  );
}

export function ReviewFooterWithReply({ verifiedBadge, ownerReply }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="pt-1.5 border-t border-purple-50 flex items-center justify-between text-xs">
        {verifiedBadge}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="rev-reply-toggle text-xs font-bold text-[#280063] flex items-center gap-1 cursor-pointer transition-colors"
        >
          <MessageSquareIcon className="w-2.5 h-2.5 text-[#280063]" />
          <span>PCP Reply</span>
        </button>
      </div>
      <div
        className={`rev-reply-box ${
          open ? "" : "hidden "
        }mt-2 p-2 rounded-lg bg-purple-50/80 text-slate-700 text-xs leading-relaxed border border-purple-100`}
      >
        <span className="text-xs font-bold uppercase tracking-wider text-[#280063] block mb-0.5">
          Official Response from PCP Sikar:
        </span>
        {ownerReply}
      </div>
    </>
  );
}
