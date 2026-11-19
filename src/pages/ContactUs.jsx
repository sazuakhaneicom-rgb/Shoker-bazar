import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { WhatsAppActionButton } from '../components/ui/WhatsAppIcon';
import { useStore } from '../context/StoreContext';

export default function ContactUs() {
  const { settings, pages, addMessage } = useStore();
  const contact = pages.contact || {};

  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    addMessage({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    setSent(true);
    setForm({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="container py-10 md:py-14 max-w-5xl mx-auto">
      <div className="text-center space-y-2 mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900">{contact.title || 'যোগাযোগ করুন'}</h1>
        <p className="text-sm sm:text-base text-gray-600">
          {contact.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl border border-gray-200 bg-white flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#e90707] flex items-center justify-center shrink-0">
              <Phone size={20} />
            </div>
            <div>
              <h2 className="font-bold text-sm text-gray-900">ফোন নম্বর</h2>
              <a href={`tel:${settings.phone}`} className="text-sm font-semibold text-gray-700 hover:text-[#e90707]">
                {settings.phone}
              </a>
              {settings.altPhone && settings.altPhone !== settings.phone && (
                <p className="text-xs text-gray-500">{settings.altPhone}</p>
              )}
              <p className="text-xs text-gray-500 mt-0.5">{settings.workingHours}</p>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-gray-200 bg-white flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#e90707] flex items-center justify-center shrink-0">
              <Mail size={20} />
            </div>
            <div>
              <h2 className="font-bold text-sm text-gray-900">ইমেইল</h2>
              <a href={`mailto:${settings.email}`} className="text-sm font-semibold text-gray-700 hover:text-[#e90707]">
                {settings.email}
              </a>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-gray-200 bg-white flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#e90707] flex items-center justify-center shrink-0">
              <MapPin size={20} />
            </div>
            <div>
              <h2 className="font-bold text-sm text-gray-900">ঠিকানা</h2>
              <p className="text-sm text-gray-700">{settings.address}</p>
            </div>
          </div>

          <WhatsAppActionButton
            href={`https://wa.me/${settings.whatsapp}`}
            label="WhatsApp-এ মেসেজ দিন"
          />
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-lg font-extrabold text-gray-900 mb-4">
            {contact.formTitle || 'সরাসরি মেসেজ পাঠান'}
          </h2>

          {sent ? (
            <div className="p-6 rounded-2xl bg-green-50 border border-green-200 text-center space-y-2">
              <CheckCircle2 size={36} className="mx-auto text-green-600" />
              <h3 className="font-bold text-green-900">আপনার মেসেজ পাঠানো হয়েছে!</h3>
              <p className="text-sm text-green-700">
                আমাদের টিম খুব শীঘ্রই আপনার সাথে যোগাযোগ করবে।
              </p>
              <button
                onClick={() => setSent(false)}
                className="text-xs font-bold text-green-800 underline pt-1"
              >
                আরেকটি মেসেজ পাঠান
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    আপনার নাম *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="নাম লিখুন"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    মোবাইল নম্বর *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="01700000000"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">ইমেইল</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="demo@gmail.com"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  আপনার বার্তা *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="আপনার প্রশ্ন বা মতামত লিখুন..."
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:border-[#e90707] outline-none"
                />
              </div>

              <button type="submit" className="btn-primary text-sm px-8">
                <Send size={16} />
                <span>মেসেজ পাঠান</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
