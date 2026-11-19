import { PackageSearch } from 'lucide-react';
import ProductCard from './ProductCard';
import RevealOnScroll from '../ui/RevealOnScroll';

export default function ProductGrid({
  products,
  emptyMessage = 'কোনো পণ্য পাওয়া যায়নি।',
  withSidebar = false,
}) {
  if (!products || products.length === 0) {
    return (
      <div className="py-16 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
        <PackageSearch size={42} className="mx-auto text-gray-400 mb-3" />
        <p className="text-gray-600 font-medium bn">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={withSidebar ? 'product-grid-sidebar' : 'product-grid'}>
      {products.map((product, idx) => (
        <RevealOnScroll key={product.id} delay={(idx % 6) * 55}>
          <ProductCard product={product} />
        </RevealOnScroll>
      ))}
    </div>
  );
}
