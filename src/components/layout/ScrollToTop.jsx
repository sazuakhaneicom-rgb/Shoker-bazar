import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 350);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="hidden md:flex fixed bottom-6 right-[50px] z-30 w-11 h-11 rounded-full bg-[#e90707] hover:bg-[#c50606] text-white items-center justify-center shadow-md hover:-translate-y-0.5 transition-all"
    >
      <ArrowUp size={20} />
    </button>
  );
}

