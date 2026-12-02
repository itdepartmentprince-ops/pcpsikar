"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { CheckCircleIcon, CloseXIcon } from "@/components/icons/PcpIcons";

const JaipurModalContext = createContext({
  open: () => {},
});

export function JaipurModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submittedPhone, setSubmittedPhone] = useState("");

  function openModal() {
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
    setSubmitted(false);
  }

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") closeModal();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedPhone(phone);
    setSubmitted(true);
  }

  return (
    <JaipurModalContext.Provider value={{ open: openModal }}>
      {children}

      {/* Jaipur Registration Modal */}
      <div
        id="jaipur-modal"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
        className={`${
          isOpen ? "" : "hidden "
        }fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs`}
      >
        <div
          id="jaipur-modal-box"
          className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 relative text-left"
        >
          <button
            id="jaipur-modal-close"
            type="button"
            aria-label="Close Jaipur modal"
            onClick={closeModal}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <CloseXIcon className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
              Jaipur Campus Direct Inquiry
            </span>
          </div>
          <h3 className="text-xl font-black text-slate-900 leading-tight mb-2">
            Register for Jaipur Center
          </h3>
          <p className="text-xs text-slate-500 mb-5">
            Balaji Tower, Near Ridhi Sidhi Circle, Gopalpura Bypass, Jaipur.
          </p>

          <div
            id="jaipur-form-success"
            className={`${submitted ? "" : "hidden "}py-6 text-center space-y-2`}
          >
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircleIcon className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">
              Registration Received!
            </h4>
            <p className="text-xs text-slate-600">
              Our Jaipur counselor will call you at{" "}
              <span id="jaipur-success-phone">{submittedPhone}</span> shortly.
            </p>
            <button
              id="jaipur-success-close"
              type="button"
              onClick={closeModal}
              className="mt-4 px-4 py-2 rounded-xl bg-[#280063] text-white text-xs font-bold cursor-pointer"
            >
              Close
            </button>
          </div>

          <form
            id="jaipur-form"
            onSubmit={handleSubmit}
            className={`${submitted ? "hidden " : ""}space-y-3`}
          >
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Student Full Name
              </label>
              <input
                id="jaipur-input-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mobile Phone Number
              </label>
              <input
                id="jaipur-input-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Course Target
                </label>
                <select className="w-full px-2.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-purple-600 focus:outline-hidden">
                  <option value="NEET-UG">NEET-UG Medical</option>
                  <option value="IIT-JEE">IIT-JEE Engineering</option>
                  <option value="Foundation">Pre-Foundation</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Target Class
                </label>
                <select className="w-full px-2.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-purple-600 focus:outline-hidden">
                  <option value="11th">Class 11th</option>
                  <option value="12th">Class 12th</option>
                  <option value="Dropper">Target / Repeater</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="w-full mt-3 py-2.5 rounded-xl bg-[#280063] text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
            >
              Confirm Jaipur Center Callback
            </button>
          </form>
        </div>
      </div>
    </JaipurModalContext.Provider>
  );
}

export function JaipurModalOpenButton({ className, title, ariaLabel, children }) {
  const { open } = useContext(JaipurModalContext);

  return (
    <button
      type="button"
      onClick={open}
      className={className}
      title={title}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
