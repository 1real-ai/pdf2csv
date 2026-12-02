import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['en-GB', 'pt-BR', 'es', 'de-CH'],
  defaultLocale: 'en-GB',
  pathnames: {
    '/': '/',
    '/converter': {
      'en-GB': '/converter',
      'pt-BR': '/conversor',
      'es': '/convertidor',
      'de-CH': '/konverter',
    },
    '/pricing': {
      'en-GB': '/pricing',
      'pt-BR': '/precos',
      'es': '/precios',
      'de-CH': '/preise',
    },
  },
});

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
