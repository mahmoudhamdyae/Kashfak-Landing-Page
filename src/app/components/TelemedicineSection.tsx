import { motion } from 'motion/react';
import { Video, Shield, Clock, Heart } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

interface TelemedicineSectionProps {
  language: 'en' | 'ar';
}

export function TelemedicineSection({ language }: TelemedicineSectionProps) {
  const t = {
    en: {
      title: 'Video Consultations',
      subtitle: 'Connect with doctors remotely through secure, high-quality video calls',
      features: [
        'HD video & audio quality',
        'End-to-end encryption',
        'Instant prescriptions',
        'Medical records access',
        'Screen sharing',
        'Session recording'
      ],
      stats: [
        { label: 'Average Wait Time', value: '< 5 min' },
        { label: 'Consultation Length', value: '15-30 min' },
        { label: 'Success Rate', value: '98%' }
      ]
    },
    ar: {
      title: 'استشارات الفيديو',
      subtitle: 'تواصل مع الأطباء عن بُعد من خلال مكالمات فيديو آمنة وعالية الجودة',
      features: [
        'فيديو وصوت عالي الدقة',
        'تشفير من طرف لطرف',
        'روشتات فورية',
        'الوصول للسجلات الطبية',
        'مشاركة الشاشة',
        'تسجيل الجلسة'
      ],
      stats: [
        { label: 'متوسط وقت الانتظار', value: '< 5 دقائق' },
        { label: 'مدة الاستشارة', value: '15-30 دقيقة' },
        { label: 'معدل النجاح', value: '98%' }
      ]
    }
  };

  return (
    <section className="py-20 bg-secondary/5 dark:bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/20 mb-4">
            <Video className="w-5 h-5 text-[#F59E0B]" />
            <span className="font-semibold text-[#F59E0B]">
              {language === 'ar' ? 'رعاية عن بُعد' : 'Remote Care'}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t[language].title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t[language].subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video Call Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758691462743-f9fc9e430d39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtZWRpY2FsJTIwdGVjaG5vbG9neSUyMHRlbGVtZWRpY2luZSUyMHZpZGVvJTIwY2FsbHxlbnwxfHx8fDE3NzgyNDM5OTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Video Consultation"
                className="w-full h-[500px] object-cover"
              />

              {/* Video Call UI Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

              {/* Floating Security Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2 rounded-full bg-[#10B981] text-white shadow-lg"
              >
                <Shield className="w-4 h-4" />
                <span className="text-sm font-semibold">
                  {language === 'ar' ? 'آمن' : 'Secure'}
                </span>
              </motion.div>

              {/* Live Indicator */}
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-full bg-[#EF4444] text-white shadow-lg"
              >
                <div className="w-2 h-2 rounded-full bg-white" />
                <span className="text-sm font-semibold">
                  {language === 'ar' ? 'مباشر' : 'Live'}
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Features & Stats */}
          <div className="space-y-8">
            {/* Features */}
            <div>
              <h3 className="text-2xl font-bold mb-6">
                {language === 'ar' ? 'المميزات' : 'Features'}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {t[language].features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-2"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#10B981]/20 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-[#10B981]" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {t[language].stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="bg-card rounded-2xl p-4 border border-border text-center"
                >
                  <p className="text-2xl font-bold text-[#F59E0B] mb-1">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="flex gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-6 py-4 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#EF4444] text-white font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                {language === 'ar' ? 'ابدأ استشارة' : 'Start Consultation'}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
