import { useSearchParams, Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import ProductGrid from '../components/product/ProductGrid';
import { useStore } from '../context/StoreContext';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { products } = useStore();

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.nameEn.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed)
      )
    : products;

  return (
    <div className="container py-8 md:py-10">
      <div className="mb-7 pb-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 flex items-center gap-2 bn">
            <Search size={22} className="text-[#e90707]" />
            {query ? (
              <span>&ldquo;{query}&rdquo; এর সার্চ ফলাফল</span>
            ) : (
              <span>সকল পণ্য</span>
            )}
          </h1>
          <p className="text-sm text-gray-500 mt-1 bn">
            {results.length}টি পণ্য পাওয়া গেছে
          </p>
        </div>

        <Link to="/shop" className="text-sm font-semibold text-[#e90707] hover:underline">
          সব পণ্য দেখুন →
        </Link>
      </div>

      <ProductGrid
        products={results}
        emptyMessage={`"${query}" নামে কোনো পণ্য পাওয়া যায়নি।`}
      />
    </div>
  );
}

