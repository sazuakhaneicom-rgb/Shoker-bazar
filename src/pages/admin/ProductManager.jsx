import { useState } from 'react';
import { Plus, Search, Trash2, Edit3, X, CheckCircle2, Save } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import ImageUploadField from '../../components/admin/ImageUploadField';

const TAG_OPTIONS = [
  { id: 'best-selling', label: 'বেস্ট সেলিং' },
  { id: 'todays-deal', label: 'আজকের ডিল' },
  { id: 'new-arrival', label: 'নতুন কালেকশন' },
  { id: 'featured', label: 'ফিচার্ড' },
];

export default function ProductManager() {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useStore();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState('');

  const [form, setForm] = useState({
    name: '',
    nameEn: '',
    category: categories[0]?.slug || 'mens-fashion',
    price: '',
    originalPrice: '',
    stock: '25',
    description: '',
    featuresText: '',
    image: '',
    tags: ['new-arrival'],
    variantType: '',
    variantLabel: '',
    variantOptionsText: '',
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const filtered = products.filter((p) => {
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q || p.name.toLowerCase().includes(q) || (p.nameEn || '').toLowerCase().includes(q);
    const matchCat = catFilter === 'all' || p.category === catFilter;
    return matchSearch && matchCat;
  });

  const openAddModal = () => {
    setEditingId(null);
    setForm({
      name: '',
      nameEn: '',
      category: categories[0]?.slug || 'mens-fashion',
      price: '',
      originalPrice: '',
      stock: '25',
      description: '',
      featuresText: '১০০% অরিজিনাল পণ্য, ক্যাশ অন ডেলিভারি',
      image: '',
      tags: ['new-arrival'],
      variantType: '',
      variantLabel: '',
      variantOptionsText: '',
    });
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingId(product.id);
    const firstVar = product.variants?.[0];
    setForm({
      name: product.name,
      nameEn: product.nameEn || '',
      category: product.category,
      price: String(product.price),
      originalPrice: String(product.originalPrice || product.price),
      stock: String(product.stock || 20),
      description: product.description || '',
      featuresText: (product.features || []).join(', '),
      image: product.images?.[0] || '',
      tags: product.tags || [],
      variantType: firstVar?.type || '',
      variantLabel: firstVar?.label || '',
      variantOptionsText: firstVar ? firstVar.options.map((o) => o.label).join(', ') : '',
    });
    setModalOpen(true);
  };

  const toggleTag = (tagId) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.includes(tagId)
        ? prev.tags.filter((t) => t !== tagId)
        : [...prev.tags, tagId],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const priceNum = Number(form.price);
    const origNum = Number(form.originalPrice) || priceNum;
    const discount = origNum > priceNum ? Math.round(((origNum - priceNum) / origNum) * 100) : 0;
    const slug =
      (form.nameEn || form.name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') || `product-${Date.now()}`;

    const imageUrl = form.image.trim() || '/images/products/p001.jpg';
    const features = form.featuresText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    let variants = [];
    if (form.variantLabel.trim() && form.variantOptionsText.trim()) {
      const opts = form.variantOptionsText
        .split(',')
        .map((o) => o.trim())
        .filter(Boolean)
        .map((label) => ({
          value: label.toLowerCase().replace(/\s+/g, '-'),
          label,
          stock: Number(form.stock) || 15,
        }));
      if (opts.length > 0) {
        variants = [
          {
            type: form.variantType.trim() || 'size',
            label: form.variantLabel.trim(),
            options: opts,
          },
        ];
      }
    }

    const payload = {
      name: form.name.trim(),
      nameEn: form.nameEn.trim() || form.name.trim(),
      slug,
      category: form.category,
      price: priceNum,
      originalPrice: origNum,
      discount,
      stock: Number(form.stock) || 10,
      description: form.description.trim() || 'মানসম্মত পণ্য।',
      features,
      images: [imageUrl],
      tags: form.tags,
      isFeatured: form.tags.includes('featured'),
      variants,
    };

    if (editingId) {
      updateProduct(editingId, payload);
      showToast('পণ্যটি সফলভাবে আপডেট হয়েছে!');
    } else {
      addProduct(payload);
      showToast('নতুন পণ্য সফলভাবে যোগ হয়েছে!');
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg font-bold text-sm flex items-center gap-2">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
            পণ্য ম্যানেজমেন্ট ({filtered.length})
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            নতুন পণ্য যোগ, ছবি আপলোড, দাম, স্টক ও সেকশন ট্যাগ নিয়ন্ত্রণ করুন
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="পণ্য খুঁজুন..."
              className="pl-9 pr-3 py-2 border border-gray-300 rounded-xl text-sm bg-white focus:border-[#e90707] outline-none"
            />
          </div>

          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white outline-none"
          >
            <option value="all">সব ক্যাটাগরি</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <button onClick={openAddModal} className="btn-primary py-2 px-4 text-xs sm:text-sm">
            <Plus size={16} />
            <span>নতুন পণ্য যোগ করুন</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-bold">
              <tr>
                <th className="px-5 py-3.5">পণ্য</th>
                <th className="px-5 py-3.5">ক্যাটাগরি</th>
                <th className="px-5 py-3.5">দাম</th>
                <th className="px-5 py-3.5">স্টক</th>
                <th className="px-5 py-3.5">ট্যাগসমূহ</th>
                <th className="px-5 py-3.5 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3.5 flex items-center gap-3">
                    <img
                      src={p.images?.[0]}
                      alt={p.name}
                      className="w-12 h-12 rounded-xl object-cover border border-gray-100 shrink-0"
                    />
                    <div>
                      <p className="font-bold text-gray-900">{p.name}</p>
                      <p className="text-xs text-gray-400">{p.nameEn}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-xs font-semibold text-gray-600">{p.category}</td>
                  <td className="px-5 py-3.5">
                    <span className="font-extrabold text-[#e90707]">৳{p.price}</span>
                    {p.originalPrice > p.price && (
                      <span className="block text-xs text-gray-400 line-through">
                        ৳{p.originalPrice}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        Number(p.stock) <= 25
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {p.stock}টি
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex flex-wrap gap-1">
                      {(p.tags || []).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-[11px] font-semibold"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right space-x-1.5 whitespace-nowrap">
                    <button
                      onClick={() => openEditModal(p)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-blue-700 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-bold transition"
                    >
                      <Edit3 size={14} /> এডিট
                    </button>
                    <button
                      onClick={() => {
                        deleteProduct(p.id);
                        showToast('পণ্যটি ডিলিট করা হয়েছে');
                      }}
                      className="inline-flex p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
                      aria-label="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-extrabold text-lg text-gray-900">
                {editingId ? 'পণ্য সম্পাদনা করুন' : 'নতুন পণ্য যোগ করুন'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-gray-500">
                <X size={20} />
              </button>
            </div>

            <ImageUploadField
              label="পণ্যের ছবি *"
              value={form.image}
              onChange={(val) => setForm({ ...form, image: val })}
              placeholder="/images/products/p001.jpg অথবা ছবির URL দিন"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">পণ্যের নাম (বাংলা) *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-[#e90707]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">পণ্যের নাম (English)</label>
                <input
                  type="text"
                  value={form.nameEn}
                  onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-[#e90707]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-bold mb-1">ক্যাটাগরি</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white outline-none"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">বিক্রয় মূল্য (৳) *</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-[#e90707]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">পূর্বের মূল্য (৳)</label>
                <input
                  type="number"
                  min="0"
                  value={form.originalPrice}
                  onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-[#e90707]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">স্টক পরিমাণ</label>
                <input
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none"
                />
              </div>
            </div>

            {/* Section Tags */}
            <div>
              <label className="block text-xs font-bold mb-1.5">হোমপেজ সেকশন নির্বাচন</label>
              <div className="flex flex-wrap gap-2">
                {TAG_OPTIONS.map((tag) => {
                  const checked = form.tags.includes(tag.id);
                  return (
                    <label
                      key={tag.id}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer border transition ${
                        checked
                          ? 'bg-red-50 border-[#e90707] text-[#e90707]'
                          : 'bg-gray-50 border-gray-200 text-gray-700'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleTag(tag.id)}
                        className="accent-[#e90707]"
                      />
                      <span>{tag.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Optional Variant */}
            <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
              <p className="text-xs font-bold text-gray-800">ভ্যারিয়েন্ট (সাইজ / রঙ — ঐচ্ছিক)</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  value={form.variantLabel}
                  onChange={(e) => setForm({ ...form, variantLabel: e.target.value })}
                  placeholder="যেমন: সাইজ"
                  className="px-3 py-2 border border-gray-300 rounded-xl text-xs bg-white"
                />
                <input
                  type="text"
                  value={form.variantOptionsText}
                  onChange={(e) => setForm({ ...form, variantOptionsText: e.target.value })}
                  placeholder="অপশন (কমা দিয়ে): M, L, XL"
                  className="sm:col-span-2 px-3 py-2 border border-gray-300 rounded-xl text-xs bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">মূল বৈশিষ্ট্য (কমা দিয়ে আলাদা)</label>
              <input
                type="text"
                value={form.featuresText}
                onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
                placeholder="১০০% কটন, ওয়াশেবল"
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">বিবরণ</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-bold"
              >
                বাতিল
              </button>
              <button type="submit" className="btn-primary py-2 px-6 text-sm">
                <Save size={15} /> সেভ করুন
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
