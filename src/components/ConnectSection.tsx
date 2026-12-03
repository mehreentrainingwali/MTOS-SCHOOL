import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Linkedin,
  Mail,
  MessageCircle,
  Youtube,
} from 'lucide-react';
import { LINKS } from '../data/content';

export function ConnectSection() {
  const [name, setName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please complete your name, email address, and message.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const ageNote = childAge.trim() ? ` (Student Age: ${childAge.trim()})` : '';
    const composedText = `Assalam o Alaikum Mehreen, my name is ${trimmedName}${ageNote}. Email: ${trimmedEmail}. Inquiry: ${trimmedMessage}`;
    const url = `${LINKS.whatsapp}?text=${encodeURIComponent(composedText)}`;
    setSubmittedWhatsappUrl(url);
  };

  const resetForm = () => {
    setName('');
    setChildAge('');
    setEmail('');
    setMessage('');
    setErrorMsg('');
    setSubmittedWhatsappUrl(null);
  };

  return (
    <section id="connect" className="py-14 sm:py-20 bg-[#FAF9F6]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct Channels & Verified Social Links */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#D81B60]">
              Connect &amp; Admissions
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#0B1F4B] sm:text-3xl">
              Speak Directly With Mehreen
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4B5B7C]">
              Whether you are a parent exploring the right MTOS cohort for your child (ages 8–17)
              or an educator interested in collaboration, reach out through any official channel
              below.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              {/* WhatsApp */}
              <a
                href={LINKS.whatsappEnroll}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl border border-[#E6E2DA] bg-white p-4 hover:border-[#25D366] transition-colors min-h-[64px]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#25D366]/15 text-[#15803D]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#5A6A8A]">
                      WhatsApp Admissions
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[#0B1F4B] tabular-nums">
                      {LINKS.whatsappNumber}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5A6A8A]" aria-hidden="true" />
              </a>

              {/* YouTube */}
              <a
                href={LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl border border-[#E6E2DA] bg-white p-4 hover:border-[#D81B60] transition-colors min-h-[64px]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D81B60]/10 text-[#D81B60]">
                    <Youtube className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#5A6A8A]">YouTube Channel</div>
                    <div className="truncate text-sm sm:text-base font-bold text-[#0B1F4B]">
                      {LINKS.youtubeHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5A6A8A]" aria-hidden="true" />
              </a>

              {/* LinkedIn */}
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl border border-[#E6E2DA] bg-white p-4 hover:border-[#0B1F4B] transition-colors min-h-[64px]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F4B]/10 text-[#0B1F4B]">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#5A6A8A]">LinkedIn</div>
                    <div className="truncate text-sm sm:text-base font-bold text-[#0B1F4B]">
                      Mehreen Trainingwali
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5A6A8A]" aria-hidden="true" />
              </a>

              {/* Official School Portal & Email */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-[#E6E2DA] bg-white p-4 hover:border-[#D49B1A] transition-colors min-h-[64px]"
                >
                  <Globe className="h-5 w-5 shrink-0 text-[#D49B1A]" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#5A6A8A]">School Portal</div>
                    <div className="truncate text-sm font-bold text-[#0B1F4B]">www.mtos.pk</div>
                  </div>
                </a>

                <a
                  href={LINKS.email}
                  className="flex items-center gap-3 rounded-xl border border-[#E6E2DA] bg-white p-4 hover:border-[#0B1F4B] transition-colors min-h-[64px]"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#0B1F4B]" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#5A6A8A]">Email</div>
                    <div className="truncate text-sm font-bold text-[#0B1F4B]">
                      {LINKS.emailDisplay}
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Structured Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E6E2DA] bg-white p-6 sm:p-8">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1F4B]">
                Send an Admission or Collaboration Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5B7C]">
                Prepare your message below and send it directly to Mehreen via WhatsApp or email.
              </p>

              {submittedWhatsappUrl ? (
                <div className="mt-6 rounded-xl border border-[#15803D]/25 bg-[#F0FDF4] p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-base font-bold text-[#0B1F4B]">
                        Your inquiry is ready, {name.trim()}
                      </h4>
                      <p className="mt-1 text-sm text-[#3D4C6E]">
                        Tap below to open WhatsApp with your message pre-filled, or send it via
                        email.
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={submittedWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F4B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#132E6B] transition-colors min-h-[44px]"
                        >
                          <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                          <span>Send on WhatsApp</span>
                        </a>
                        <a
                          href={`${LINKS.email}?subject=${encodeURIComponent(
                            `MTOS Inquiry from ${name.trim()}`
                          )}&body=${encodeURIComponent(message.trim())}`}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#D4CFC4] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F4B] hover:border-[#0B1F4B] transition-colors min-h-[44px]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Open Email Draft</span>
                        </a>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="px-3 py-2 text-sm font-medium text-[#5A6A8A] hover:text-[#0B1F4B] min-h-[44px]"
                        >
                          Edit Message
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-lg border border-[#D81B60]/30 bg-[#D81B60]/5 px-4 py-3 text-sm font-medium text-[#B81450]"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-semibold text-[#0B1F4B]"
                      >
                        Parent or Partner Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Ayesha Khan"
                        className="mt-1.5 w-full rounded-lg border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-[#7D8BA7] focus:border-[#0B1F4B] focus:bg-white focus:outline-none min-h-[44px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-age"
                        className="block text-sm font-semibold text-[#0B1F4B]"
                      >
                        Student Age (Optional)
                      </label>
                      <input
                        id="inquiry-age"
                        type="text"
                        value={childAge}
                        onChange={(e) => setChildAge(e.target.value)}
                        placeholder="e.g., 11 years"
                        className="mt-1.5 w-full rounded-lg border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-[#7D8BA7] focus:border-[#0B1F4B] focus:bg-white focus:outline-none min-h-[44px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-sm font-semibold text-[#0B1F4B]"
                    >
                      Email Address
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g., parent@example.com"
                      className="mt-1.5 w-full rounded-lg border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-[#7D8BA7] focus:border-[#0B1F4B] focus:bg-white focus:outline-none min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-sm font-semibold text-[#0B1F4B]"
                    >
                      How Can We Help?
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your child's interests or ask about upcoming MTOS batch timings..."
                      className="mt-1.5 w-full rounded-lg border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-[#7D8BA7] focus:border-[#0B1F4B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-[#D81B60] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B81450] transition-colors min-h-[44px]"
                  >
                    Prepare Inquiry Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
