"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import Swal from "sweetalert2";
import { FiArrowUpRight } from "react-icons/fi";
import { motion } from "@/lib/motion";
import ContactUsSm from "./ContactUsSm";
import { sendContactEmail } from "@/lib/emailService";
import { useThemeMode } from "@/lib/useThemeMode";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    subject: "",
    detail: "",
  });
  const { isDarkMode } = useThemeMode();
  const [loading, setLoading] = useState(false);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const [isHeadingInView, setIsHeadingInView] = useState(false);

  React.useEffect(() => {
    const element = headingRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsHeadingInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    const result = await sendContactEmail({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      service: formData.service || "General Inquiry",
      subject: formData.subject || "Contact Form Submission",
      detail: formData.detail,
      source: "Home ContactUs form",
    });

    setLoading(false);

    if (result.success) {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        service: "",
        subject: "",
        detail: "",
      });

      await Swal.fire({
        icon: "success",
        title: "Message sent",
        text: "Your message was sent successfully. We'll be in touch soon.",
        confirmButtonColor: "#14b8a6",
        background: isDarkMode ? "#111827" : "#ffffff",
        color: isDarkMode ? "#ffffff" : "#111827",
      });
    } else {
      await Swal.fire({
        icon: "error",
        title: "Message failed",
        text: result.error || "Unable to send your message right now.",
        confirmButtonColor: "#ef4444",
        background: isDarkMode ? "#111827" : "#ffffff",
        color: isDarkMode ? "#ffffff" : "#111827",
      });
    }
  };

  const commonInputClass =
    `absolute left-0 top-[-0.3vw] h-[max(14px,1.2vw)] w-full border-0 bg-transparent px-[clamp(13px,1.4vw,27px)] py-0 text-[clamp(10px,1.04vw,20px)] leading-none ${isDarkMode ? "text-white" : "text-[#111111]"} outline-none placeholder:font-normal placeholder:opacity-100`;

  return (
    <>
      <ContactUsSm />
      <section
        className={`relative mx-auto hidden w-full overflow-visible pb-[clamp(44px,4.7vw,90px)] pt-[clamp(34px,3.4vw,65px)] sm:block ${
          isDarkMode ? "bg-[#111111]" : "bg-[#F8F8F8]"
        }`}
      >
        <div
          ref={headingRef}
          className="mx-auto flex w-[90%] max-w-[1180px] flex-col items-center text-center"
        >
          <motion.p
            className="text-[clamp(10px,1.04vw,20px)] font-medium leading-[1.2] text-[#4C8C74]"
            initial={{ opacity: 0, y: 8 }}
            animate={
              isHeadingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
            }
            transition={{ duration: 0.6 }}
          >
            Contact Us
          </motion.p>
          <motion.h2
            className={`mt-[clamp(10px,0.9vw,17px)] max-w-[780px] text-center text-[clamp(24px,2.63vw,51px)] font-semibold leading-[1.2] tracking-normal ${
              isDarkMode ? "text-white" : "text-[#111111]"
            }`}
            initial={{ opacity: 0, y: 10 }}
            animate={
              isHeadingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
            }
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            Looking For Best Design &amp;
            <br />
            Development Agency In UK?
          </motion.h2>
          <motion.p
            className="mt-[clamp(12px,calc(1.8vw_-_3.8px),31px)] w-[min(90%,42vw)] max-w-[920px] text-[clamp(10px,1.04vw,20px)] leading-[1.4] text-[#AAAAAA]"
            data-text-sm-light
            initial={{ opacity: 0, y: 8 }}
            animate={
              isHeadingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
            }
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Ready to bring your business idea to life? Let our experts work for
            you and create a custom website that echoes your brand and engages
            your audience.
          </motion.p>
        </div>

        <div className="relative left-[calc(0.4vw_-_4.5px)] mx-auto mt-[clamp(29px,3.2vw,61px)] grid w-[90.4%] max-w-[1720px] grid-cols-1 items-start gap-y-[12vw] gap-x-[2.9vw] min-[800px]:grid-cols-[0.804fr_1fr] min-[800px]:gap-y-[2.9vw]">
          <div className="relative aspect-[742/513] w-full overflow-visible min-[800px]:h-[clamp(249px,26.85vw,514px)] min-[800px]:aspect-auto">
            <Image
              src={isDarkMode ? "/Home/dark_tel.svg" : "/Home/Light_tel.svg"}
              alt="A vintage telephone on a textured wall"
              width={742}
              height={602}
              sizes="(min-width: 800px) 44vw, 90vw"
              priority
              className="absolute left-0 top-0 h-auto w-full max-w-none"
            />
          </div>

          <div
            className="h-[clamp(249px,26.85vw,514px)] w-full"
            style={{
              backgroundImage: `url('${isDarkMode ? "/Home/contactus_dark.svg" : "/Home/Frame_163_Light.svg"}')`,
              backgroundSize: isDarkMode ? "100% 100%" : "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            suppressHydrationWarning
          >
            <form
              onSubmit={handleSubmit}
              className="flex h-full flex-col px-[6.7%] pb-[2.4vw] pt-[3.53vw]"
              suppressHydrationWarning
            >
              <div className="grid grid-cols-2 gap-x-[1vw] gap-y-[2.8vw]">
                <label className={`relative block h-[max(16px,1.7vw)] border-b transition-colors focus-within:border-[#4C8C74] ${isDarkMode ? "border-[#655A57]" : "border-[#8D8D8D]"}`}>
                  <input
                    name="firstName"
                    type="text"
                    placeholder="First Name"
                    aria-label="First Name"
                    autoComplete="given-name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className={`${commonInputClass} ${isDarkMode ? "placeholder:text-[#E9DEDA]" : "placeholder:text-[#595959]"}`}
                  />
                </label>
                <label className={`relative block h-[max(16px,1.7vw)] border-b transition-colors focus-within:border-[#4C8C74] ${isDarkMode ? "border-[#655A57]" : "border-[#8D8D8D]"}`}>
                  <input
                    name="lastName"
                    type="text"
                    placeholder="Last Name"
                    aria-label="Last Name"
                    autoComplete="family-name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className={`${commonInputClass} ${isDarkMode ? "placeholder:text-[#625956]" : "placeholder:text-[#6B7280]"}`}
                  />
                </label>
                <label className={`relative block h-[max(16px,1.7vw)] border-b transition-colors focus-within:border-[#4C8C74] ${isDarkMode ? "border-[#655A57]" : "border-[#8D8D8D]"}`}>
                  <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    aria-label="Email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={`${commonInputClass} ${isDarkMode ? "placeholder:text-[#625956]" : "placeholder:text-[#6B7280]"}`}
                  />
                </label>
                <label className={`relative block h-[max(16px,1.7vw)] border-b transition-colors focus-within:border-[#4C8C74] ${isDarkMode ? "border-[#655A57]" : "border-[#8D8D8D]"}`}>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Phone number"
                    aria-label="Phone number"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className={`${commonInputClass} ${isDarkMode ? "placeholder:text-[#625956]" : "placeholder:text-[#6B7280]"}`}
                  />
                </label>
              </div>

              <div className={`relative mt-[2.7vw] h-[6.1vw] min-h-[56px] w-full border-b transition-colors focus-within:border-[#4C8C74] ${isDarkMode ? "border-[#655A57]" : "border-[#8D8D8D]"}`}>
                <textarea
                  name="detail"
                  placeholder="Details"
                  aria-label="Details"
                  value={formData.detail}
                  onChange={handleChange}
                  required
                  className={`absolute inset-x-0 top-[-0.3vw] h-full w-full resize-none border-0 bg-transparent px-[clamp(13px,1.4vw,27px)] pt-0 text-[clamp(10px,1.04vw,20px)] leading-[1.3] ${
                    isDarkMode
                      ? "text-white placeholder:text-[#625956]"
                      : "text-[#111111] placeholder:text-[#6B7280]"
                  } outline-none placeholder:font-normal placeholder:opacity-100`}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group mt-[2.7vw] flex h-[clamp(30px,3.2vw,62px)] w-[clamp(82px,8.75vw,167px)] shrink-0 items-center justify-between rounded-full bg-[#4C8C74] pl-[1.75vw] pr-[0.45vw] text-white transition-colors hover:bg-[#417AB8] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="whitespace-nowrap text-[clamp(10px,1.04vw,20px)] leading-none">
                  {loading ? "Sending..." : "Submit"}
                </span>
                <span className="grid h-[clamp(22px,2.3vw,44px)] w-[clamp(22px,2.3vw,44px)] shrink-0 place-items-center rounded-full bg-black">
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="h-[clamp(14px,1.25vw,24px)] w-[clamp(14px,1.25vw,24px)] transition-transform duration-300 group-hover:rotate-45"
                  />
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUs;
