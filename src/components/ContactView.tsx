import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface ContactViewProps {
  initialTopic?: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactView({ initialTopic = 'General Inquiry' }: ContactViewProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    topic: initialTopic,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({ ...prev, topic: initialTopic }));
  }, [initialTopic]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      name: '',
      phone: '',
      email: '',
      topic: 'General Inquiry',
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F1F6FA] border-b border-[#DCE7F0] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#083A67] tracking-tight">
            Contact Us
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#334E68] max-w-2xl leading-relaxed">
            Reach our Durban reception desk by telephone, email, or the inquiry form below for
            service questions, imaging preparation, or practice information.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Practice Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#DCE7F0] bg-[#F9FCFE] p-6 sm:p-7 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#083A67]">
                Practice Details
              </h2>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#0089C4] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#083A67]">Address</h3>
                  <p className="text-sm text-[#334E68] mt-0.5">{CLINIC_INFO.fullAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#0089C4] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#083A67]">Telephone</h3>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="text-sm font-semibold text-[#0089C4] hover:text-[#083A67] transition-colors mt-0.5 inline-block tabular-nums"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#0089C4] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#083A67]">Email</h3>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="text-sm text-[#334E68] hover:text-[#0089C4] transition-colors mt-0.5 inline-block"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#EAF3FA] border border-[#D4E4F2] p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-[#083A67]">
                <Clock className="w-5 h-5 text-[#0089C4]" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold">Consulting &amp; Imaging Hours</h2>
              </div>
              <dl className="mt-4 divide-y divide-[#CADAE8] text-sm">
                {CLINIC_INFO.hours.map((row) => (
                  <div key={row.days} className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="font-medium text-[#0A2D4D]">{row.days}</dt>
                    <dd className="text-[#334E68] font-medium tabular-nums">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right: General Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#DCE7F0] bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#083A67]">
                Send an Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-[#5C748C]">
                Have a question about our Xray, Ultrasound, or GP services? Complete the form below
                and our reception staff will respond during practice hours.
              </p>

              {submitted ? (
                <div
                  role="status"
                  className="mt-6 rounded-xl bg-[#EAF3FA] border border-[#BFE0F5] p-6 sm:p-8"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#0089C4] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#083A67]">
                        Inquiry Received
                      </h3>
                      <p className="mt-1.5 text-sm text-[#334E68] leading-relaxed">
                        Thank you, <span className="font-semibold text-[#083A67]">{form.name}</span>.
                        Your message regarding <span className="font-semibold">{form.topic}</span> has
                        been recorded. For urgent medical assistance, please telephone our reception
                        directly on{' '}
                        <a
                          href={CLINIC_INFO.phoneHref}
                          className="font-semibold text-[#0089C4] underline tabular-nums"
                        >
                          {CLINIC_INFO.phone}
                        </a>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-5 px-5 py-2.5 rounded-full bg-[#083A67] hover:bg-[#0D4B82] text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#083A67] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Thabo Mokoena"
                        className="w-full px-4 py-2.5 rounded-lg border border-[#CADAE8] text-sm text-[#0A2D4D] placeholder:text-[#8CA2B8] focus:outline-none focus:border-[#0089C4] focus:ring-2 focus:ring-[#0089C4]/20"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-[#B91C1C]" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[#083A67] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="e.g. 031 555 0192"
                        className="w-full px-4 py-2.5 rounded-lg border border-[#CADAE8] text-sm text-[#0A2D4D] placeholder:text-[#8CA2B8] focus:outline-none focus:border-[#0089C4] focus:ring-2 focus:ring-[#0089C4]/20 tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-[#B91C1C]" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#083A67] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full px-4 py-2.5 rounded-lg border border-[#CADAE8] text-sm text-[#0A2D4D] placeholder:text-[#8CA2B8] focus:outline-none focus:border-[#0089C4] focus:ring-2 focus:ring-[#0089C4]/20"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-[#B91C1C]" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-sm font-semibold text-[#083A67] mb-1.5"
                      >
                        Subject / Service
                      </label>
                      <select
                        id="contact-topic"
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#CADAE8] bg-white text-sm text-[#0A2D4D] focus:outline-none focus:border-[#0089C4] focus:ring-2 focus:ring-[#0089C4]/20"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Xray Services">Xray Services</option>
                        <option value="Ultrasound Services">Ultrasound Services</option>
                        <option value="GP Services">GP Services</option>
                        <option value="Imaging Reports & Records">Imaging Reports &amp; Records</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#083A67] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can our practice assist you?"
                      className="w-full px-4 py-2.5 rounded-lg border border-[#CADAE8] text-sm text-[#0A2D4D] placeholder:text-[#8CA2B8] focus:outline-none focus:border-[#0089C4] focus:ring-2 focus:ring-[#0089C4]/20 resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-[#B91C1C]" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0089C4] hover:bg-[#0077B6] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#083A67]"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
