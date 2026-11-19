import { useState, useMemo } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import FilterSidebar from '../components/product/FilterSidebar';
import ProductGrid from '../components/product/ProductGrid';
import { useStore } from '../context/StoreContext';

export default function Shop() {
  const { products } = useStore();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const resetFilters = () => {
    setSelectedCategory('all');
    setPriceRange({ min: '', max: '' });
    setMinRating(0);
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (priceRange.min !== '') {
      list = list.filter((p) => p.price >= Number(priceRange.min));
    }
    if (priceRange.max !== '') {
      list = list.filter((p) => p.price <= Number(priceRange.max));
    }
    if (minRating > 0) {
      list = list.filter((p) => p.rating >= minRating);
    }

    switch (sortBy) {
      case 'price-low':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        list.sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
        break;
      default:
        break;
    }

    return list;
  }, [products, selectedCategory, priceRange, minRating, sortBy]);

  return (
    <div className="container py-6 md:py-10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-gray-200">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">সব পণ্য</h1>
          <p className="text-sm font-medium text-gray-600 mt-0.5">
            মোট <strong className="text-[#e90707] font-bold">{filteredProducts.length}টি</strong> পণ্য পাওয়া গেছে
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full text-sm font-bold text-gray-800 hover:border-[#e90707] hover:text-[#e90707]"
          >
            <SlidersHorizontal size={16} />
            <span>ফিল্টার</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-full text-sm font-semibold text-gray-800 bg-white focus:border-[#e90707] outline-none"
          >
            <option value="featured">ডিফল্ট সর্ট</option>
            <option value="popular">সবচেয়ে জনপ্রিয়</option>
            <option value="price-low">দাম: কম থেকে বেশি</option>
            <option value="price-high">দাম: বেশি থেকে কম</option>
            <option value="rating">সর্বোচ্চ রেটিং</option>
          </select>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex gap-6 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-72 xl:w-80 shrink-0 sticky top-28">
          <FilterSidebar
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            priceRange={priceRange}
            onPriceChange={setPriceRange}
            minRating={minRating}
            onRatingChange={setMinRating}
            onReset={resetFilters}
          />
        </aside>

        {/* Product Grid */}
        <div className="flex-1 min-w-0">
          <ProductGrid products={filteredProducts} withSidebar />
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white h-full z-10 overflow-y-auto p-4">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <h2 className="font-bold text-lg bn">ফিল্টার</h2>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1.5 rounded-full hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>
            <FilterSidebar
              selectedCategory={selectedCategory}
              onCategoryChange={(cat) => {
                setSelectedCategory(cat);
                setMobileFilterOpen(false);
              }}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
              minRating={minRating}
              onRatingChange={setMinRating}
              onReset={resetFilters}
            />
          </div>
        </div>
      )}
    </div>
  );
}

