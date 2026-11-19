import { useStore } from '../context/StoreContext';

export default function PolicyPage({ type = 'privacy' }) {
  const { settings, pages } = useStore();
  const policy = pages[type] || pages.privacy;

  return (
    <div className="container py-10 md:py-14 max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-10 space-y-6 shadow-xs">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 pb-4 border-b border-gray-100">
          {policy.title}
        </h1>

        <div className="space-y-6">
          {(policy.sections || []).map((sec, idx) => (
            <div key={idx} className="space-y-2">
              <h2 className="text-lg font-bold text-gray-900">{sec.heading}</h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed whitespace-pre-line">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-gray-100 text-xs text-gray-500">
          যেকোনো তথ্যের জন্য যোগাযোগ করুন: <strong>{settings.phone}</strong> অথবা{' '}
          <strong>{settings.email}</strong>
        </div>
      </div>
    </div>
  );
}
