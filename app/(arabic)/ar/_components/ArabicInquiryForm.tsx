"use client";

import { useState, type FormEvent } from "react";
import CountrySelect from "@/app/(site)/contact/CountrySelect";
import { CONTACT_LIMITS } from "@/lib/contact-validation";

const FIELDS = [
  { key: "name", label: "الاسم", type: "text", autoComplete: "name", required: true, dir: "auto" },
  { key: "company", label: "اسم العلامة أو الشركة", type: "text", autoComplete: "organization", required: false, dir: "auto" },
  { key: "email", label: "البريد الإلكتروني", type: "email", autoComplete: "email", required: true, dir: "ltr" },
  { key: "whatsapp", label: "رقم واتساب", type: "tel", autoComplete: "tel", required: false, dir: "ltr" },
] as const;

const CATEGORIES = [
  { value: "Oversized T-Shirts", label: "تي شيرت بقصّة واسعة" },
  { value: "Hoodies", label: "هوديز" },
  { value: "Tracksuits", label: "أطقم رياضية" },
  { value: "Jackets", label: "جاكيتات" },
  { value: "Cargo Pants", label: "سراويل كارغو" },
  { value: "Custom Sets", label: "أطقم حسب الطلب" },
  { value: "Other", label: "نوع آخر" },
];

const inputClass = "w-full rounded-xl border border-white/20 bg-[#15131b] px-4 py-3 text-base text-white placeholder:text-white/45 focus:border-violet-400 focus:outline-none";

export default function ArabicInquiryForm() {
  const [country, setCountry] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;

    if (!country.trim()) {
      setError("يرجى اختيار بلد التسليم.");
      document.getElementById("ar-country")?.focus();
      return;
    }

    setError("");
    setState("sending");

    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, country }),
      });
      if (!res.ok) throw new Error("Inquiry submission failed");
      setState("success");
    } catch {
      setState("idle");
      setError("تعذّر إرسال الطلب. حاول مرة أخرى أو راسلنا عبر البريد الإلكتروني.");
    }
  }

  if (state === "success") {
    return (
      <div className="glass-card p-7" role="status">
        <h2 className="mb-3 text-2xl font-bold">استلمنا طلبك</h2>
        <p className="leading-loose text-white/75">شكرًا لتواصلك. سنراجع التفاصيل ونردّ على بريدك الإلكتروني.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="glass-card space-y-5 p-5 sm:p-7" aria-label="نموذج طلب عرض سعر">
      <p className="text-sm text-white/70">الحقول المعلّمة بنجمة مطلوبة.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map(({ key, label, type, autoComplete, required, dir }) => (
          <label key={key} className="grid gap-1.5 text-sm">
            <span>{label}{required && " *"}</span>
            <input name={key} type={type} autoComplete={autoComplete} required={required}
              maxLength={CONTACT_LIMITS[key]} dir={dir} className={inputClass} />
          </label>
        ))}
        <div className="grid gap-1.5 text-sm">
          <label htmlFor="ar-country">بلد التسليم *</label>
          <CountrySelect id="ar-country" locale="ar" value={country} onChange={(value) => {
            setCountry(value);
            setError("");
          }} />
        </div>
        <label className="grid gap-1.5 text-sm">
          نوع المنتج
          <select name="productType" className={inputClass}>
            <option value="">اختر نوع المنتج</option>
            {CATEGORIES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      </div>
      <label className="grid gap-1.5 text-sm">
        الكمية التقريبية
        <input name="quantity" type="text" dir="auto" maxLength={CONTACT_LIMITS.quantity}
          placeholder="مثال: 200 قطعة" className={inputClass} />
      </label>
      <label className="grid gap-1.5 text-sm">
        تفاصيل المشروع *
        <textarea name="message" rows={5} dir="auto" required maxLength={CONTACT_LIMITS.message}
          placeholder="اذكر الخامة والألوان والتخصيص ومدينة التسليم." className={inputClass} />
      </label>
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
      <button type="submit" disabled={state === "sending"} className="btn-gradient disabled:opacity-60">
        {state === "sending" ? "جارٍ الإرسال…" : "إرسال الطلب"}
      </button>
    </form>
  );
}
