import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function Home() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">PDF2CSV</h1>
          <ul className="hidden md:flex gap-8 text-slate-300">
            <li><Link href="/" className="hover:text-white">{t('nav.home')}</Link></li>
            <li><Link href="/converter" className="hover:text-white">{t('nav.converter')}</Link></li>
            <li><Link href="/pricing" className="hover:text-white">{t('nav.pricing')}</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-24 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
          {t('hero.title')}
        </h2>
        <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
          {t('hero.subtitle')}
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/converter"
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
          >
            {t('hero.cta')}
          </Link>
          <a
            href="https://wa.me/5571987654321?text=Quero%20usar%20o%20PDF2CSV"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
          >
            {t('cta.whatsapp')}
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-800 p-8 rounded-lg border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-3">{t('features.fast')}</h3>
            <p className="text-slate-400">{t('features.fastDesc')}</p>
          </div>
          <div className="bg-slate-800 p-8 rounded-lg border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-3">{t('features.accurate')}</h3>
            <p className="text-slate-400">{t('features.accurateDesc')}</p>
          </div>
          <div className="bg-slate-800 p-8 rounded-lg border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-3">{t('features.easy')}</h3>
            <p className="text-slate-400">{t('features.easyDesc')}</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-6xl mx-auto px-4 py-24 text-center">
        <h2 className="text-4xl font-bold text-white mb-12">{t('nav.pricing')}</h2>
        <div className="bg-slate-800 p-12 rounded-lg border border-slate-700 max-w-md mx-auto">
          <p className="text-4xl font-bold text-blue-400 mb-6">{t('pricing.monthly')}</p>
          <p className="text-slate-400 mb-8">Convert unlimited PDFs • Fast processing • 24/7 support</p>
          <button className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition">
            {t('pricing.lifetime')}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900 mt-24">
        <div className="max-w-6xl mx-auto px-4 py-12 text-center text-slate-400">
          <p>&copy; 2026 PDF2CSV. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
