"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { LIVE_ORIGIN, SEARCH_CATEGORIES, SEARCH_POSTS } from "@/data/homeData";
import { CloseXIcon, CompassIcon, SearchIcon } from "@/components/icons/PcpIcons";

export default function NavbarSearch({ variant = "desktop" }) {
  const [query, setQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef(null);

  const trimmed = query.trim();

  const results = useMemo(() => {
    if (trimmed.length < 2) return { categories: [], blogs: [] };
    const lower = trimmed.toLowerCase();
    return {
      categories: SEARCH_CATEGORIES.filter(
        (c) =>
          c.name.toLowerCase().includes(lower) || c.slug.includes(lower)
      ),
      blogs: SEARCH_POSTS.filter(
        (p) =>
          p.title.toLowerCase().includes(lower) ||
          p.excerpt.toLowerCase().includes(lower)
      ),
    };
  }, [trimmed]);

  useEffect(() => {
    function handleOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === "Escape") setDropdownOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (trimmed) {
      const targetUrl = new URL("/search", LIVE_ORIGIN);
      targetUrl.searchParams.set("q", trimmed);
      window.location.assign(targetUrl.toString());
    }
  }

  function handleChange(e) {
    const val = e.target.value;
    setQuery(val);
    setDropdownOpen(val.trim().length >= 2);
  }

  function handleClear() {
    setQuery("");
    setDropdownOpen(false);
  }

  const showDropdown = dropdownOpen && trimmed.length >= 2;

  if (variant === "mobile") {
    return (
      <div id="mobile-search-container" ref={containerRef} className="px-4 mb-4">
        <form
          id="mobile-search-form"
          onSubmit={handleSubmit}
          className="relative flex items-center"
        >
          <SearchIcon className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            id="mobile-search-input"
            type="text"
            value={query}
            onChange={handleChange}
            placeholder="Search coaching, schools, exams..."
            autoComplete="off"
            className="w-full pl-9 pr-8 py-2.5 rounded-xl text-xs font-medium bg-purple-100/50 border border-purple-200/90 text-purple-950 placeholder:text-purple-400 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-600/20"
          />
          <button
            id="mobile-search-clear"
            type="button"
            aria-label="Clear mobile search"
            onClick={handleClear}
            className={`${query ? "" : "hidden "}absolute right-3 text-slate-400`}
          >
            <CloseXIcon className="w-4 h-4" />
          </button>
        </form>
        <div
          id="mobile-search-dropdown"
          className={`${
            showDropdown ? "" : "hidden "
          }mt-2 bg-slate-50 rounded-xl p-2 border border-slate-200 space-y-1`}
        >
          {results.blogs.slice(0, 3).map((post) => (
            <a
              key={post.id}
              href={`${LIVE_ORIGIN}${post.url_path}`}
              className="block p-2 text-xs font-semibold text-slate-800 hover:text-[#280063]"
            >
              {post.title}
            </a>
          ))}
          <a
            href={`${LIVE_ORIGIN}/search?q=${encodeURIComponent(trimmed)}`}
            className="block p-2 text-xs font-bold text-[#280063]"
          >
            All results for &quot;{trimmed}&quot; →
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      id="desktop-search-container"
      ref={containerRef}
      className="relative hidden md:block w-24 xl:w-28 2xl:w-44 transition-all duration-300 focus-within:w-44 2xl:focus-within:w-64 shrink-0"
    >
      <form
        id="desktop-search-form"
        onSubmit={handleSubmit}
        className="relative flex items-center"
      >
        <SearchIcon className="absolute left-2.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
        <input
          id="desktop-search-input"
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => {
            if (trimmed.length >= 2) setDropdownOpen(true);
          }}
          placeholder="Search..."
          aria-label="Search education guides"
          autoComplete="off"
          className="w-full pl-8 pr-7 py-1.5 rounded-full text-[13px] font-normal bg-slate-100/90 hover:bg-slate-100 focus:bg-white border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#280063]/20 focus:border-[#280063] transition-all"
        />
        <button
          id="desktop-search-clear"
          type="button"
          aria-label="Clear search"
          onClick={handleClear}
          className={`${
            query ? "" : "hidden "
          }absolute right-2.5 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer`}
        >
          <CloseXIcon className="w-3.5 h-3.5" />
        </button>
      </form>

      <div
        id="desktop-search-dropdown"
        className={`${
          showDropdown ? "" : "hidden "
        }absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-50 max-h-[460px] overflow-y-auto min-w-[290px]`}
      >
        <div className="py-2">
          {results.categories.length > 0 && (
            <div className="px-3 py-2 border-b border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                Categories
              </span>
              <div className="flex flex-wrap gap-1.5">
                {results.categories.map((cat) => (
                  <a
                    key={cat.id}
                    href={`${LIVE_ORIGIN}/category/${cat.slug}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-purple-50 text-[#280063] border border-purple-200 hover:bg-[#FFCC00] hover:text-black transition-all"
                  >
                    <CompassIcon className="w-3 h-3" /> {cat.name}
                  </a>
                ))}
              </div>
            </div>
          )}

          {results.blogs.length > 0 ? (
            <div className="p-2 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 block mb-1">
                Guides &amp; Articles
              </span>
              {results.blogs.slice(0, 5).map((post) => (
                <a
                  key={post.id}
                  href={`${LIVE_ORIGIN}${post.url_path}`}
                  className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                >
                  <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-[#280063] line-clamp-1 transition-colors">
                    {post.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                    {post.excerpt}
                  </p>
                </a>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center text-xs text-slate-500">
              No articles found for &quot;{trimmed}&quot;.
            </div>
          )}

          <div className="p-2 border-t border-slate-100 bg-slate-50/50">
            <a
              href={`${LIVE_ORIGIN}/search?q=${encodeURIComponent(trimmed)}`}
              className="flex items-center justify-between px-3 py-1.5 text-xs font-bold text-[#280063] hover:text-purple-900"
            >
              <span>View all results</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
