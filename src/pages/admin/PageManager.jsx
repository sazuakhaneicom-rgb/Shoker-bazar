import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Plus,
  Save,
  Trash2,
  ExternalLink,
  CheckCircle2,
  X,
  Edit3,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const BUILTIN_TABS = [
  { key: 'about', label: 'আমাদের সম্পর্কে', path: '/about-us' },
  { key: 'contact', label: 'যোগাযোগ করুন', path: '/contact-us' },
  { key: 'privacy', label: 'প্রাইভেসি পলিসি', path: '/privacy-policy' },
  { key: 'return', label: 'রিটার্ন পলিসি', path: '/return-policy' },
  { key: 'shipping', label: 'শিপিং পলিসি', path: '/shipping-policy' },
  { key: 'terms', label: 'শর্তাবলী (Terms)', path: '/terms-conditions' },
  { key: 'custom', label: '+ কাস্টম পেজ তৈরি/এডিট', path: null },
];

export default function PageManager() {
  const {
    pages,
    customPages,
    updateBuiltInPage,
    addCustomPage,
    updateCustomPage,
    deleteCustomPage,
  } = useStore();

  const [activeTab, setActiveTab] = useState('about');
  const [toast, setToast] = useState('');

  // Built-in page drafts
  const [aboutDraft, setAboutDraft] = useState(pages.about);
  const [contactDraft, setContactDraft] = useState(pages.contact);
  const [policyDraft, setPolicyDraft] = useState(pages.privacy);

  // Custom page modal state
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [editingCustomId, setEditingCustomId] = useState(null);
  const [customForm, setCustomForm] = useState({
    title: '',
    slug: '',
    subtitle: '',
    content: '',
    placement: 'info',
    showInHeader: false,
    published: true,
  });

  useEffect(() => {
    setAboutDraft(pages.about);
    setContactDraft(pages.contact);
    if (['privacy', 'return', 'shipping', 'terms'].includes(activeTab)) {
      setPolicyDraft(pages[activeTab]);
    }
  }, [activeTab, pages]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleSaveAbout = (e) => {
    e.preventDefault();
    updateBuiltInPage('about', aboutDraft);
    showToast('"আমাদের সম্পর্কে" পেজ লাইভ আপডেট হয়েছে!');
  };

  const handleSaveContact = (e) => {
    e.preventDefault();
    updateBuiltInPage('contact', contactDraft);
    showToast('"যোগাযোগ করুন" পেজ লাইভ আপডেট হয়েছে!');
  };

  const handleSavePolicy = (e) => {
    e.preventDefault();
    updateBuiltInPage(activeTab, policyDraft);
    showToast('নীতিমালা পেজ লাইভ আপডেট হয়েছে!');
  };

  const openAddCustom = () => {
    setEditingCustomId(null);
    setCustomForm({
      title: '',
      slug: '',
      subtitle: '',
      content: '',
      placement: 'info',
      showInHeader: true,
      published: true,
    });
    setCustomModalOpen(true);
  };

  const openEditCustom = (pg) => {
    setEditingCustomId(pg.id);
    setCustomForm({
      title: pg.title,
      slug: pg.slug,
      subtitle: pg.subtitle || '',
      content: pg.content || '',
      placement: pg.placement || 'info',
      showInHeader: Boolean(pg.showInHeader),
      published: pg.published !== false,
    });
    setCustomModalOpen(true);
  };

  const handleSaveCustom = (e) => {
    e.preventDefault();
    if (!customForm.title.trim()) return;
    if (editingCustomId) {
      updateCustomPage(editingCustomId, customForm);
      showToast('কাস্টম পেজ আপডেট হয়েছে!');
    } else {
      addCustomPage(customForm);
      showToast('নতুন কাস্টম পেজ তৈরি ও প্রকাশিত হয়েছে!');
    }
    setCustomModalOpen(false);
  };

  const currentTabInfo = BUILTIN_TABS.find((t) => t.key === activeTab);

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg font-bold text-sm flex items-center gap-2">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
            পেজ ও কনটেন্ট CMS ম্যানেজার
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            ওয়েবসাইটের প্রতিটি পেজ এডিট করুন অথবা নতুন কাস্টম পেজ তৈরি করে লাইভ প্রকাশ করুন
          </p>
        </div>

        {currentTabInfo?.path && (
          <Link
            to={currentTabInfo.path}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-300 bg-white hover:border-[#e90707] hover:text-[#e90707] text-xs font-bold self-start"
          >
            <ExternalLink size={14} /> লাইভ পেজ দেখুন
          </Link>
        )}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {BUILTIN_TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === tab.key
                ? 'bg-[#e90707] text-white shadow-xs'
                : 'bg-white border border-gray-200 text-gray-700 hover:border-[#e90707]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ABOUT EDITOR */}
      {activeTab === 'about' && (
        <form onSubmit={handleSaveAbout} className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">ব্যাজ টেক্সট</label>
              <input
                type="text"
                value={aboutDraft.badge || ''}
                onChange={(e) => setAboutDraft({ ...aboutDraft, badge: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">পেজের শিরোনাম *</label>
              <input
                type="text"
                required
                value={aboutDraft.title || ''}
                onChange={(e) => setAboutDraft({ ...aboutDraft, title: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1">মূল পরিচিতি (Intro)</label>
            <textarea
              rows={3}
              value={aboutDraft.intro || ''}
              onChange={(e) => setAboutDraft({ ...aboutDraft, intro: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-bold text-gray-800">৪টি বিশেষ বৈশিষ্ট্য কার্ড</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(aboutDraft.cards || []).map((card, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) => {
                      const next = [...aboutDraft.cards];
                      next[i] = { ...next[i], title: e.target.value };
                      setAboutDraft({ ...aboutDraft, cards: next });
                    }}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-bold bg-white"
                  />
                  <textarea
                    rows={2}
                    value={card.desc}
                    onChange={(e) => {
                      const next = [...aboutDraft.cards];
                      next[i] = { ...next[i], desc: e.target.value };
                      setAboutDraft({ ...aboutDraft, cards: next });
                    }}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-xs bg-white"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1">নিচের CTA শিরোনাম</label>
              <input
                type="text"
                value={aboutDraft.ctaTitle || ''}
                onChange={(e) => setAboutDraft({ ...aboutDraft, ctaTitle: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">নিচের CTA সাবটাইটেল</label>
              <input
                type="text"
                value={aboutDraft.ctaSubtitle || ''}
                onChange={(e) => setAboutDraft({ ...aboutDraft, ctaSubtitle: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">CTA বাটন টেক্সট</label>
              <input
                type="text"
                value={aboutDraft.ctaButtonText || ''}
                onChange={(e) => setAboutDraft({ ...aboutDraft, ctaButtonText: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary py-2.5 px-7 text-sm">
            <Save size={16} /> সেভ করুন ও লাইভ আপডেট করুন
          </button>
        </form>
      )}

      {/* CONTACT EDITOR */}
      {activeTab === 'contact' && (
        <form onSubmit={handleSaveContact} className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4 shadow-xs">
          <p className="text-xs text-blue-700 bg-blue-50 border border-blue-200 p-3 rounded-xl font-medium">
            ফোন নম্বর, ইমেইল, WhatsApp ও ঠিকানা পরিবর্তন করতে বাম দিকের <strong>"স্টোর সেটিংস"</strong> ব্যবহার করুন — সেখান থেকে পরিবর্তন করলে হেডার, ফুটার ও যোগাযোগ পেজ একসাথে আপডেট হবে।
          </p>
          <div>
            <label className="block text-xs font-bold mb-1">পেজের শিরোনাম</label>
            <input
              type="text"
              value={contactDraft.title || ''}
              onChange={(e) => setContactDraft({ ...contactDraft, title: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">সাবটাইটেল</label>
            <input
              type="text"
              value={contactDraft.subtitle || ''}
              onChange={(e) => setContactDraft({ ...contactDraft, subtitle: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">ফর্মের শিরোনাম</label>
            <input
              type="text"
              value={contactDraft.formTitle || ''}
              onChange={(e) => setContactDraft({ ...contactDraft, formTitle: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <button type="submit" className="btn-primary py-2.5 px-7 text-sm">
            <Save size={16} /> সেভ করুন
          </button>
        </form>
      )}

      {/* POLICY PAGES EDITOR */}
      {['privacy', 'return', 'shipping', 'terms'].includes(activeTab) && (
        <form onSubmit={handleSavePolicy} className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5 shadow-xs">
          <div>
            <label className="block text-xs font-bold mb-1">নীতিমালার শিরোনাম *</label>
            <input
              type="text"
              required
              value={policyDraft?.title || ''}
              onChange={(e) => setPolicyDraft({ ...policyDraft, title: e.target.value })}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm font-bold"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-800">সেকশনসমূহ</label>
              <button
                type="button"
                onClick={() =>
                  setPolicyDraft({
                    ...policyDraft,
                    sections: [...(policyDraft.sections || []), { heading: 'নতুন ধারা', body: '' }],
                  })
                }
                className="text-xs font-bold text-[#e90707] hover:underline flex items-center gap-1"
              >
                <Plus size={14} /> নতুন সেকশন যোগ
              </button>
            </div>

            {(policyDraft?.sections || []).map((sec, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2 relative">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={sec.heading}
                    onChange={(e) => {
                      const next = [...policyDraft.sections];
                      next[idx] = { ...next[idx], heading: e.target.value };
                      setPolicyDraft({ ...policyDraft, sections: next });
                    }}
                    placeholder="সেকশন শিরোনাম"
                    className="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-bold bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = policyDraft.sections.filter((_, i) => i !== idx);
                      setPolicyDraft({ ...policyDraft, sections: next });
                    }}
                    className="p-1.5 text-red-600 hover:bg-red-100 rounded-lg"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={sec.body}
                  onChange={(e) => {
                    const next = [...policyDraft.sections];
                    next[idx] = { ...next[idx], body: e.target.value };
                    setPolicyDraft({ ...policyDraft, sections: next });
                  }}
                  placeholder="বিস্তারিত লেখা..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
                />
              </div>
            ))}
          </div>

          <button type="submit" className="btn-primary py-2.5 px-7 text-sm">
            <Save size={16} /> সেভ করুন ও লাইভ আপডেট করুন
          </button>
        </form>
      )}

      {/* CUSTOM PAGES MANAGER */}
      {activeTab === 'custom' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-gray-700">
              মোট কাস্টম পেজ: <strong>{customPages.length}টি</strong>
            </p>
            <button onClick={openAddCustom} className="btn-primary py-2 px-4 text-xs sm:text-sm">
              <Plus size={16} /> নতুন কাস্টম পেজ তৈরি করুন
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {customPages.map((pg) => (
              <div
                key={pg.id}
                className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-1.5">
                      <FileText size={16} className="text-[#e90707]" />
                      {pg.title}
                    </h3>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        pg.published ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {pg.published ? 'লাইভ' : 'ড্রাফট'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">URL: /page/{pg.slug}</p>
                  <p className="text-xs text-gray-600 line-clamp-2">{pg.content}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs">
                  <Link
                    to={`/page/${pg.slug}`}
                    target="_blank"
                    className="font-bold text-[#e90707] hover:underline flex items-center gap-1"
                  >
                    <ExternalLink size={13} /> ভিজিট করুন
                  </Link>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => openEditCustom(pg)}
                      className="px-2.5 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold flex items-center gap-1"
                    >
                      <Edit3 size={13} /> এডিট
                    </button>
                    <button
                      onClick={() => {
                        deleteCustomPage(pg.id);
                        showToast('কাস্টম পেজ ডিলিট করা হয়েছে');
                      }}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Custom Page Create/Edit Modal */}
      {customModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <form
            onSubmit={handleSaveCustom}
            className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-extrabold text-lg text-gray-900">
                {editingCustomId ? 'কাস্টম পেজ এডিট' : 'নতুন পেজ তৈরি করুন'}
              </h3>
              <button type="button" onClick={() => setCustomModalOpen(false)} className="p-1 text-gray-500">
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">পেজের শিরোনাম *</label>
                <input
                  type="text"
                  required
                  value={customForm.title}
                  onChange={(e) => setCustomForm({ ...customForm, title: e.target.value })}
                  placeholder="যেমন: পাইকারি অর্ডার"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">URL স্লাগ * (ইংরেজিতে)</label>
                <input
                  type="text"
                  required
                  value={customForm.slug}
                  onChange={(e) => setCustomForm({ ...customForm, slug: e.target.value })}
                  placeholder="wholesale"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">সাবটাইটেল (ঐচ্ছিক)</label>
              <input
                type="text"
                value={customForm.subtitle}
                onChange={(e) => setCustomForm({ ...customForm, subtitle: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">পেজের কনটেন্ট *</label>
              <textarea
                rows={5}
                required
                value={customForm.content}
                onChange={(e) => setCustomForm({ ...customForm, content: e.target.value })}
                placeholder="এখানে বিস্তারিত লিখুন..."
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">ফুটার মেনু পজিশন</label>
                <select
                  value={customForm.placement}
                  onChange={(e) => setCustomForm({ ...customForm, placement: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white"
                >
                  <option value="care">কাস্টমার কেয়ার কলাম</option>
                  <option value="info">তথ্য ও নীতিমালা কলাম</option>
                  <option value="none">ফুটারে দেখাবেন না</option>
                </select>
              </div>
              <div className="flex flex-col justify-end gap-2 pb-1">
                <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={customForm.showInHeader}
                    onChange={(e) => setCustomForm({ ...customForm, showInHeader: e.target.checked })}
                    className="accent-[#e90707]"
                  />
                  <span>হেডার মেনুতে দেখান</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={customForm.published}
                    onChange={(e) => setCustomForm({ ...customForm, published: e.target.checked })}
                    className="accent-[#e90707]"
                  />
                  <span>পাবলিশড (লাইভ করুন)</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCustomModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-bold"
              >
                বাতিল
              </button>
              <button type="submit" className="btn-primary py-2 px-6 text-sm">
                <Save size={15} /> সেভ ও পাবলিশ করুন
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

