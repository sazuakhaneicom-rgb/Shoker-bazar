import { useState } from 'react';
import { Plus, Trash2, Save, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function FaqManager() {
  const { faqs, addFaq, updateFaq, deleteFaq } = useStore();
  const [newQ, setNewQ] = useState('');
  const [newA, setNewA] = useState('');
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newQ.trim() || !newA.trim()) return;
    addFaq({ question: newQ.trim(), answer: newA.trim() });
    setNewQ('');
    setNewA('');
    showToast('নতুন FAQ যোগ হয়েছে ও লাইভে আপডেট হয়েছে!');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg font-bold text-sm flex items-center gap-2">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}

      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
          FAQ (সচরাচর জিজ্ঞাসা) ম্যানেজার ({faqs.length})
        </h2>
        <p className="text-xs sm:text-sm text-gray-600">
          এখানকার যেকোনো প্রশ্ন/উত্তর এডিট বা নতুন যোগ করলে সরাসরি /faqs পেজে আপডেট হবে
        </p>
      </div>

      {/* Add New FAQ */}
      <form onSubmit={handleAdd} className="bg-white rounded-2xl border border-gray-200 p-5 space-y-3 shadow-xs">
        <h3 className="font-bold text-sm text-gray-900">নতুন প্রশ্ন যোগ করুন</h3>
        <input
          type="text"
          required
          value={newQ}
          onChange={(e) => setNewQ(e.target.value)}
          placeholder="প্রশ্ন লিখুন..."
          className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm font-semibold outline-none focus:border-[#e90707]"
        />
        <textarea
          rows={2}
          required
          value={newA}
          onChange={(e) => setNewA(e.target.value)}
          placeholder="উত্তর লিখুন..."
          className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-[#e90707]"
        />
        <button type="submit" className="btn-primary py-2 px-5 text-xs sm:text-sm">
          <Plus size={15} /> FAQ যোগ করুন
        </button>
      </form>

      {/* Existing FAQs */}
      <div className="space-y-3">
        {faqs.map((faq, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-gray-200 p-5 space-y-3 shadow-xs">
            <div className="flex items-start justify-between gap-2">
              <input
                type="text"
                value={faq.question}
                onChange={(e) => updateFaq(idx, { ...faq, question: e.target.value })}
                className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm font-bold focus:border-[#e90707] outline-none"
              />
              <button
                onClick={() => {
                  deleteFaq(idx);
                  showToast('FAQ ডিলিট করা হয়েছে');
                }}
                className="p-2 text-red-600 hover:bg-red-50 rounded-xl"
                aria-label="Delete FAQ"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <textarea
              rows={2}
              value={faq.answer}
              onChange={(e) => updateFaq(idx, { ...faq, answer: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:border-[#e90707] outline-none"
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => showToast('FAQ পরিবর্তন সেভ হয়েছে!')}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white text-xs font-bold transition"
              >
                <Save size={13} /> সেভ
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

