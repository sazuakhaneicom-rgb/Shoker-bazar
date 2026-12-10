import { useState } from 'react';
import { Printer, Mail, CheckCircle2, X, ExternalLink } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import BrandLogo from '../ui/BrandLogo';

const STATUS_LABELS = {
  pending: 'পেন্ডিং (অপেক্ষমাণ)',
  confirmed: 'কনফার্মড (গৃহীত)',
  processing: 'প্রসেসিং চলছে',
  shipped: 'ডেলিভারিতে আছে',
  delivered: 'ডেলিভারি সম্পন্ন',
  cancelled: 'বাতিল',
};

export default function DigitalInvoice({ order, showToolbar = true }) {
  const { settings, sendEmailMemo } = useStore();
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [toast, setToast] = useState('');

  if (!order) return null;

  const invoiceNo = order.invoiceNo || `INV-${String(order.id).replace('SB-', '')}`;
  const formattedDate = new Date(order.createdAt).toLocaleString('bn-BD', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const shippingLabel =
    order.shippingArea === 'insideDhaka' ? 'ঢাকার ভিতরে' : 'ঢাকার বাইরে';
  const paymentLabel =
    order.paymentMethod === 'bkash'
      ? 'bKash (Send Money)'
      : order.paymentMethod === 'nagad'
      ? 'নগদ / Nagad (Send Money)'
      : order.paymentMethod === 'rocket'
      ? 'রকেট / Rocket (Send Money)'
      : 'ক্যাশ অন ডেলিভারি (COD)';

  const handlePrint = () => {
    window.print();
  };

  const handleResendEmail = () => {
    sendEmailMemo(order);
    setToast(`ডিজিটাল মেমো ${order.email || 'demo@gmail.com'}-এ পাঠানো হয়েছে!`);
    setTimeout(() => setToast(''), 3000);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `${settings.nameEn || 'Shokher-Bazar'} অর্ডার ইনভয়েস #${order.id}`
    );
    const itemsText = (order.items || [])
      .map(
        (it, i) =>
          `${i + 1}. ${it.name}${it.variantText ? ` (${it.variantText})` : ''} x${it.quantity} = ৳${
            it.price * it.quantity
          }`
      )
      .join('\n');
    const body = encodeURIComponent(
      `আসসালামু আলাইকুম ${order.customerName},\n\n` +
        `আপনার অর্ডার #${order.id} (ইনভয়েস: ${invoiceNo}) সফলভাবে গৃহীত/আপডেট হয়েছে।\n\n` +
        `পণ্যের বিবরণ:\n${itemsText}\n\n` +
        `সাবটোটাল: ৳${order.subtotal}\n` +
        `ডেলিভারি চার্জ: ${Number(order.shippingCharge) === 0 ? 'ফ্রি' : `৳${order.shippingCharge}`}\n` +
        (Number(order.discount) > 0 ? `কুপন ছাড়: -৳${order.discount}\n` : '') +
        `সর্বমোট পরিশোধযোগ্য: ৳${order.total}\n\n` +
        `ডেলিভারি ঠিকানা: ${order.address}\n` +
        `যেকোনো তথ্যে যোগাযোগ করুন: ${settings.phone}\n\n` +
        `ধন্যবাদান্তে,\n${settings.name} (${settings.nameEn})`
    );
    return `mailto:${order.email || settings.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="space-y-4">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg font-bold text-sm flex items-center gap-2 print:hidden">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}

      {/* Action Toolbar */}
      {showToolbar && (
        <div className="flex flex-wrap items-center justify-between gap-2 bg-gray-50 p-3.5 rounded-2xl border border-gray-200 print:hidden">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
            <CheckCircle2 size={16} />
            <span>
              ডিজিটাল মেমো প্রস্তুত ({order.email || 'demo@gmail.com'})
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setEmailModalOpen(true)}
              className="px-3.5 py-2 rounded-xl border border-gray-300 bg-white hover:border-[#e90707] text-xs font-bold text-gray-800 flex items-center gap-1.5 transition"
            >
              <Mail size={14} className="text-[#e90707]" />
              <span>ইমেইল মেমো প্রিভিউ</span>
            </button>
            <button
              type="button"
              onClick={handleResendEmail}
              className="px-3.5 py-2 rounded-xl bg-[#1e2939] hover:bg-gray-800 text-white text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Mail size={14} />
              <span>ইমেইলে পাঠান</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="btn-primary py-2 px-4 text-xs"
            >
              <Printer size={14} />
              <span>প্রিন্ট / PDF সেভ</span>
            </button>
          </div>
        </div>
      )}

      {/* Executive Invoice / Cash Memo Paper */}
      <div id="digital-invoice-section" className="invoice-print-area bg-white text-gray-900 rounded-3xl border border-gray-200 shadow-sm overflow-hidden scroll-mt-24">
        {/* Top Brand Accent Bar */}
        <div className="h-2 bg-gradient-to-r from-[#e90707] via-[#c50606] to-[#1e2939]" />

        <div className="p-5 sm:p-8 space-y-6">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 pb-6 border-b border-gray-200">
            <div className="flex items-start gap-3.5">
              <BrandLogo
                variant="full"
                surface="light"
                overrideSrc={settings.logoUrl}
                alt={settings.nameEn || 'Shokher-Bazar'}
                className="h-16 sm:h-20 w-auto max-w-[140px] object-contain shrink-0"
              />
              <div className="space-y-0.5">
                <h2 className="text-xl font-extrabold text-gray-900">
                  {settings.nameEn || 'Shokher-Bazar'}{' '}
                  <span className="text-sm font-bold text-[#e90707]">
                    ({settings.name || 'শখের বাজার'})
                  </span>
                </h2>
                <p className="text-xs text-gray-600">{settings.address}</p>
                <p className="text-xs text-gray-600">
                  ফোন: <strong>{settings.phone}</strong> • ইমেইল: <strong>{settings.email}</strong>
                </p>
              </div>
            </div>

            <div className="sm:text-right space-y-1">
              <span className="inline-block px-3 py-1 rounded-full bg-red-50 text-[#e90707] text-xs font-extrabold tracking-wider uppercase">
                DIGITAL CASH MEMO • ইনভয়েস
              </span>
              <p className="text-sm font-extrabold text-gray-900 pt-1">
                ইনভয়েস নং: <span className="text-[#e90707]">{invoiceNo}</span>
              </p>
              <p className="text-xs text-gray-600">
                অর্ডার আইডি: <strong>#{order.id}</strong>
              </p>
              <p className="text-xs text-gray-500">তারিখ: {formattedDate}</p>
            </div>
          </div>

          {/* Customer & Order Meta */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 sm:p-5 rounded-2xl border border-gray-100 text-sm">
            <div className="space-y-1">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500">
                গ্রাহক ও ডেলিভারি ঠিকানা
              </p>
              <p className="font-extrabold text-base text-gray-900">{order.customerName}</p>
              <p className="text-xs sm:text-sm text-gray-700">মোবাইল: {order.phone}</p>
              {order.email && <p className="text-xs text-gray-600">ইমেইল: {order.email}</p>}
              <p className="text-xs sm:text-sm text-gray-800 pt-0.5">
                ঠিকানা: <strong>{order.address}</strong> ({shippingLabel})
              </p>
              {order.notes && (
                <p className="text-xs text-amber-800 pt-0.5">নোট: {order.notes}</p>
              )}
            </div>

            <div className="space-y-1.5 md:text-right">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500">
                পেমেন্ট ও স্ট্যাটাস
              </p>
              <p className="text-xs sm:text-sm text-gray-700">
                পেমেন্ট মেথড: <strong>{paymentLabel}</strong>
              </p>
              <div className="flex flex-wrap md:justify-end gap-2 pt-0.5">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    order.paymentStatus === 'paid'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {order.paymentStatus === 'paid' ? 'পরিশোধিত (PAID)' : 'অপরিশোধিত (COD)'}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                  {STATUS_LABELS[order.status] || order.status}
                </span>
              </div>
              {order.memoSentAt && (
                <p className="text-[11px] text-emerald-700 font-semibold pt-1">
                  ✓ ইমেইল মেমো প্রেরিত ({new Date(order.memoSentAt).toLocaleTimeString('bn-BD')})
                </p>
              )}
            </div>
          </div>

          {/* Itemized Table */}
          <div className="overflow-x-auto border border-gray-200 rounded-2xl">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-extrabold border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">পণ্যের বিবরণ</th>
                  <th className="px-4 py-3 text-right">দর</th>
                  <th className="px-4 py-3 text-center">পরিমাণ</th>
                  <th className="px-4 py-3 text-right">মোট</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(order.items || []).map((item, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 text-xs font-bold text-gray-500">{idx + 1}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-10 h-10 rounded-lg object-cover border border-gray-100 shrink-0"
                          />
                        )}
                        <div>
                          <p className="font-bold text-gray-900">{item.name}</p>
                          {(item.variantText ||
                            (item.selectedVariants &&
                              Object.keys(item.selectedVariants).length > 0)) && (
                            <p className="text-xs text-gray-500">
                              {item.variantText ||
                                Object.entries(item.selectedVariants)
                                  .map(([k, v]) => `${k}: ${v}`)
                                  .join(', ')}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold">৳{item.price}</td>
                    <td className="px-4 py-3 text-center font-bold">{item.quantity}</td>
                    <td className="px-4 py-3 text-right font-extrabold text-gray-900">
                      ৳{item.price * item.quantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals & Digital Stamp */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end pt-2">
            {/* Digital Verification QR Stamp */}
            <div className="md:col-span-7 flex items-center gap-4 p-4 rounded-2xl border border-dashed border-gray-300 bg-gray-50/70">
              {/* Crisp Verification QR SVG */}
              <svg
                viewBox="0 0 64 64"
                className="w-14 h-14 text-gray-800 shrink-0"
                fill="currentColor"
                aria-label="Digital Invoice QR"
              >
                <path d="M4 4h22v22H4V4zm4 4v14h14V8H8zm4 4h6v6h-6v-6zm26-8h22v22H38V4zm4 4v14h14V8H42zm4 4h6v6h-6v-6zM4 38h22v22H4V38zm4 4v14h14V42H8zm4 4h6v6h-6v-6zm20-16h4v4h-4v-4zm0 8h8v4h-8v-4zm12-8h4v8h-4v-8zm8 0h8v4h-8v-4zm-8 12h4v4h-4v-4zm8 0h8v8h-8v-8zm-16 8h8v4h-8v-4zm16 4h4v4h-4v-4zm8 0h4v4h-4v-4z" />
              </svg>
              <div className="text-xs space-y-0.5 text-gray-600">
                <p className="font-extrabold text-gray-900">ভেরিফায়েড ডিজিটাল ক্যাশ মেমো</p>
                <p>স্বয়ংক্রিয় সিস্টেমে তৈরি — কোনো হাতের স্বাক্ষরের প্রয়োজন নেই।</p>
                <p className="text-[11px] text-gray-500">
                  তথ্য ও রিটার্নের জন্য কল করুন: {settings.phone}
                </p>
              </div>
            </div>

            {/* Totals Breakdown */}
            <div className="md:col-span-5 space-y-2 text-sm bg-gray-50 p-4 rounded-2xl border border-gray-200">
              <div className="flex justify-between text-gray-600">
                <span>সাবটোটাল:</span>
                <span className="font-bold text-gray-900">৳{order.subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>ডেলিভারি চার্জ:</span>
                <span className="font-bold text-gray-900">
                  {Number(order.shippingCharge) === 0 ? (
                    <span className="text-emerald-600">ফ্রি!</span>
                  ) : (
                    `৳${order.shippingCharge}`
                  )}
                </span>
              </div>
              {Number(order.discount) > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>কুপন ছাড় {order.couponCode ? `(${order.couponCode})` : ''}:</span>
                  <span>-৳{order.discount}</span>
                </div>
              )}
              <div className="flex justify-between items-baseline text-base font-extrabold text-gray-900 pt-2.5 border-t border-gray-300">
                <span>সর্বমোট পরিশোধযোগ্য:</span>
                <span className="text-2xl text-[#e90707]">৳{order.total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Email Memo Preview Modal */}
      {emailModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 print:hidden">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-extrabold text-lg text-gray-900 flex items-center gap-2">
                <Mail size={19} className="text-[#e90707]" />
                গ্রাহকের ইমেইলে পাঠানো ডিজিটাল মেমো প্রিভিউ
              </h3>
              <button
                type="button"
                onClick={() => setEmailModalOpen(false)}
                className="p-1 text-gray-500 hover:text-gray-800"
              >
                <X size={20} />
              </button>
            </div>

            <div className="bg-gray-50 rounded-xl p-3.5 text-xs space-y-1 border border-gray-200">
              <p>
                <strong>প্রেরক (From):</strong> {settings.nameEn} &lt;{settings.email}&gt;
              </p>
              <p>
                <strong>প্রাপক (To):</strong> {order.customerName} &lt;{order.email || 'demo@gmail.com'}&gt;
              </p>
              <p>
                <strong>বিষয় (Subject):</strong> অর্ডার কনফার্মেশন ও ডিজিটাল ইনভয়েস #{order.id} ({invoiceNo})
              </p>
            </div>

            <div className="border border-gray-200 rounded-2xl p-5 space-y-4 text-sm bg-white">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="font-extrabold text-[#e90707] text-base">
                  {settings.nameEn} ({settings.name})
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  Order #{order.id}
                </span>
              </div>
              <p className="text-gray-700">
                আসসালামু আলাইকুম <strong>{order.customerName}</strong>, আপনার অর্ডারটি সফলভাবে গৃহীত হয়েছে। নিচে আপনার ডিজিটাল ক্যাশ মেমো যুক্ত করা হলো:
              </p>
              <div className="bg-gray-50 rounded-xl p-3 space-y-1.5 text-xs">
                {(order.items || []).map((it, i) => (
                  <div key={i} className="flex justify-between">
                    <span>
                      {it.name} × {it.quantity}
                    </span>
                    <span className="font-bold">৳{it.price * it.quantity}</span>
                  </div>
                ))}
                <div className="border-t border-gray-200 pt-1.5 flex justify-between font-extrabold text-sm text-[#e90707]">
                  <span>সর্বমোট (ডেলিভারিসহ):</span>
                  <span>৳{order.total}</span>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                ডেলিভারি ঠিকানা: {order.address} • সহায়তা: {settings.phone}
              </p>
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <a
                href={buildMailtoHref()}
                className="px-4 py-2 rounded-xl border border-gray-300 text-xs font-bold text-gray-800 hover:border-[#e90707] flex items-center gap-1.5"
              >
                <ExternalLink size={14} /> আপনার ইমেইল অ্যাপে ওপেন করুন
              </a>
              <button
                type="button"
                onClick={() => {
                  handleResendEmail();
                  setEmailModalOpen(false);
                }}
                className="btn-primary py-2 px-5 text-xs"
              >
                আবার ইমেইল মেমো পাঠান
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

