import { MetadataRoute } from 'next';
import { dictionaries } from '@/lib/dictionaries';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://1xmobcash.net';
  const languages = ['en', 'fr', 'es', 'ar', 'hi'];
  const sitemapEntries: MetadataRoute.Sitemap = [];

  languages.forEach((lang) => {
    const langKey = lang as keyof typeof dictionaries;
    const t = dictionaries[langKey];

    // 1. Главная страница (Сохранено)
    sitemapEntries.push({
      url: `${baseUrl}/${lang}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0, 
      // Оптимизировано: Добавлена мультиязычная карта alternates для Google
      alternates: {
        languages: Object.fromEntries(languages.map(l => [l, `${baseUrl}/${l}`]))
      }
    });

    // 2. Страница агентов (Оптимизировано: Добавлен пропущенный целевой раздел)
    sitemapEntries.push({
      url: `${baseUrl}/${lang}/agent`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: Object.fromEntries(languages.map(l => [l, `${baseUrl}/${l}/agent`]))
      }
    });

    // 3. Страница партнеров (Оптимизировано: Добавлен пропущенный целевой раздел)
    sitemapEntries.push({
      url: `${baseUrl}/${lang}/partner`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: Object.fromEntries(languages.map(l => [l, `${baseUrl}/${l}/partner`]))
      }
    });

    // 4. Страница промо-материалов (Оптимизировано: Добавлен пропущенный целевой раздел)
    sitemapEntries.push({
      url: `${baseUrl}/${lang}/promo`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: Object.fromEntries(languages.map(l => [l, `${baseUrl}/${l}/promo`]))
      }
    });

    // 5. Главная страница блога (Сохранено)
    sitemapEntries.push({
      url: `${baseUrl}/${lang}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: Object.fromEntries(languages.map(l => [l, `${baseUrl}/${l}/blog`]))
      }
    });

    // 6. Статьи блога (Сохранено)
    if (t && t.articles) {
      Object.keys(t.articles).forEach((slug) => {
        sitemapEntries.push({
          url: `${baseUrl}/${lang}/blog/${slug}`,
          lastModified: new Date(),
          changeFrequency: 'monthly',
          priority: 0.6,
          alternates: {
            languages: Object.fromEntries(
              languages
                .filter(l => dictionaries[l as keyof typeof dictionaries]?.articles?.[slug as keyof typeof dictionaries['en']['articles']])
                .map(l => [l, `${baseUrl}/${l}/blog/${slug}`])
            )
          }
        });
      });
    }
  });

  return sitemapEntries;
}