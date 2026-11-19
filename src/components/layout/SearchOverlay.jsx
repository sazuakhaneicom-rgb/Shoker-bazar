import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, TrendingUp } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { products, categories } = useStore();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.nameEn.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed)
      ).slice(0, 6)
    : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!trimmed) return;
    onClose();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col">
      {/* Top Search Header */}
      <div className="border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <form onSubmit={handleSubmit} className="flex-1 relative flex items-center">
          <Search size={18} className="absolute left-3.5 text-gray-400 pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="পণ্য খুঁজুন... (যেমন: পাঞ্জাবি, শাড়ি, ইয়ারবাড)"
            className="w-full pl-10 pr-10 py-2.5 bg-gray-100 rounded-full text-sm focus:bg-white focus:ring-2 focus:ring-[#e90707] border border-transparent focus:border-[#e90707] outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 text-gray-400 hover:text-gray-600 p-1"
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </form>
        <button
          onClick={onClose}
          className="text-sm font-semibold text-gray-600 hover:text-[#e90707] px-2 py-1"
        >
          বন্ধ করুন
        </button>
      </div>

      {/* Results / Suggestions */}
      <div className="flex-1 overflow-y-auto p-4 container">
        {trimmed ? (
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-gray-600">
                &ldquo;<span className="font-semibold text-gray-900">{query}</span>&rdquo; এর ফলাফল
              </p>
              {matches.length > 0 && (
                <button
                  onClick={handleSubmit}
                  className="text-xs font-semibold text-[#e90707] flex items-center gap-1"
                >
                  সব দেখুন <ArrowRight size={14} />
                </button>
              )}
            </div>

            {matches.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {matches.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-3 py-3 hover:bg-gray-50 rounded-lg px-2 transition"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-14 h-14 object-cover rounded-lg border border-gray-100 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-gray-900 truncate">{product.name}</h4>
                      <p className="text-xs text-gray-500">{product.nameEn}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-sm font-bold text-[#e90707]">৳{product.price}</span>
                        {product.originalPrice > product.price && (
                          <span className="text-xs text-gray-400 line-through">৳{product.originalPrice}</span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                কোনো পণ্য পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজুন।
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-1.5">
                <TrendingUp size={16} className="text-[#e90707]" />
                জনপ্রিয় ক্যাটাগরি
              </h3>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.slug}`}
                    onClick={onClose}
                    className="px-3.5 py-2 bg-gray-100 hover:bg-red-50 hover:text-[#e90707] rounded-full text-xs font-medium transition"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

