import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import './globals.css';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });

  const localeMap: Record<string, string> = {
    'en-GB': 'en-GB',
    'pt-BR': 'pt-BR',
    'es': 'es',
    'de-CH': 'de-CH',
  };

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      locale: localeMap[locale] || 'en-GB',
      type: 'website',
      title: t('title'),
      description: t('description'),
    },
  };
}

export default function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const alternateUrls: Record<string, string> = {
    'en-GB': '/',
    'pt-BR': '/br/',
    'es': '/es/',
    'de-CH': '/de-ch/',
  };

  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="alternate" hrefLang="en-GB" href="/" />
        <link rel="alternate" hrefLang="pt-BR" href="/br/" />
        <link rel="alternate" hrefLang="es" href="/es/" />
        <link rel="alternate" hrefLang="de-CH" href="/de-ch/" />
        <link rel="alternate" hrefLang="x-default" href="/" />
      </head>
      <body>{children}</body>
    </html>
  );
}
