import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  page?: string;
}

export function SEO({ 
  title = "Hoska Dev - شركة تطوير برمجيات وتطبيقات في الجزائر | حلول تقنية متكاملة",
  description = "Hoska Dev شركة جزائرية رائدة في تطوير تطبيقات الويب والموبايل، تصميم المواقع، حلول الأعمال الرقمية، استشارات تقنية، تصميم UI/UX، استضافة وصيانة المواقع. خدمات برمجة احترافية في الجزائر بأفضل الأسعار.",
  keywords = "Hoska Dev, تطوير تطبيقات الجزائر, برمجة مواقع الجزائر, شركة برمجة جزائرية, تطوير ويب, تطوير موبايل, React, Node.js, تصميم UI UX, استضافة مواقع, حلول رقمية الجزائر, تطبيقات Android iOS, استشارات تقنية, ERP CRM, تحويل رقمي, Algerie web development, mobile app development Algeria, Hoska Dev Algeria",
  page = "home"
}: SEOProps) {
  
  useEffect(() => {
    // Update meta tags
    document.title = title;
    
    // Description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);
    
    // Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', keywords);
    
    // Author
    let metaAuthor = document.querySelector('meta[name="author"]');
    if (!metaAuthor) {
      metaAuthor = document.createElement('meta');
      metaAuthor.setAttribute('name', 'author');
      document.head.appendChild(metaAuthor);
    }
    metaAuthor.setAttribute('content', 'Hoska Dev - شركة تطوير البرمجيات في الجزائر');
    
    // Robots
    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', 'index, follow');
    
    // Language
    let metaLanguage = document.querySelector('meta[http-equiv="content-language"]');
    if (!metaLanguage) {
      metaLanguage = document.createElement('meta');
      metaLanguage.setAttribute('http-equiv', 'content-language');
      document.head.appendChild(metaLanguage);
    }
    metaLanguage.setAttribute('content', 'ar');
    
    // Open Graph
    const ogTags = [
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://hoskadev.com' },
      { property: 'og:site_name', content: 'Hoska Dev' },
      { property: 'og:locale', content: 'ar_DZ' },
    ];
    
    ogTags.forEach(tag => {
      let metaTag = document.querySelector(`meta[property="${tag.property}"]`);
      if (!metaTag) {
        metaTag = document.createElement('meta');
        metaTag.setAttribute('property', tag.property);
        document.head.appendChild(metaTag);
      }
      metaTag.setAttribute('content', tag.content);
    });
    
    // Twitter Card
    const twitterTags = [
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
    ];
    
    twitterTags.forEach(tag => {
      let metaTag = document.querySelector(`meta[name="${tag.name}"]`);
      if (!metaTag) {
        metaTag = document.createElement('meta');
        metaTag.setAttribute('name', tag.name);
        document.head.appendChild(metaTag);
      }
      metaTag.setAttribute('content', tag.content);
    });
    
    // Structured Data (JSON-LD)
    let scriptTag = document.querySelector('script[type="application/ld+json"]');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Hoska Dev",
      "url": "https://hoskadev.com",
      "logo": "https://hoskadev.com/logo.png",
      "description": "شركة Hoska Dev متخصصة في تطوير تطبيقات الويب والموبايل، تصميم المواقع، حلول الأعمال الرقمية والاستشارات التقنية في الجزائر",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "DZ",
        "addressLocality": "الجزائر"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+213774393983",
        "contactType": "Customer Service",
        "areaServed": "DZ",
        "availableLanguage": ["ar", "fr", "en"]
      },
      "sameAs": [
        "https://hoskadev.com",
        "https://www.linkedin.com/company/hoskadev",
        "https://twitter.com/hoskadev",
        "https://www.facebook.com/hoskadev"
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "127"
      },
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "DZD",
        "offers": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "تطوير تطبيقات الويب",
              "description": "خدمات تطوير مواقع وتطبيقات الويب باستخدام React و Next.js و Vue.js"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "تطوير تطبيقات الموبايل",
              "description": "تطوير تطبيقات Android و iOS باستخدام React Native و Flutter"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "حلول الأعمال الرقمية",
              "description": "أنظمة ERP و CRM وحلول أتمتة الأعمال"
            }
          }
        ]
      }
    };
    
    scriptTag.textContent = JSON.stringify(structuredData);
    
  }, [title, description, keywords]);
  
  return null;
}
