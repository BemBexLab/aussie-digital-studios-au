"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { usePathname } from "next/navigation";
import { FiX } from "react-icons/fi";
import { sendContactEmail } from "@/lib/emailService";

type PopupForm = {
  name: string;
  email: string;
  website: string;
  phone: string;
  service: string;
  message: string;
};

const initialForm: PopupForm = {
  name: "",
  email: "",
  website: "",
  phone: "",
  service: "",
  message: "",
};

const VisitPopup = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(true);
  const showPopup = isOpen && pathname !== "/services" && pathname !== "/services/seo-services";
  const [form, setForm] = useState(initialForm);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!showPopup) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => nameRef.current?.focus());

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [showPopup]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setStatus(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSending(true);
    setStatus(null);

    const nameParts = form.name.trim().split(/\s+/);
    const result = await sendContactEmail({
      firstName: nameParts[0] ?? "",
      lastName: nameParts.slice(1).join(" "),
      email: form.email,
      phone: form.phone,
      service: form.service || "General Inquiry",
      subject: "Website enquiry",
      detail: [form.message, form.website ? `Website: ${form.website}` : ""]
        .filter(Boolean)
        .join("\n\n"),
      source: "Sitewide visit popup",
    });

    setIsSending(false);
    if (result.success) {
      setForm(initialForm);
      setStatus({
        type: "success",
        message: "Thanks for reaching out. We’ll be in touch soon.",
      });
    } else {
      setStatus({
        type: "error",
        message: result.error || "Your request could not be sent. Please try again.",
      });
    }
  };

  if (!showPopup) return null;

  const inputClassName =
    "h-[48px] min-w-0 rounded-[11px] border border-[#c9c9c9] bg-white px-4 text-[15px] text-[#1b2332] outline-none transition placeholder:text-[#929aaa] focus:border-[#4C8C74] focus:ring-2 focus:ring-[#4C8C74]/15 disabled:opacity-60";

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#090b0d]/75 p-3 backdrop-blur-[3px] sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false);
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="visit-popup-title"
        className="relative grid max-h-[calc(100dvh-24px)] w-full max-w-[1024px] grid-cols-1 overflow-y-auto rounded-[22px] bg-white shadow-[0_30px_100px_rgba(0,0,0,0.42)] sm:max-h-[calc(100dvh-48px)] sm:rounded-[26px] md:grid-cols-[0.88fr_1.12fr] md:overflow-hidden"
      >
        <section
          aria-label="Aussie Digital Studios strategy call"
          className="relative flex min-h-[205px] flex-col justify-end overflow-hidden bg-[#153a38] px-6 pb-6 pt-10 text-white sm:min-h-[235px] sm:px-8 sm:pb-8 md:min-h-[570px] md:px-9 md:pb-9"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(7,18,19,0.08) 20%, rgba(7,18,19,0.78) 100%), url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1100&q=85')",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0a1715]/30 via-transparent to-[#4C8C74]/20" aria-hidden="true" />
          <div className="relative z-10 max-w-[380px]">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c2e5d3] sm:text-xs">
              Aussie Digital Studios
            </p>
            <h2 className="text-[26px] font-semibold leading-[1.08] sm:text-[32px] md:text-[36px]">
              Make your next digital move count.
            </h2>
            <p className="mt-3 max-w-[340px] text-sm leading-relaxed text-white/85 sm:text-base">
              Tell us what you’re planning. We’ll help you find the right way forward.
            </p>
          </div>
        </section>

        <section className="relative bg-white px-5 pb-6 pt-7 text-[#151d2b] sm:px-8 sm:pb-8 sm:pt-9 md:px-8 md:pb-8 md:pt-9 lg:px-10">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close enquiry form"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-[#596273] transition-colors hover:bg-[#f1f3f4] hover:text-[#151d2b] sm:right-5 sm:top-5"
          >
            <FiX aria-hidden="true" className="h-5 w-5" />
          </button>

          <div className="pr-10">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#4C8C74] sm:text-xs">
              Schedule a strategy call
            </p>
            <h2
              id="visit-popup-title"
              className="max-w-[510px] text-[25px] font-semibold leading-[1.12] sm:text-[30px] md:text-[32px]"
            >
              Ready to grow your business online?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#667085] sm:text-[15px]">
              Share a few details and our team will get back to you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2">
            <input
              ref={nameRef}
              className={inputClassName}
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Name"
              aria-label="Name"
              value={form.name}
              onChange={handleChange}
              required
              disabled={isSending}
            />
            <input
              className={inputClassName}
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Email"
              aria-label="Email"
              value={form.email}
              onChange={handleChange}
              required
              disabled={isSending}
            />
            <input
              className={inputClassName}
              type="url"
              name="website"
              autoComplete="url"
              placeholder="Website (optional)"
              aria-label="Website (optional)"
              value={form.website}
              onChange={handleChange}
              disabled={isSending}
            />
            <input
              className={inputClassName}
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="Phone number (optional)"
              aria-label="Phone number (optional)"
              value={form.phone}
              onChange={handleChange}
              disabled={isSending}
            />
            <select
              className={`${inputClassName} sm:col-span-2 ${form.service ? "text-[#1b2332]" : "text-[#929aaa]"}`}
              name="service"
              aria-label="Select a service"
              value={form.service}
              onChange={handleChange}
              disabled={isSending}
            >
              <option value="">Select a service</option>
              <option>Search Engine Optimization</option>
              <option>Custom Web Development</option>
              <option>Graphic Designing</option>
              <option>E-commerce marketing</option>
              <option>Shopify Store Design and Development</option>
            </select>
            <textarea
              className="min-h-[96px] resize-y rounded-[11px] border border-[#c9c9c9] bg-white px-4 py-3 text-[15px] text-[#1b2332] outline-none transition placeholder:text-[#929aaa] focus:border-[#4C8C74] focus:ring-2 focus:ring-[#4C8C74]/15 disabled:opacity-60 sm:col-span-2"
              name="message"
              placeholder="Message"
              aria-label="Message"
              value={form.message}
              onChange={handleChange}
              required
              disabled={isSending}
            />

            <div className="flex flex-col-reverse items-start justify-between gap-3 sm:col-span-2 sm:flex-row sm:items-center">
              <p
                role="status"
                aria-live="polite"
                className={`min-h-5 text-sm ${
                  status?.type === "error"
                    ? "text-red-600"
                    : status?.type === "success"
                      ? "text-[#34795f]"
                      : "text-transparent"
                }`}
              >
                {status?.message ?? " "}
              </p>
              <button
                type="submit"
                disabled={isSending}
                className="min-w-[168px] rounded-[10px] bg-[#4C8C74] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#417AB8] disabled:cursor-wait disabled:opacity-70"
              >
                {isSending ? "Sending request…" : "Send request"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};

export default VisitPopup;
