import { ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function FAQ() {
  const { faqs } = useStore();

  return (
    <div className="container py-10 md:py-14 max-w-3xl mx-auto">
      <div className="text-center space-y-2 mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900">সচরাচর জিজ্ঞাসা (FAQ)</h1>
        <p className="text-sm sm:text-base text-gray-600">
          অর্ডার, ডেলিভারি, পেমেন্ট ও রিটার্ন সম্পর্কিত সাধারণ প্রশ্ন ও উত্তর
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => (
          <details
            key={idx}
            className="group bg-white rounded-2xl border border-gray-200 open:border-[#e90707] transition"
            open={idx === 0}
          >
            <summary className="flex items-center justify-between p-5 font-bold text-gray-900 text-sm sm:text-base">
              <span>{faq.question}</span>
              <ChevronDown
                size={18}
                className="text-gray-400 group-open:rotate-180 group-open:text-[#e90707] transition-transform shrink-0 ml-2"
              />
            </summary>
            <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
