import { RotateCcw } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  minRating,
  onRatingChange,
  onReset,
}) {
  const { categories } = useStore();

  return (
    <div className="space-y-6 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-sm">
      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
        <h3 className="font-extrabold text-gray-900 text-lg">ফিল্টার</h3>
        <button
          onClick={onReset}
          className="text-xs font-bold text-[#e90707] hover:underline flex items-center gap-1"
        >
          <RotateCcw size={13} />
          <span>রিসেট</span>
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="text-[15px] font-bold text-gray-900 mb-3">ক্যাটাগরি</h4>
        <div className="space-y-1 max-h-72 overflow-y-auto pr-1">
          <label
            className={`flex items-center gap-2.5 text-sm cursor-pointer px-2.5 py-1.5 rounded-lg transition ${
              selectedCategory === 'all'
                ? 'bg-red-50 text-[#e90707] font-bold'
                : 'text-gray-700 font-medium hover:bg-gray-50 hover:text-[#e90707]'
            }`}
          >
            <input
              type="radio"
              name="category"
              checked={selectedCategory === 'all'}
              onChange={() => onCategoryChange('all')}
              className="accent-[#e90707]"
            />
            <span>সব ক্যাটাগরি</span>
          </label>
          {categories.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <label
                key={cat.id}
                className={`flex items-center justify-between text-sm cursor-pointer px-2.5 py-1.5 rounded-lg transition ${
                  active
                    ? 'bg-red-50 text-[#e90707] font-bold'
                    : 'text-gray-700 font-medium hover:bg-gray-50 hover:text-[#e90707]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="category"
                    checked={active}
                    onChange={() => onCategoryChange(cat.slug)}
                    className="accent-[#e90707]"
                  />
                  <span>{cat.name}</span>
                </span>
                <span className={`text-xs font-semibold ${active ? 'text-[#e90707]' : 'text-gray-500'}`}>
                  ({cat.productCount})
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Filter */}
      <div>
        <h4 className="text-[15px] font-bold text-gray-900 mb-3">দামের পরিসীমা (৳)</h4>
        <div className="grid grid-cols-2 gap-2 mb-3">
          <input
            type="number"
            min="0"
            placeholder="সর্বনিম্ন"
            value={priceRange.min}
            onChange={(e) => onPriceChange({ ...priceRange, min: e.target.value })}
            className="w-full px-3 py-2 text-sm font-medium border border-gray-300 rounded-xl focus:border-[#e90707] outline-none"
          />
          <input
            type="number"
            min="0"
            placeholder="সর্বোচ্চ"
            value={priceRange.max}
            onChange={(e) => onPriceChange({ ...priceRange, max: e.target.value })}
            className="w-full px-3 py-2 text-sm font-medium border border-gray-300 rounded-xl focus:border-[#e90707] outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: '৫০০ এর নিচে', min: '', max: '500' },
            { label: '৫০০ - ১৫০০', min: '500', max: '1500' },
            { label: '১৫০০+', min: '1500', max: '' },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onPriceChange({ min: preset.min, max: preset.max })}
              className="text-xs font-semibold px-3 py-1.5 bg-gray-100 text-gray-800 hover:bg-red-50 hover:text-[#e90707] rounded-full transition"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <h4 className="text-[15px] font-bold text-gray-900 mb-3">রেটিং</h4>
        <div className="space-y-1">
          {[4, 3, 2, 0].map((r) => {
            const active = minRating === r;
            return (
              <label
                key={r}
                className={`flex items-center gap-2.5 text-sm cursor-pointer px-2.5 py-1.5 rounded-lg transition ${
                  active
                    ? 'bg-red-50 text-[#e90707] font-bold'
                    : 'text-gray-700 font-medium hover:bg-gray-50 hover:text-[#e90707]'
                }`}
              >
                <input
                  type="radio"
                  name="rating"
                  checked={active}
                  onChange={() => onRatingChange(r)}
                  className="accent-[#e90707]"
                />
                <span>{r === 0 ? 'সব রেটিং' : `${r}★ এবং এর উপরে`}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
