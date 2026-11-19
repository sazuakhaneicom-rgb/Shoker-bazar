import { useState } from 'react';
import { Upload, Link as LinkIcon, X } from 'lucide-react';

export default function ImageUploadField({
  label = 'ছবি',
  value = '',
  onChange,
  placeholder = '/images/... অথবা ছবির লিংক দিন',
  previewAspect = 'aspect-square',
  previewHeight = 'w-20 h-20',
}) {
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');

    if (file.size > 2 * 1024 * 1024) {
      setError('ছবির সাইজ ২MB এর কম হতে হবে');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-gray-800">{label}</label>
      <div className="flex flex-col sm:flex-row gap-3 items-start">
        {value && (
          <div className={`relative ${previewHeight} ${previewAspect} rounded-xl overflow-hidden border border-gray-200 bg-gray-50 shrink-0`}>
            <img src={value} alt="Preview" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => onChange('')}
              className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-red-600"
              aria-label="Clear image"
            >
              <X size={12} />
            </button>
          </div>
        )}

        <div className="flex-1 w-full space-y-2">
          <div className="relative">
            <LinkIcon size={14} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              value={value?.startsWith('data:') ? '' : value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={value?.startsWith('data:') ? 'আপলোড করা ছবি সংযুক্ত আছে' : placeholder}
              className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-xl text-xs focus:border-[#e90707] outline-none bg-white"
            />
          </div>

          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-red-50 hover:text-[#e90707] text-gray-800 rounded-lg text-xs font-bold cursor-pointer transition">
            <Upload size={14} />
            <span>কম্পিউটার/ফোন থেকে ছবি আপলোড করুন</span>
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          </label>
          {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
        </div>
      </div>
    </div>
  );
}

