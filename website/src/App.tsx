import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { PdfCompressor } from './components/PdfCompressor';
import { PdfToImages } from './components/PdfToImages';
import { ImagesToPdf } from './components/ImagesToPdf';
import { ImageCompressor } from './components/ImageCompressor';
import { Separator } from './components/ui/separator';
import { Footer } from './components/Footer';
import { SEO } from './components/SEO';
import { AboutSection } from './components/AboutSection';
import { WebDevelopment } from './components/services/WebDevelopment';
import { MobileDevelopment } from './components/services/MobileDevelopment';
import { BusinessSolutions } from './components/services/BusinessSolutions';
import { TechConsulting } from './components/services/TechConsulting';
import { UIDesign } from './components/services/UIDesign';
import { HostingMaintenance } from './components/services/HostingMaintenance';
import { BackToTop } from './components/BackToTop';
import { Statistics } from './components/Statistics';

export interface ImageFile {
  id: string;
  file: File;
  preview: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');

  // التمرير لأعلى الصفحة عند تغيير الصفحة
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Routing logic
  const renderPage = () => {
    switch (currentPage) {
      case 'web-development':
        return (
          <>
            <SEO 
              title="تطوير تطبيقات الويب - Hoska Dev | شركة برمجة مواقع في الجزائر"
              description="Hoska Dev تقدم خدمات تطوير تطبيقات الويب الاحترافية في الجزائر باستخدام React, Next.js, Vue.js. تصميم وبرمجة مواقع تجارية، متاجر إلكترونية ومنصات رقمية متقدمة."
              keywords="تطوير ويب الجزائر, برمجة مواقع, React الجزائر, Next.js, شركة تطوير ويب جزائرية, Hoska Dev, web development Algeria"
              page="web-development"
            />
            <WebDevelopment onNavigate={setCurrentPage} />
          </>
        );
      case 'mobile-development':
        return (
          <>
            <SEO 
              title="تطوير تطبيقات الموبايل - Hoska Dev | تطبيقات Android و iOS في الجزائر"
              description="تطوير تطبيقات موبايل احترافية لنظامي iOS و Android في الجزائر. Hoska Dev متخصصة في React Native, Flutter وتطوير التطبيقات متعددة المنصات."
              keywords="تطوير تطبيقات موبايل الجزائر, React Native, Flutter, تطبيقات Android الجزائر, تطبيقات iOS, Hoska Dev, mobile app development Algeria"
              page="mobile-development"
            />
            <MobileDevelopment onNavigate={setCurrentPage} />
          </>
        );
      case 'business-solutions':
        return (
          <>
            <SEO 
              title="حلول الأعمال الرقمية - Hoska Dev | ERP, CRM والتحول الرقمي في الجزائر"
              description="Hoska Dev تقدم حلول الأعمال الرقمية المتكاملة في الجزائر: أنظمة ERP, CRM, إدارة المخزون، أتمتة العمليات والتحول الرقمي للشركات."
              keywords="ERP الجزائر, CRM, حلول أعمال رقمية, التحول الرقمي الجزائر, أتمتة الأعمال, Hoska Dev, business solutions Algeria"
              page="business-solutions"
            />
            <BusinessSolutions onNavigate={setCurrentPage} />
          </>
        );
      case 'tech-consulting':
        return (
          <>
            <SEO 
              title="استشارات تقنية - Hoska Dev | استشارات تكنولوجيا المعلومات في الجزائر"
              description="استشارات تقنية متخصصة في التحول الرقمي، اختيار التقنيات، مراجعة البنية التقنية وإدارة المشاريع. Hoska Dev خبراء تكنولوجيا المعلومات في الجزائر."
              keywords="استشارات تقنية الجزائر, استشارات IT, التحول الرقمي, إدارة مشاريع تقنية, Hoska Dev, tech consulting Algeria"
              page="tech-consulting"
            />
            <TechConsulting onNavigate={setCurrentPage} />
          </>
        );
      case 'ui-design':
        return (
          <>
            <SEO 
              title="تصميم واجهات المستخدم UI/UX - Hoska Dev | تصميم تطبيقات ومواقع في الجزائر"
              description="تصميم واجهات مستخدم UI/UX احترافية للمواقع والتطبيقات. Hoska Dev متخصصة في Figma, Adobe XD وتصميم تجربة المستخدم في الجزائر."
              keywords="تصميم UI UX الجزائر, تصميم واجهات, Figma, تصميم تطبيقات, تصميم مواقع, Hoska Dev, UI UX design Algeria"
              page="ui-design"
            />
            <UIDesign onNavigate={setCurrentPage} />
          </>
        );
      case 'hosting-maintenance':
        return (
          <>
            <SEO 
              title="استضافة وصيانة المواقع - Hoska Dev | استضافة سحابية وصيانة دورية في الجزائر"
              description="خدمات استضافة المواقع والتطبيقات على AWS, Azure وGoogle Cloud. صيانة دورية، نسخ احتياطي، مراقبة 24/7 ودعم فني مستمر في الجزائر."
              keywords="استضافة مواقع الجزائر, استضافة سحابية, صيانة مواقع, AWS الجزائر, Hoska Dev, web hosting Algeria"
              page="hosting-maintenance"
            />
            <HostingMaintenance onNavigate={setCurrentPage} />
          </>
        );
      default:
        return (
          <>
            <SEO 
              title="Hoska Dev - أدوات معالجة PDF والصور مجاناً | شركة تطوير برمجيات في الجزائر"
              description="أدوات مجانية لضغط وتحويل ملفات PDF والصور أونلاين بدون تحميل. Hoska Dev شركة جزائرية متخصصة في تطوير الويب، الموبايل، التصميم والحلول الرقمية."
              keywords="ضغط PDF, تحويل صور إلى PDF, ضغط صور, Hoska Dev الجزائر, معالجة PDF مجاناً, أدوات PDF أونلاين, شركة برمجة جزائرية"
              page="home"
            />
            <Header />
            <main className="container mx-auto px-4 py-8 max-w-6xl">
              {/* PDF Compressor Section */}
              <PdfCompressor />

              <Separator className="my-12" />

              {/* PDF to Images Section */}
              <PdfToImages />

              <Separator className="my-12" />

              {/* Image Compressor Section */}
              <ImageCompressor />

              <Separator className="my-12" />

              {/* Images to PDF Section */}
              <ImagesToPdf />
              
              <Separator className="my-12" />
              
              {/* Statistics Section */}
              <Statistics />
              
              {/* About Hoska Dev Section */}
              <AboutSection onNavigate={setCurrentPage} />
            </main>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50" dir="ltr">
      {renderPage()}
      <Footer onNavigate={setCurrentPage} />
      <BackToTop />
    </div>
  );
}