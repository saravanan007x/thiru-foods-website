import { useState } from 'react';
import { Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../data/brand';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setNotice(true);
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      <section className="bg-[#F0FDF4]/70 border-b border-[#DDE8DF] py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#166534] font-semibold">
            Get in Touch
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#052E16] mt-2">
            Contact Thiru Foods
          </h1>
          <p className="text-base text-[#647067] mt-3 max-w-2xl">
            Questions about our millet mixes, bulk orders, or combos? Reach out to our team in
            Guindy, Chennai.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Official Contact Details */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-7 rounded-3xl bg-[#F0FDF4]/60 border border-[#DDE8DF] space-y-5">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#166534] font-bold">
                Registered &amp; Operational Office
              </p>
              <p className="font-serif text-xl font-semibold text-[#052E16] mt-1">
                {BRAND.legalEntity}
              </p>
            </div>

            <div className="space-y-4 text-sm text-[#142B1C]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#166534] shrink-0 mt-0.5" />
                <span>{BRAND.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#166534] shrink-0" />
                <a href={`tel:${BRAND.phoneRaw}`} className="font-semibold hover:text-[#166534]">
                  {BRAND.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#166534] shrink-0" />
                <a href={`mailto:${BRAND.email}`} className="font-semibold hover:text-[#166534]">
                  {BRAND.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#166534] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  {BRAND.hours.map((h) => (
                    <p key={h.days}>
                      <span className="font-semibold">{h.days}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 p-7 sm:p-9 rounded-3xl bg-white border border-[#DDE8DF] space-y-5"
        >
          <h2 className="font-serif text-2xl font-semibold text-[#052E16]">Send a Message</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#142B1C] mb-1.5">Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#DDE8DF] text-sm focus:outline-none focus:border-[#166534]"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142B1C] mb-1.5">Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#DDE8DF] text-sm focus:outline-none focus:border-[#166534]"
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#142B1C] mb-1.5">Message *</label>
            <textarea
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#DDE8DF] text-sm focus:outline-none focus:border-[#166534]"
              placeholder="Tell us how we can help..."
            />
          </div>

          {notice && (
            <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#166534] text-xs text-[#142B1C] flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
              <span>
                Form validated in frontend demo mode. To reach Thiru Foods directly right now, email{' '}
                <a href={`mailto:${BRAND.email}`} className="font-semibold underline">
                  {BRAND.email}
                </a>{' '}
                or call {BRAND.phone}.
              </span>
            </div>
          )}

          <button
            type="submit"
            className="px-8 py-3.5 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Submit Inquiry
          </button>
        </form>
      </div>
    </div>
  );
}
