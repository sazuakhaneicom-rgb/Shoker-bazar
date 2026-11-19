import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ProductGrid from '../components/product/ProductGrid';
import { useStore } from '../context/StoreContext';

export default function CategoryPage() {
  const { slug } = useParams();
  const { products, categories } = useStore();
  const [sortBy, setSortBy] = useState('featured');

  const category = categories.find((c) => c.slug === slug);

  const categoryProducts = useMemo(() => {
    const list = products.filter((p) => p.category === slug);
    switch (sortBy) {
      case 'price-low':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...list].sort((a, b) => b.price - a.price);
      case 'popular':
        return [...list].sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
      default:
        return list;
    }
  }, [products, slug, sortBy]);

  return (
    <div className="container py-6 md:py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 mb-5">
        <Link to="/" className="hover:text-[#e90707]">হোম</Link>
        <ChevronRight size={14} />
        <Link to="/shop" className="hover:text-[#e90707]">শপ</Link>
        <ChevronRight size={14} />
        <span className="text-gray-900 font-medium bn">
          {category ? category.name : slug}
        </span>
      </nav>

      {/* Banner */}
      <div className="bg-gradient-to-r from-red-50 to-white border border-red-100 rounded-2xl p-6 mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 bn">
            {category ? category.name : 'ক্যাটাগরি'}
          </h1>
          <p className="text-sm text-gray-600 mt-1 bn">
            {category?.nameEn} • {categoryProducts.length}টি পণ্য রয়েছে
          </p>
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-full text-sm bg-white focus:border-[#e90707] outline-none self-start sm:self-auto"
        >
          <option value="featured">ডিফল্ট সর্ট</option>
          <option value="popular">সবচেয়ে জনপ্রিয়</option>
          <option value="price-low">দাম: কম থেকে বেশি</option>
          <option value="price-high">দাম: বেশি থেকে কম</option>
        </select>
      </div>

      <ProductGrid
        products={categoryProducts}
        emptyMessage="এই ক্যাটাগরিতে এখনো কোনো পণ্য নেই।"
      />
    </div>
  );
}

