"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";

const WHATSAPP_NUMBER = "919694859063";

const SERVICE_OPTIONS = [
  "Not sure yet — let's talk",
  "Business Cards",
  "Flyers, Pamphlets & Posters",
  "Stickers & Labels",
  "Catalogue & Brochure",
  "Envelopes",
  "Files / Dr Files",
  "Diaries & Notebooks",
  "Standees & Display",
  "LED Sign Boards",
  "Customized Products",
  "Other printing & branding",
];

const CONTACT_DETAILS = [
  {
    id: "phone",
    icon: Phone,
    label: "Give us a ring",
    value: "+91 96948 59063",
    href: "tel:+919694859063",
  },
  {
    id: "email",
    icon: Mail,
    label: "Drop us a line",
    value: "support@soniprintx.com",
    href: "mailto:support@soniprintx.com",
  },
  {
    id: "studio",
    icon: MapPin,
    label: "Visit our studio",
    value: "635, Tekri Madri Link Rd, Swami Nagar,\nCentral Area, Udaipur, Rajasthan 313002",
  },
];

const INPUT_CLASS =
  "w-full bg-white border border-slate-200/90 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#8B35F5] focus:ring-1 focus:ring-[#8B35F5] transition-all shadow-sm";

function buildWhatsAppUrl({ name, phone, email, service, details }) {
  const lines = [
    "*New Project Enquiry — Soni PrintX*",
    "",
    `*Name:* ${name.trim()}`,
    `*Phone:* ${phone.trim()}`,
    email.trim() ? `*Email:* ${email.trim()}` : null,
    `*Service:* ${service}`,
    details.trim() ? `*Project Details:* ${details.trim()}` : null,
  ].filter((line) => line !== null);

  return `https://api.whatsapp.com/send/?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    lines.join("\n")
  )}&type=phone_number&app_absent=0`;
}

export default function ContactPageView() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const enquiry = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      service,
      details: details.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(
        window.localStorage.getItem("soniprintx_enquiries") || "[]"
      );
      window.localStorage.setItem(
        "soniprintx_enquiries",
        JSON.stringify([enquiry, ...existing].slice(0, 20))
      );
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    const whatsappUrl = buildWhatsAppUrl(enquiry);
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleReset = () => {
    setSubmittedUrl("");
    setName("");
    setPhone("");
    setEmail("");
    setService(SERVICE_OPTIONS[0]);
    setDetails("");
  };

  return (
    <section className="w-full pt-2 sm:pt-4 pb-0 bg-white font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-start">
        {/* Left Column: Editorial Intro & Studio Details */}
        <div className="lg:col-span-5 pt-1">
          <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B35F5]" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#8B35F5]">
              LET&apos;S MAKE IT HAPPEN
            </span>
          </div>

          <h1 className="text-3xl min-[400px]:text-4xl sm:text-[44px] lg:text-[48px] font-bold text-slate-900 tracking-tight leading-[1.12] mb-4 sm:mb-5">
            Good things start
            <br />
            with a{" "}
            <span
              className="italic font-normal text-[#8B35F5]"
              style={{
                fontFamily: "var(--font-editorial-serif), Georgia, serif",
              }}
            >
              conversation.
            </span>
          </h1>

          <p className="text-sm sm:text-[15px] text-slate-500 leading-relaxed max-w-md mb-6 sm:mb-8 font-normal">
            Tell us what you&apos;re dreaming of. We&apos;ll help you find the
            right paper, the perfect finish, and a little extra possibility.
          </p>

          <div className="space-y-5">
            {CONTACT_DETAILS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="flex items-start gap-4">
                  <span className="w-11 h-11 rounded-full bg-[#F3EEFE] border border-[#8B35F5]/20 text-[#8B35F5] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-[18px] h-[18px] stroke-[1.75]" />
                  </span>

                  <div className="min-w-0 pt-0.5">
                    <p className="text-xs text-slate-500 font-normal mb-0.5">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-[13.5px] sm:text-sm font-medium text-slate-900 hover:text-[#8B35F5] transition-colors break-words"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[13.5px] sm:text-sm font-normal text-slate-800 leading-relaxed whitespace-pre-line">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="w-full rounded-2xl sm:rounded-3xl bg-[#F3EEFE] border border-[#8B35F5]/20 p-5 sm:p-8 lg:p-9 shadow-sm">
            {submittedUrl ? (
              <div className="text-center py-8 sm:py-10">
                <div className="w-14 h-14 rounded-full bg-white border border-[#8B35F5]/20 text-[#8B35F5] flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
                  Enquiry ready for WhatsApp!
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed mb-6">
                  We saved a copy in your browser and opened WhatsApp with your
                  project details for our team (+91 96948 59063).
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#8B35F5] hover:bg-[#D72CC3] text-white text-xs sm:text-sm font-semibold shadow-md transition-all"
                  >
                    <span>Open WhatsApp Chat</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#8B35F5] hover:text-[#8B35F5] text-xs sm:text-sm font-semibold transition-colors"
                  >
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-6">
                  Tell us about your project
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        Phone number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className={INPUT_CLASS}
                    />
                  </div>

                  {/* Service Selection Dropdown */}
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      What can we help with?
                    </label>
                    <div className="relative">
                      <select
                        id="contact-service"
                        name="service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl pl-4 pr-10 py-3 text-sm font-semibold focus:outline-none focus:border-[#8B35F5] focus:ring-1 focus:ring-[#8B35F5] transition-all cursor-pointer appearance-none shadow-sm text-slate-900"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="text-slate-900 bg-white font-medium"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        ▼
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      A little about your project
                    </label>
                    <textarea
                      id="contact-details"
                      name="details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Your idea, quantities, timeline... we're all ears."
                      className={`${INPUT_CLASS} resize-y min-h-[112px]`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full py-3.5 px-6 bg-[#8B35F5] hover:bg-[#D72CC3] text-white text-sm font-semibold shadow-md shadow-[#8B35F5]/20 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2.5 transition-all group"
                  >
                    <span>Send enquiry</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <p className="text-[11.5px] sm:text-xs text-slate-500 leading-relaxed">
                    Submitting saves your enquiry in this browser and opens
                    WhatsApp with your message. For direct assistance, email or
                    call us anytime.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
