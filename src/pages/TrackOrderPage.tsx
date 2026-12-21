import { useState } from 'react';
import { Info, PackageSearch } from 'lucide-react';
import { BRAND } from '../data/brand';

export function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [contact, setContact] = useState('');
  const [checked, setChecked] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim() || !contact.trim()) return;
    setChecked(true);
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      <section className="bg-[#F0FDF4]/70 border-b border-[#DDE8DF] py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#166534] font-semibold">
            Order Support
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#052E16] mt-2">
            Track Your Order
          </h1>
          <p className="text-base text-[#647067] mt-3 max-w-xl">
            Enter your Order ID and billing email or phone number to check dispatch status.
          </p>
        </div>
      </section>

      <div className="max-w-xl mx-auto px-4 pt-12">
        <form
          onSubmit={handleTrack}
          className="p-7 sm:p-9 rounded-3xl bg-[#F0FDF4]/45 border border-[#DDE8DF] space-y-5"
        >
          <div className="w-12 h-12 rounded-2xl bg-white border border-[#DDE8DF] flex items-center justify-center">
            <PackageSearch className="w-6 h-6 text-[#166534]" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#142B1C] mb-1.5">Order ID *</label>
            <input
              type="text"
              required
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="e.g., TF-10428"
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#DDE8DF] text-sm focus:outline-none focus:border-[#166534]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#142B1C] mb-1.5">
              Billing Email or Mobile Number *
            </label>
            <input
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="you@example.com or 98XXXXXXXX"
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#DDE8DF] text-sm focus:outline-none focus:border-[#166534]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#166534] hover:bg-[#052E16] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Check Order Status
          </button>

          {checked && (
            <div className="p-5 rounded-2xl bg-white border border-[#166534]/40 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#166534]">
                <Info className="w-4 h-4" />
                <span>Live Courier Tracking Pending Backend Integration</span>
              </div>
              <p className="text-xs text-[#647067] leading-relaxed">
                This tracking interface is ready to connect to Thiru Foods’ live order management
                and courier API. For real-time updates on an existing order placed on thirufoods.in,
                please call <strong className="text-[#142B1C]">{BRAND.phone}</strong> or email{' '}
                <strong className="text-[#142B1C]">{BRAND.email}</strong>.
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
