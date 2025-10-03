'use client';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import i18n from '@/i18n/i18n.client';
import { ChevronDown } from 'lucide-react';

type Locale = 'en' | 'kn';

export default function LangSelect() {
  const [lang, setLang] = useState<Locale>('en');
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const saved = (localStorage.getItem('lng') as Locale) || 'en';
    setLang(saved);
    i18n.changeLanguage(saved);
  }, []);

  const handleChange = (nextLang: Locale) => {
    setLang(nextLang);
    i18n.changeLanguage(nextLang);
    localStorage.setItem('lng', nextLang);

    // Optional: if you use /en or /kn routes
    const parts = pathname.split('/');
    if (parts[1] === 'en' || parts[1] === 'kn') parts[1] = nextLang;
    router.push(parts.join('/'));
  };

  return (
    <div className="relative inline-block border border-[#66BB6A] rounded-lg">
      <select
        value={lang}
        onChange={(e) => handleChange(e.target.value as Locale)}
        className="
          appearance-none 
          bg-[#66BB6A]/10 
          text-[#2E7D32] 
          font-semibold 
          rounded-lg 
          px-4 py-2 
          pr-10 
          shadow-sm 
          focus:outline-none 
          focus:ring-2 
          focus:ring-[#66BB6A]
          cursor-pointer
          transition
          hover:bg-[#66BB6A]/20
        "
      >
        <option value="en">English</option>
        <option value="kn">ಕನ್ನಡ</option>
      </select>

      {/* Custom dropdown arrow */}
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#2E7D32]">
       <ChevronDown/>
      </span>
    </div>
  );
}
