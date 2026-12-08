import type { Metadata } from "next";
import AosInit from "@/components/AosInit";
import { Inter } from "next/font/google";
import "../globals.css";

import Script from 'next/script';
import { GoogleAnalytics } from '@next/third-parties/google';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap', 
});

// Поддерживаемые языки
const locales = ['en', 'fr', 'es', 'ar', 'hi'];

// Генерация статических параметров для всех языков
export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const baseUrl = 'https://1xmobcash.net';

  const titles: Record<string, string> = {
    en: "1xMobCash | Official 1xBet Agent & Partner Program",
    fr: "1xMobCash | Programme Officiel d'Agent et Partenaire 1xBet",
    es: "1xMobCash | Programa Oficial de Agentes y Socios de 1xBet",
    ar: "1xMobCash | برنامج وكلاء وشركاء 1xBet الرسمي",
    hi: "1xMobCash | आधिकारिक 1xBet एजेंट और पार्टनर प्रोग्राम",
  };

  const descriptions: Record<string, string> = {
    en: "Join the 1xMobCash network. Earn high commissions as a 1xBet agent or affiliate partner. Global payments and 24/7 support.",
    fr: "Rejoignez le réseau 1xMobCash. Gagnez des commissions élevées en tant qu'agent ou partenaire 1xBet. Paiements mondiaux.",
    es: "Únete a la red 1xMobCash. Gana altas comisiones como agente o socio afiliado de 1xBet. Pagos globales.",
    ar: "انضم إلى شبكة 1xMobCash. اربح عمولات عالية كوكيل أو شريك تابع لـ 1xBet. مدفوعات عالمية.",
    hi: "1xMobCash नेटवर्क में शामिल हों। 1xBet एजेंट या पार्टनर के रूप में उच्च कमीशन कमाएं। ग्लोबल पेमेंट।",
  };

  const languages: Record<string, string> = {
    'x-default': `${baseUrl}/en`,
  };
  locales.forEach((locale) => {
    languages[locale] = `${baseUrl}/${locale}`;
  });

  const currentTitle = titles[lang] || titles['en'];
  const currentDesc = descriptions[lang] || descriptions['en'];

  const ogLocales: Record<string, string> = {
    en: 'en_US',
    fr: 'fr_FR',
    es: 'es_ES',
    ar: 'ar_SA',
    hi: 'hi_IN'
  };

  return {
    title: currentTitle,
    description: currentDesc,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: `${baseUrl}/${lang}`,
      languages: languages,
    },
    icons: {
      icon: '/icon.png',
      apple: '/apple-icon.png',
    },
    openGraph: {
      title: currentTitle,
      description: currentDesc,
      url: `${baseUrl}/${lang}`,
      siteName: '1xMobCash',
      images: [
        {
          url: `${baseUrl}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: '1xMobCash Global Partner Network',
        },
      ],
      locale: ogLocales[lang] || 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: currentTitle,
      description: currentDesc,
      images: [`${baseUrl}/og-image.jpg`],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  return (
    <html lang={lang} dir={dir} className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-[#070b14] text-slate-200`}>
        
        {/* === GOOGLE ANALYTICS === */}
        <Script 
          src="https://www.googletagmanager.com/gtag/js?id=G-P03ZKE622P" 
          strategy="afterInteractive" 
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-P03ZKE622P', { page_path: window.location.pathname });
          `}
        </Script>
        
        {children}
        <AosInit />

        {/* --- META PIXEL & EVENTS --- */}
        <Script
          id="fb-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f.fbq)f.fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '976929025327749');
              fbq('track', 'PageView');

              // Lead on success toast
              (function(){
                var TEXT = 'Success! We will contact you';
                var fired = false;

                function check(){
                  if (fired) return;
                  if (document.body && document.body.innerText.indexOf(TEXT) !== -1) {
                    fired = true;
                    fbq('track','Lead');
                  }
                }

                function start(){
                  check();
                  new MutationObserver(check).observe(document.body, {
                    childList: true, subtree: true, characterData: true
                  });
                }

                if (document.readyState === 'loading') {
                  document.addEventListener('DOMContentLoaded', start);
                } else {
                  start();
                }
              })();

              // MyManager click
              document.addEventListener('click', function(e){
                var a = e.target.closest('a');
                if (!a || !a.href) return;
                if (a.href.indexOf('my-manager.1xjobs.com') !== -1) {
                  fbq('trackCustom','MyManagerClick');
                }
              });
            `,
          }}
        />
        <noscript>
          <img 
            height="1" 
            width="1" 
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=976929025327749&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        {/* --- TAWK.TO LIVE CHAT --- */}
        <Script id="tawk-to" strategy="afterInteractive">
          {`
            var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
            (function(){
            var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
            s1.async=true;
            s1.src='https://embed.tawk.to/69ca329136b7e41c2bf1d3de/1jkutb2ih';
            s1.charset='UTF-8';
            s1.setAttribute('crossorigin','*');
            s0.parentNode.insertBefore(s1,s0);
            })();
          `}
        </Script>
        
      </body>
      
      {/* --- GOOGLE ANALYTICS --- */}
      <GoogleAnalytics gaId="G-P03ZKE622P" />
    </html>
  );
}