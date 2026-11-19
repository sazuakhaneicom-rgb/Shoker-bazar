import { useParams, Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ProductGrid from '../components/product/ProductGrid';
import { useStore } from '../context/StoreContext';
import { collections } from '../data/demoData';

export default function CollectionPage() {
  const { slug } = useParams();
  const { products } = useStore();

  const collection = collections.find((c) => c.id === slug);
  const tag = collection ? collection.tag : slug;

  const collectionProducts = products.filter(
    (p) => p.tags?.includes(tag) || (slug === 'featured' && p.isFeatured)
  );

  return (
    <div className="container py-6 md:py-10">
      <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 mb-5">
        <Link to="/" className="hover:text-[#e90707]">হোম</Link>
        <ChevronRight size={14} />
        <span className="text-gray-900 font-medium bn">
          {collection ? collection.name : slug}
        </span>
      </nav>

      <div className="mb-7 pb-4 border-b border-gray-100">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 bn">
          {collection ? collection.name : 'কালেকশন'}
        </h1>
        <p className="text-sm text-gray-500 mt-1 bn">
          মোট {collectionProducts.length}টি পণ্য
        </p>
      </div>

      <ProductGrid products={collectionProducts} />
    </div>
  );
}

