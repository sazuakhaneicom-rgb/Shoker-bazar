import { useParams, Link } from 'react-router-dom';
import { ChevronRight, FileText } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CustomPage() {
  const { slug } = useParams();
  const { customPages } = useStore();

  const page = customPages.find((p) => p.slug === slug && p.published);

  if (!page) {
    return (
      <div className="container py-20 text-center space-y-4">
        <FileText size={48} className="mx-auto text-gray-400" />
        <h1 className="text-2xl font-extrabold text-gray-900">পেজটি খুঁজে পাওয়া যায়নি</h1>
        <Link to="/" className="btn-primary text-sm">
          হোমপেজে ফিরে যান
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-10 md:py-14 max-w-4xl mx-auto">
      <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-[#e90707]">হোম</Link>
        <ChevronRight size={14} />
        <span className="text-gray-900 font-semibold">{page.title}</span>
      </nav>

      <article className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 space-y-6 shadow-xs">
        <div className="space-y-2 pb-5 border-b border-gray-100">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
            {page.title}
          </h1>
          {page.subtitle && (
            <p className="text-base text-gray-600 font-medium">{page.subtitle}</p>
          )}
        </div>

        <div className="text-gray-700 leading-relaxed whitespace-pre-line text-base">
          {page.content}
        </div>
      </article>
    </div>
  );
}

