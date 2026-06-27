import { useState, useEffect } from 'react';
import { Sun, Moon, Phone, TrendingUp, TrendingDown, Minus } from 'lucide-react';

// --- Types ---
type Language = 'en' | 'ha';
type Theme = 'light' | 'dark';

// --- Translations ---
const translations = {
  en: {
    title: "Zaria Market Pulse",
    switchLanguage: "Switch Language / Canza Harshe",
    theme: "Theme / Yanayi",
    light: "Light",
    dark: "Dark",
    markets: {
      sabonGari: "Sabon Gari Market",
      samaru: "Samaru Market",
    },
    commodities: {
      maize: "Maize",
      rice: "Rice",
      beans: "Beans",
      yam: "Yam",
      fuel: "Fuel",
    },
    trend: {
      up: "Up",
      down: "Down",
      steady: "Steady",
    },
    traderDirectory: "Trader Directory",
    contactTrader: "Contact Trader",
    marketLocation: "Market",
    specialization: "Commodity",
    priceUnit: "₦/Unit",
  },
  ha: {
    title: "Bugun Zuciyar Kasuwar Zaria",
    switchLanguage: "Switch Language / Canza Harshe",
    theme: "Theme / Yanayi",
    light: "Fari",
    dark: "Baki",
    markets: {
      sabonGari: "Kasuwar Sabon Gari",
      samaru: "Kasuwar Samaru",
    },
    commodities: {
      maize: "Masara",
      rice: "Shinkafa",
      beans: "Wake",
      yam: "Doya",
      fuel: "Man Fetur",
    },
    trend: {
      up: "Sama",
      down: "Kasa",
      steady: "Daidai",
    },
    traderDirectory: "Jerin Yan Kasuwa",
    contactTrader: "Tuntubi Dan Kasuwa",
    marketLocation: "Kasuwa",
    specialization: "Abin Sayarwa",
    priceUnit: "₦/Guda",
  }
};

// --- Mock Data ---
const commodities = [
  { id: 'maize', nameKey: 'maize', sabonGari: 850, samaru: 820, trend: 'up' },
  { id: 'rice', nameKey: 'rice', sabonGari: 1200, samaru: 1250, trend: 'down' },
  { id: 'beans', nameKey: 'beans', sabonGari: 900, samaru: 900, trend: 'steady' },
  { id: 'yam', nameKey: 'yam', sabonGari: 1500, samaru: 1400, trend: 'up' },
  { id: 'fuel', nameKey: 'fuel', sabonGari: 650, samaru: 660, trend: 'up' },
];

const traders = [
  { id: 1, name: "Musa Ibrahim", market: "sabonGari", commodity: "maize", phone: "+2348012345678" },
  { id: 2, name: "Amina Yusuf", market: "samaru", commodity: "rice", phone: "+2348087654321" },
  { id: 3, name: "Bello Hassan", market: "sabonGari", commodity: "beans", phone: "+2348011223344" },
  { id: 4, name: "Zainab Aliyu", market: "samaru", commodity: "yam", phone: "+2348055667788" },
  { id: 5, name: "Garba Sani", market: "sabonGari", commodity: "fuel", phone: "+2348099887766" },
];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('zmp-lang');
    return (saved as Language) || 'en';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('zmp-theme');
    return (saved as Theme) || 'light';
  });

  useEffect(() => {
    localStorage.setItem('zmp-lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('zmp-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-foreground selection:text-background">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-background border-b-4 border-foreground p-2 flex flex-col gap-2">
        <div className="flex justify-between items-center px-2">
          <h1 className="text-xl font-bold uppercase tracking-tighter leading-none">
            {t.title}
          </h1>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          {/* Language Toggle */}
          <button
            onClick={() => setLang(l => l === 'en' ? 'ha' : 'en')}
            className="flex flex-col items-center justify-center border-2 border-foreground min-h-[48px] p-1 active:bg-foreground active:text-background transition-colors"
            aria-label={t.switchLanguage}
          >
            <span className="text-[10px] font-bold uppercase leading-none mb-1">
              {t.switchLanguage}
            </span>
            <span className="font-bold text-sm uppercase">
              {lang === 'en' ? 'English' : 'Hausa'}
            </span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
            className="flex flex-col items-center justify-center border-2 border-foreground min-h-[48px] p-1 active:bg-foreground active:text-background transition-colors"
            aria-label={t.theme}
          >
            <span className="text-[10px] font-bold uppercase leading-none mb-1">
              {t.theme}
            </span>
            <div className="flex items-center gap-2">
              {theme === 'light' ? <Sun size={16} strokeWidth={3} /> : <Moon size={16} strokeWidth={3} />}
              <span className="font-bold text-sm uppercase">
                {theme === 'light' ? t.light : t.dark}
              </span>
            </div>
          </button>
        </div>
      </header>

      <main className="p-4 space-y-8 max-w-md mx-auto">
        {/* Price Tracking Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-black uppercase border-b-2 border-foreground inline-block">
            Market Pulse
          </h2>
          
          <div className="space-y-4">
            {commodities.map((item) => (
              <div key={item.id} className="border-4 border-foreground p-4 bg-background">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-black uppercase leading-none">
                    {t.commodities[item.nameKey as keyof typeof t.commodities]}
                  </h3>
                  <div className={`flex items-center gap-1 font-black uppercase text-sm ${
                    item.trend === 'up' ? 'text-destructive' : 
                    item.trend === 'down' ? 'text-success' : ''
                  }`}>
                    {item.trend === 'up' && <TrendingUp size={20} strokeWidth={3} />}
                    {item.trend === 'down' && <TrendingDown size={20} strokeWidth={3} />}
                    {item.trend === 'steady' && <Minus size={20} strokeWidth={3} />}
                    <span>{t.trend[item.trend as keyof typeof t.trend]}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="border-2 border-foreground p-2 text-center">
                    <p className="text-[10px] font-bold uppercase mb-1">{t.markets.sabonGari}</p>
                    <p className="text-xl font-black">{item.sabonGari} <span className="text-xs">{t.priceUnit}</span></p>
                  </div>
                  <div className="border-2 border-foreground p-2 text-center">
                    <p className="text-[10px] font-bold uppercase mb-1">{t.markets.samaru}</p>
                    <p className="text-xl font-black">{item.samaru} <span className="text-xs">{t.priceUnit}</span></p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trader Directory Section */}
        <section className="space-y-4 pb-8">
          <h2 className="text-2xl font-black uppercase border-b-2 border-foreground inline-block">
            {t.traderDirectory}
          </h2>

          <div className="space-y-4">
            {traders.map((trader) => (
              <div key={trader.id} className="border-4 border-foreground p-4">
                <div className="mb-4">
                  <h3 className="text-xl font-black uppercase">{trader.name}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-xs font-bold uppercase opacity-80">
                    <p>
                      {t.marketLocation}: {t.markets[trader.market as keyof typeof t.markets]}
                    </p>
                    <p>
                      {t.specialization}: {t.commodities[trader.commodity as keyof typeof t.commodities]}
                    </p>
                  </div>
                </div>

                <a
                  href={`tel:${trader.phone}`}
                  className="flex items-center justify-center gap-3 bg-foreground text-background font-black py-4 px-6 min-h-[56px] w-full uppercase transition-transform active:scale-95"
                >
                  <Phone size={24} fill="currentColor" strokeWidth={0} />
                  <span>{t.contactTrader}</span>
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Ultra-lightweight note */}
      <footer className="p-8 text-center border-t-2 border-foreground">
        <p className="text-[10px] font-bold uppercase opacity-60">
          Zaria Market Pulse • Optimized for 2G/3G • {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
