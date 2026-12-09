import { Globe, Mail, Phone, Linkedin, Twitter, Facebook, Instagram, Github, Code, Smartphone, Briefcase, MessageSquare, Palette, Server, MessageCircle } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* About Hoska Dev */}
          <div className="text-right">
            <h3 className="text-xl mb-4 text-blue-400">عن Hoska Dev</h3>
            <div className="mb-4">
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-2xl hover:text-blue-400 transition-colors inline-flex items-center gap-2 mb-2"
              >
                <span>Hoska Dev</span>
                <Globe className="w-5 h-5" />
              </a>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed text-right mb-3">
              <strong className="text-blue-300">Hoska Dev</strong> - شركة جزائرية رائدة في تطوير البرمجيات والحلول التقنية. 
              نقدم خدمات احترافية في تطوير تطبيقات الويب والموبايل، التصميم، 
              حلول الأعمال الرقمية والاستشارات التقنية في الجزائر وشمال أفريقيا.
            </p>
            <div className="text-xs text-gray-400 space-y-1">
              <p>✓ تطوير ويب وموبايل احترافي</p>
              <p>✓ حلول ERP, CRM متكاملة</p>
              <p>✓ تصميم UI/UX عصري</p>
              <p>✓ استضافة وصيانة موثوقة</p>
            </div>
          </div>

          {/* Services */}
          <div className="text-right">
            <h3 className="text-xl mb-4 text-blue-400">خدماتنا</h3>
            <ul className="space-y-3 text-gray-300 text-sm text-right">
              <li 
                onClick={() => onNavigate?.('web-development')}
                className="flex items-center gap-2 justify-end hover:text-blue-400 transition-colors cursor-pointer group"
              >
                <span>تطوير تطبيقات الويب</span>
                <Code className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </li>
              <li 
                onClick={() => onNavigate?.('mobile-development')}
                className="flex items-center gap-2 justify-end hover:text-blue-400 transition-colors cursor-pointer group"
              >
                <span>تطوير تطبيقات الموبايل</span>
                <Smartphone className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </li>
              <li 
                onClick={() => onNavigate?.('business-solutions')}
                className="flex items-center gap-2 justify-end hover:text-blue-400 transition-colors cursor-pointer group"
              >
                <span>حلول الأعمال الرقمية</span>
                <Briefcase className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </li>
              <li 
                onClick={() => onNavigate?.('tech-consulting')}
                className="flex items-center gap-2 justify-end hover:text-blue-400 transition-colors cursor-pointer group"
              >
                <span>استشارات تقنية</span>
                <MessageSquare className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </li>
              <li 
                onClick={() => onNavigate?.('ui-design')}
                className="flex items-center gap-2 justify-end hover:text-blue-400 transition-colors cursor-pointer group"
              >
                <span>تصميم واجهات المستخدم</span>
                <Palette className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </li>
              <li 
                onClick={() => onNavigate?.('hosting-maintenance')}
                className="flex items-center gap-2 justify-end hover:text-blue-400 transition-colors cursor-pointer group"
              >
                <span>خدمات الاستضافة والصيانة</span>
                <Server className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </li>
            </ul>
            
            {/* WhatsApp Contact Button */}
            <a 
              href="https://wa.me/213774393983?text=Hello Hoska Dev, I'm contacting you from the PDF and Image Processing website. I would like to inquire about your services 🚀"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all hover:scale-105 text-sm"
            >
              <span>تواصل عبر واتساب</span>
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>

          {/* Contact Info */}
          <div className="text-right">
            <h3 className="text-xl mb-4 text-blue-400">تواصل معنا</h3>
            <div className="space-y-3">
              
              {/* Website */}
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors justify-end"
              >
                <span className="text-sm">hoskadev.com</span>
                <Globe className="w-4 h-4" />
              </a>

              {/* Email */}
              <a 
                href="mailto:contact@hoskadev.com" 
                className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors justify-end"
              >
                <span className="text-sm">contact@hoskadev.com</span>
                <Mail className="w-4 h-4" />
              </a>

              {/* Phone */}
              <a 
                href="tel:+213774393983" 
                className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors justify-end"
              >
                 
                <span className="text-sm" dir="ltr">+213 774 393 983</span>
                <Phone className="w-4 h-4" />
               
              </a>
            </div>

            {/* Social Media Links */}
            <div className="mt-6">
              <h4 className="text-sm mb-3 text-gray-400 text-right">تابعنا على</h4>
              <div className="flex gap-3 justify-end">
                <a 
                  href="https://twitter.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-700 hover:bg-blue-500 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a 
                  href="https://linkedin.com/company/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="https://facebook.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-700 hover:bg-blue-700 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="https://instagram.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-700 hover:bg-pink-600 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://github.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-6 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            
            {/* Copyright */}
            <div className="text-right md:order-2">
              <p className="text-gray-400 text-sm text-right" dir="ltr">
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors mx-1"
                >
                  Hoska Dev
                </a>
                © 2025 - جميع الحقوق محفوظة
              </p>
            </div>

            {/* Privacy Notice */}
            <div className="text-left md:order-1">
              <p className="text-gray-400 text-sm flex items-center gap-2 justify-start">
                <span className="text-green-400">🔒</span>
                جميع العمليات تتم محلياً في متصفحك - نحن لا نحفظ أي ملفات
              </p>
            </div>
          </div>

          {/* Made with love */}
          <div className="text-center mt-4">
            <p className="text-gray-500 text-xs">
              صُنع بـ <span className="text-red-500">❤️</span> في الجزائر
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}