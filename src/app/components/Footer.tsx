import { motion } from 'motion/react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Heart } from 'lucide-react';

interface FooterProps {
  language: 'en' | 'ar';
}

export function Footer({ language }: FooterProps) {
  const t = {
    en: {
      tagline: 'Healthcare made simple',
      about: 'About Us',
      careers: 'Careers',
      press: 'Press',
      blog: 'Blog',
      forPatients: 'For Patients',
      bookDoctor: 'Book Doctor',
      videoConsultation: 'Video Consultation',
      homeVisits: 'Home Visits',
      medicalWallet: 'Medical Wallet',
      forDoctors: 'For Doctors',
      joinAsDoctor: 'Join as Doctor',
      doctorDashboard: 'Doctor Dashboard',
      pricing: 'Pricing',
      support: 'Support',
      contactUs: 'Contact Us',
      helpCenter: 'Help Center',
      faq: 'FAQ',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      madeIn: 'Made with',
      location: 'in Mansoura, Egypt',
      copyright: '2026 Kashfak. All rights reserved.',
      followUs: 'Follow Us'
    },
    ar: {
      tagline: 'الرعاية الصحية أصبحت بسيطة',
      about: 'عن كشفك',
      careers: 'الوظائف',
      press: 'الصحافة',
      blog: 'المدونة',
      forPatients: 'للمرضى',
      bookDoctor: 'احجز دكتور',
      videoConsultation: 'استشارة فيديو',
      homeVisits: 'زيارات منزلية',
      medicalWallet: 'المحفظة الطبية',
      forDoctors: 'للأطباء',
      joinAsDoctor: 'انضم كطبيب',
      doctorDashboard: 'لوحة التحكم',
      pricing: 'الأسعار',
      support: 'الدعم',
      contactUs: 'اتصل بنا',
      helpCenter: 'مركز المساعدة',
      faq: 'الأسئلة الشائعة',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة',
      madeIn: 'صنع بـ',
      location: 'في المنصورة، مصر',
      copyright: '2026 كشفك. جميع الحقوق محفوظة.',
      followUs: 'تابعنا'
    }
  };

  const footerSections = [
    {
      title: t[language].about,
      links: [
        { label: t[language].careers, href: '#' },
        { label: t[language].press, href: '#' },
        { label: t[language].blog, href: '#' }
      ]
    },
    {
      title: t[language].forPatients,
      links: [
        { label: t[language].bookDoctor, href: '#' },
        { label: t[language].videoConsultation, href: '#' },
        { label: t[language].homeVisits, href: '#' },
        { label: t[language].medicalWallet, href: '#' }
      ]
    },
    {
      title: t[language].forDoctors,
      links: [
        { label: t[language].joinAsDoctor, href: '#' },
        { label: t[language].doctorDashboard, href: '#' },
        { label: t[language].pricing, href: '#' }
      ]
    },
    {
      title: t[language].support,
      links: [
        { label: t[language].contactUs, href: '#' },
        { label: t[language].helpCenter, href: '#' },
        { label: t[language].faq, href: '#' }
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer id="contact" className="bg-secondary/5 dark:bg-secondary/10 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#008080] to-[#10B981] flex items-center justify-center">
                  <span className="text-white text-xl font-bold">
                    {language === 'ar' ? 'ك' : 'K'}
                  </span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-[#008080] to-[#10B981] bg-clip-text text-transparent">
                  {language === 'ar' ? 'كشفك' : 'Kashfak'}
                </span>
              </div>
              <p className="text-muted-foreground">
                {t[language].tagline}
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-[#008080]" />
                <span>Mansoura, Egypt</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-[#008080]" />
                <span>hello@kashfak.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-[#008080]" />
                <span>+20 123 456 7890</span>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm font-semibold mb-3">{t[language].followUs}</p>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-lg bg-secondary/10 hover:bg-[#008080]/20 flex items-center justify-center transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Links Columns */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-[#008080] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {t[language].copyright}
            </p>

            {/* Made with love */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{t[language].madeIn}</span>
              <Heart className="w-4 h-4 text-[#EF4444] fill-[#EF4444]" />
              <span>{t[language].location}</span>
            </div>

            {/* Legal Links */}
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-[#008080] transition-colors">
                {t[language].privacy}
              </a>
              <a href="#" className="text-muted-foreground hover:text-[#008080] transition-colors">
                {t[language].terms}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
