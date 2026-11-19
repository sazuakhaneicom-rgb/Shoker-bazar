import { useState } from 'react';
import { Plus, Edit3, Trash2, X, CheckCircle2, Save } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import ImageUploadField from '../../components/admin/ImageUploadField';

export default function CategoryManager() {
  const { categories, products, addCategory, updateCategory, deleteCategory } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState('');

  const [form, setForm] = useState({
    name: '',
    nameEn: '',
    slug: '',
    image: '',
    productCount: '0',
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const openAdd = () => {
    setEditingId(null);
    setForm({ name: '', nameEn: '', slug: '', image: '', productCount: '0' });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditingId(cat.id);
    setForm({
      name: cat.name,
      nameEn: cat.nameEn || '',
      slug: cat.slug,
      image: cat.image || '',
      productCount: String(cat.productCount || 0),
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const slug =
      form.slug.trim() ||
      form.nameEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') ||
      `cat-${Date.now()}`;

    const payload = {
      name: form.name.trim(),
      nameEn: form.nameEn.trim() || form.name.trim(),
      slug,
      image: form.image.trim() || '/images/categories/mens-fashion.jpg',
      productCount: Number(form.productCount) || 0,
    };

    if (editingId) {
      updateCategory(editingId, payload);
      showToast('ক্যাটাগরি আপডেট হয়েছে!');
    } else {
      addCategory(payload);
      showToast('নতুন ক্যাটাগরি যোগ হয়েছে!');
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

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
            ক্যাটাগরি ম্যানেজার ({categories.length})
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            নতুন ক্যাটাগরি যোগ, ছবি পরিবর্তন ও নাম সম্পাদনা করুন
          </p>
        </div>

        <button onClick={openAdd} className="btn-primary py-2 px-4 text-xs sm:text-sm self-start">
          <Plus size={16} /> নতুন ক্যাটাগরি
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.map((cat) => {
          const liveCount = products.filter((p) => p.category === cat.slug).length;
          return (
            <div
              key={cat.id}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs flex flex-col"
            >
              <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-extrabold text-gray-900 text-base">{cat.name}</h3>
                  <p className="text-xs text-gray-500">
                    {cat.nameEn} • /{cat.slug}
                  </p>
                  <p className="text-xs font-bold text-[#e90707] mt-1">
                    লাইভ পণ্য: {liveCount}টি (প্রদর্শিত: {cat.productCount})
                  </p>
                </div>
                <div className="flex gap-2 pt-2 border-t border-gray-100">
                  <button
                    onClick={() => openEdit(cat)}
                    className="flex-1 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white text-xs font-bold flex items-center justify-center gap-1 transition"
                  >
                    <Edit3 size={13} /> এডিট
                  </button>
                  <button
                    onClick={() => {
                      deleteCategory(cat.id);
                      showToast('ক্যাটাগরি মুছে ফেলা হয়েছে');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white text-xs font-bold transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-extrabold text-lg text-gray-900">
                {editingId ? 'ক্যাটাগরি এডিট করুন' : 'নতুন ক্যাটাগরি যোগ করুন'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-gray-500">
                <X size={20} />
              </button>
            </div>

            <ImageUploadField
              label="ক্যাটাগরি ছবি"
              value={form.image}
              onChange={(val) => setForm({ ...form, image: val })}
              placeholder="/images/categories/mens-fashion.jpg"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">নাম (বাংলা) *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">নাম (English) *</label>
                <input
                  type="text"
                  required
                  value={form.nameEn}
                  onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">URL স্লাগ</label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="mens-fashion"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">প্রদর্শিত পণ্য সংখ্যা</label>
                <input
                  type="number"
                  value={form.productCount}
                  onChange={(e) => setForm({ ...form, productCount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>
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

