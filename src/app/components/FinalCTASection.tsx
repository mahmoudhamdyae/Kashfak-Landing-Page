import { motion } from 'motion/react';
import { Download, Heart, Sparkles, Star, ArrowRight } from 'lucide-react';

interface FinalCTASectionProps {
  language: 'en' | 'ar';
}

export function FinalCTASection({ language }: FinalCTASectionProps) {
  const t = {
    en: {
      headline: 'Your Health Deserves Better',
      subheadline: 'Join thousands who have transformed their healthcare experience',
      patientCTA: 'Download App',
      doctorCTA: 'Join as Doctor',
      features: [
        '500+ Verified Doctors',
        'Book in < 60 seconds',
        '4.9 Star Rating',
        'Secure & Private'
      ]
    },
    ar: {
      headline: 'صحتك تستحق الأفضل',
      subheadline: 'انضم للآلاف الذين غيروا تجربتهم الصحية',
      patientCTA: 'حمّل التطبيق',
      doctorCTA: 'ابدأ كطبيب',
      features: [
        '+500 طبيب موثق',
        'احجز في < 60 ثانية',
        'تقييم 4.9 نجمة',
        'آمن وخاص'
      ]
    }
  };

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#008080]/20 via-background to-[#10B981]/20" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#008080]/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#10B981]/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-12"
        >
          {/* Headline */}
          <div className="space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#008080]/20 to-[#10B981]/20 border border-[#008080]/30"
            >
              <Sparkles className="w-5 h-5 text-[#008080]" />
              <span className="font-semibold text-[#008080]">
                {language === 'ar' ? 'ابدأ اليوم' : 'Start Today'}
              </span>
            </motion.div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-[#008080] to-[#10B981] bg-clip-text text-transparent">
                {t[language].headline}
              </span>
            </h2>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t[language].subheadline}
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-10 py-5 rounded-2xl bg-gradient-to-r from-[#008080] to-[#10B981] text-white text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all flex items-center justify-center gap-3"
            >
              <Download className="w-6 h-6" />
              {t[language].patientCTA}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 rounded-2xl border-2 border-[#008080] hover:bg-[#008080]/10 text-lg font-semibold transition-all flex items-center justify-center gap-3"
            >
              <Heart className="w-6 h-6" />
              {t[language].doctorCTA}
            </motion.button>
          </div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-6 md:gap-8 pt-8"
          >
            {t[language].features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-full bg-[#10B981]/20 flex items-center justify-center">
                  {index === 2 ? (
                    <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-[#10B981]" />
                  )}
                </div>
                <span className="font-semibold">{feature}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* App Store Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-4 pt-4"
          >
            <div className="px-6 py-3 rounded-xl bg-foreground/5 border border-border">
              <p className="text-sm text-muted-foreground">
                {language === 'ar' ? 'متاح على' : 'Available on'}
              </p>
              <p className="font-semibold">App Store & Google Play</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
