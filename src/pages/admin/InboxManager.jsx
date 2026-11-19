import { useState } from 'react';
import { MessageSquare, Star, Mail, Trash2, Check, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function InboxManager() {
  const {
    messages,
    reviews,
    subscribers,
    emailLogs,
    products,
    markMessageRead,
    deleteMessage,
    deleteReview,
    deleteSubscriber,
  } = useStore();

  const [tab, setTab] = useState('messages');
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg font-bold text-sm flex items-center gap-2">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}

      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
          মেসেজ, রিভিউ ও সাবস্ক্রাইবার ইনবক্স
        </h2>
        <p className="text-xs sm:text-sm text-gray-600">
          গ্রাহকদের পাঠানো মেসেজ, পণ্যের রিভিউ এবং নিউজলেটার সাবস্ক্রাইবার পরিচালনা করুন
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('messages')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition ${
            tab === 'messages'
              ? 'bg-[#e90707] text-white'
              : 'bg-white border border-gray-200 text-gray-700'
          }`}
        >
          <MessageSquare size={15} /> মেসেজসমূহ ({messages.length})
        </button>
        <button
          onClick={() => setTab('reviews')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition ${
            tab === 'reviews'
              ? 'bg-[#e90707] text-white'
              : 'bg-white border border-gray-200 text-gray-700'
          }`}
        >
          <Star size={15} /> রিভিউ ({reviews.length})
        </button>
        <button
          onClick={() => setTab('subscribers')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition ${
            tab === 'subscribers'
              ? 'bg-[#e90707] text-white'
              : 'bg-white border border-gray-200 text-gray-700'
          }`}
        >
          <Mail size={15} /> সাবস্ক্রাইবার ({subscribers.length})
        </button>
        <button
          onClick={() => setTab('emails')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition ${
            tab === 'emails'
              ? 'bg-[#e90707] text-white'
              : 'bg-white border border-gray-200 text-gray-700'
          }`}
        >
          <Mail size={15} /> ইমেইল মেমো লগ ({emailLogs.length})
        </button>
      </div>

      {/* Messages */}
      {tab === 'messages' && (
        <div className="space-y-3">
          {messages.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-gray-500 text-sm">
              কোনো মেসেজ নেই।
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className={`bg-white rounded-2xl border p-5 space-y-2 shadow-xs ${
                  m.read ? 'border-gray-200' : 'border-red-300 bg-red-50/20'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-extrabold text-gray-900 flex items-center gap-2">
                      {m.name}
                      {!m.read && (
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-[#e90707] text-white rounded-full">
                          নতুন
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {m.phone} {m.email ? `• ${m.email}` : ''} •{' '}
                      {new Date(m.createdAt).toLocaleString('bn-BD')}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {!m.read && (
                      <button
                        onClick={() => {
                          markMessageRead(m.id, true);
                          showToast('পঠিত হিসেবে চিহ্নিত হয়েছে');
                        }}
                        className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold flex items-center gap-1"
                      >
                        <Check size={13} /> পঠিত
                      </button>
                    )}
                    <button
                      onClick={() => {
                        deleteMessage(m.id);
                        showToast('মেসেজ মুছে ফেলা হয়েছে');
                      }}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-800 pt-1">{m.message}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* Reviews */}
      {tab === 'reviews' && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
          <div className="divide-y divide-gray-100">
            {reviews.map((rev) => {
              const prod = products.find((p) => p.id === rev.productId);
              return (
                <div key={rev.id} className="p-5 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-gray-900">{rev.userName}</span>
                      <span className="text-xs font-bold text-amber-600">★ {rev.rating}/5</span>
                      <span className="text-xs text-gray-400">{rev.date}</span>
                    </div>
                    {prod && (
                      <p className="text-xs font-semibold text-[#e90707]">পণ্য: {prod.name}</p>
                    )}
                    <p className="text-sm text-gray-700">{rev.comment}</p>
                  </div>
                  <button
                    onClick={() => {
                      deleteReview(rev.id);
                      showToast('রিভিউ ডিলিট করা হয়েছে');
                    }}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg shrink-0"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Subscribers */}
      {tab === 'subscribers' && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
          {subscribers.length === 0 ? (
            <p className="p-10 text-center text-sm text-gray-500">
              এখনো কোনো নিউজলেটার সাবস্ক্রাইবার নেই। ফুটার থেকে সাবস্ক্রাইব করলে এখানে দেখা যাবে।
            </p>
          ) : (
            <div className="divide-y divide-gray-100">
              {subscribers.map((sub) => (
                <div key={sub.id} className="px-5 py-3.5 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-sm text-gray-900">{sub.email}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(sub.createdAt).toLocaleDateString('bn-BD')}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      deleteSubscriber(sub.id);
                      showToast('সাবস্ক্রাইবার মুছে ফেলা হয়েছে');
                    }}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Email Memo Logs */}
      {tab === 'emails' && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
          {emailLogs.length === 0 ? (
            <p className="p-10 text-center text-sm text-gray-500">
              কোনো ডিজিটাল ইমেইল মেমো লগ নেই। নতুন অর্ডার হলে বা অর্ডার কনফার্ম করলে স্বয়ংক্রিয়ভাবে এখানে দেখা যাবে।
            </p>
          ) : (
            <div className="divide-y divide-gray-100">
              {emailLogs.map((log) => (
                <div key={log.id} className="p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                        প্রেরিত
                      </span>
                      <span className="font-extrabold text-sm text-gray-900">{log.subject}</span>
                    </div>
                    <p className="text-xs text-gray-600">
                      প্রাপক: <strong>{log.customerName}</strong> ({log.to}) • অর্ডার #{log.orderId} • মোট ৳{log.total}
                    </p>
                  </div>
                  <span className="text-xs text-gray-400">
                    {new Date(log.sentAt).toLocaleString('bn-BD')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

