import { motion } from 'motion/react';
import { Download, Star, Smartphone, Apple } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

interface MobileAppSectionProps {
  language: 'en' | 'ar';
}

export function MobileAppSection({ language }: MobileAppSectionProps) {
  const t = {
    en: {
      title: 'Healthcare in Your Pocket',
      subtitle: 'Download the Kashfak app for seamless healthcare access anywhere, anytime',
      features: [
        'Book appointments on the go',
        'Real-time queue tracking',
        'Instant notifications',
        'Digital prescriptions',
        'Family health management',
        'Secure medical records'
      ],
      downloads: '50,000+ Downloads',
      rating: '4.9 Stars',
      appStore: 'App Store',
      playStore: 'Google Play'
    },
    ar: {
      title: 'الرعاية الصحية في جيبك',
      subtitle: 'حمّل تطبيق كشفك للوصول السلس للرعاية الصحية في أي مكان وأي وقت',
      features: [
        'احجز المواعيد أثناء التنقل',
        'تتبع الدور في الوقت الفعلي',
        'إشعارات فورية',
        'روشتات رقمية',
        'إدارة صحة العائلة',
        'سجلات طبية آمنة'
      ],
      downloads: '+50,000 تحميل',
      rating: '4.9 نجمة',
      appStore: 'آب ستور',
      playStore: 'جوجل بلاي'
    }
  };

  return (
    <section id="download" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: language === 'ar' ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t[language].title}
              </h2>
              <p className="text-lg text-muted-foreground">
                {t[language].subtitle}
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {t[language].features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-[#10B981]/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[#10B981]" />
                  </div>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="flex gap-8">
              <div>
                <div className="flex items-center gap-2 text-2xl font-bold mb-1">
                  <Download className="w-6 h-6 text-[#008080]" />
                  {t[language].downloads.split(' ')[0]}
                </div>
                <p className="text-sm text-muted-foreground">{t[language].downloads.split(' ')[1]}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-2xl font-bold mb-1">
                  <Star className="w-6 h-6 text-[#F59E0B] fill-[#F59E0B]" />
                  {t[language].rating.split(' ')[0]}
                </div>
                <p className="text-sm text-muted-foreground">{t[language].rating.split(' ')[1]}</p>
              </div>
            </div>

            {/* Download Buttons */}
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 px-6 py-4 rounded-xl bg-foreground text-background hover:opacity-90 transition-opacity"
              >
                <Apple className="w-8 h-8" />
                <div className="text-left">
                  <p className="text-xs opacity-80">
                    {language === 'ar' ? 'حمّل من' : 'Download on the'}
                  </p>
                  <p className="font-semibold">{t[language].appStore}</p>
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 px-6 py-4 rounded-xl bg-foreground text-background hover:opacity-90 transition-opacity"
              >
                <Smartphone className="w-8 h-8" />
                <div className="text-left">
                  <p className="text-xs opacity-80">
                    {language === 'ar' ? 'حمّل من' : 'Get it on'}
                  </p>
                  <p className="font-semibold">{t[language].playStore}</p>
                </div>
              </motion.button>
            </div>

            {/* QR Code */}
            <div className="inline-flex items-center gap-4 p-4 rounded-2xl bg-secondary/10 border border-border">
              <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center">
                <div className="w-20 h-20 bg-foreground/10 rounded-lg" />
              </div>
              <div>
                <p className="font-semibold mb-1">
                  {language === 'ar' ? 'امسح للتحميل' : 'Scan to Download'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'استخدم كاميرا هاتفك' : 'Use your phone camera'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: language === 'ar' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative max-w-sm mx-auto">
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-8 -left-8 w-32 h-32 rounded-3xl bg-[#008080]/20 backdrop-blur-xl border border-[#008080]/30 shadow-xl"
              />
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-8 -right-8 w-40 h-40 rounded-3xl bg-[#10B981]/20 backdrop-blur-xl border border-[#10B981]/30 shadow-xl"
              />

              {/* Phone Frame */}
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-foreground/20 bg-foreground/5">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1585411241969-9ac0c565451b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxtb2JpbGUlMjBoZWFsdGglMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzc4MjQzOTk5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Kashfak Mobile App"
                  className="w-full h-[600px] object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
