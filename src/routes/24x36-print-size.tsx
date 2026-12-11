import { createFileRoute } from '@tanstack/react-router';

import { envConfigs } from '@/config';
import { socialMeta } from '@/lib/seo';
import { m } from '@/paraglide/messages.js';
import { getLocale, locales, localizeUrl } from '@/paraglide/runtime.js';
import { getPrint24Faq, PrintSize24x36Block } from '@/blocks/print-size-24x36';

export const Route = createFileRoute('/24x36-print-size')({
  loader: () => ({ locale: getLocale() }),
  head: ({ loaderData }) => {
    const locale = loaderData?.locale ?? 'en';
    const options = { locale };
    const urlFor = (locale: (typeof locales)[number]) =>
      localizeUrl(`${envConfigs.app_url}/24x36-print-size`, { locale }).href;
    const title = m['print24.meta_title']({}, options);
    const description = m['print24.meta_description']({}, options);
    const url = urlFor(locale);
    return {
      meta: [
        { title },
        { name: 'description', content: description },
        { name: 'robots', content: 'index,follow' },
        ...socialMeta({
          title,
          description,
          url,
          locale,
          image: '/imgs/og/24x36-print-size.png',
        }),
      ],
      links: [
        { rel: 'canonical', href: url },
        ...locales.map((loc) => ({
          rel: 'alternate',
          hrefLang: loc,
          href: urlFor(loc),
        })),
        { rel: 'alternate', hrefLang: 'x-default', href: urlFor('en') },
      ],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Article',
                '@id': `${url}#guide`,
                headline: title,
                description,
                inLanguage: locale,
                mainEntityOfPage: url,
                image: `${envConfigs.app_url}/imgs/og/24x36-print-size.png`,
                author: { '@type': 'Organization', name: envConfigs.app_name },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: m['print24.browse']({}, options),
                    item: localizeUrl(
                      `${envConfigs.app_url}/size-guide`,
                      options
                    ).href,
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: m['print24.breadcrumb']({}, options),
                    item: url,
                  },
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: getPrint24Faq(locale).map((item) => ({
                  '@type': 'Question',
                  name: item.question,
                  acceptedAnswer: { '@type': 'Answer', text: item.answer },
                })),
              },
            ],
          }).replace(/</g, '\\u003c'),
        },
      ],
    };
  },
  component: PrintSize24x36Block,
});
