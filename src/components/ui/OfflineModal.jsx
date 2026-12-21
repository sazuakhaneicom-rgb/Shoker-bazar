import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

export default function OfflineModal() {
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => {
      setIsOffline(false);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  if (!isOffline) return null;

  const handleRetry = async () => {
    setChecking(true);
    if (navigator.onLine) {
      setIsOffline(false);
      setChecking(false);
      return;
    }
    try {
      await fetch(window.location.href, { method: 'HEAD', cache: 'no-store' });
      setIsOffline(false);
    } catch {
      // Still offline; keep modal visible
    } finally {
      setChecking(false);
    }
  };

  const hostLabel =
    typeof window !== 'undefined' && window.location.hostname
      ? window.location.hostname
      : 'shokerbazars.blogspot.com';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="offline-title"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      style={{ backgroundColor: '#0b0718' }}
    >
      <div
        className="w-full max-w-[420px] rounded-3xl px-7 py-9 sm:px-10 sm:py-11 text-center flex flex-col items-center"
        style={{
          backgroundColor: '#130c29',
          border: '1px solid rgba(139, 92, 246, 0.28)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55)',
        }}
      >
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
          style={{ backgroundColor: 'rgba(139, 92, 246, 0.16)' }}
        >
          <WifiOff size={26} style={{ color: '#8b5cf6' }} />
        </div>

        <h2
          id="offline-title"
          className="text-2xl font-extrabold text-white tracking-tight mb-2.5 bn"
        >
          ইন্টারনেট নেই
        </h2>

        <p
          className="text-sm leading-relaxed mb-7 bn"
          style={{ color: '#a89ec9' }}
        >
          সংযোগ ফিরে এলে পেজটি আবার খুলবে।
        </p>

        <button
          type="button"
          onClick={handleRetry}
          disabled={checking}
          className="w-full py-3.5 px-6 rounded-full text-sm font-bold text-white transition active:scale-[0.98] cursor-pointer disabled:opacity-70 bn"
          style={{
            background: 'linear-gradient(90deg, #b87aff 0%, #9b4dff 100%)',
            boxShadow: '0 8px 28px rgba(155, 77, 255, 0.48)',
          }}
        >
          {checking ? 'চেক করা হচ্ছে...' : 'আবার চেষ্টা করুন'}
        </button>

        <p
          className="mt-5 text-xs font-medium tracking-wide"
          style={{ color: '#9c92bc' }}
        >
          {hostLabel}
        </p>
      </div>
    </div>
  );
}
