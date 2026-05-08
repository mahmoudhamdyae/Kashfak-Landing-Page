import { motion } from 'motion/react';
import { BarChart3, Calendar, Users, FileText, TrendingUp, Award, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

interface ForDoctorsSectionProps {
  language: 'en' | 'ar';
}

export function ForDoctorsSection({ language }: ForDoctorsSectionProps) {
  const t = {
    en: {
      title: 'Grow Your Clinic Digitally',
      subtitle: 'Your smart medical assistant for modern practice management',
      cta: 'Join as Doctor',
      features: [
        {
          icon: Calendar,
          title: 'Appointment Management',
          description: 'Efficiently manage your schedule, bookings, and patient appointments'
        },
        {
          icon: Users,
          title: 'Patient Management',
          description: 'Track patient history, notes, and medical records in one place'
        },
        {
          icon: BarChart3,
          title: 'Analytics & Insights',
          description: 'Understand your practice performance with detailed analytics'
        },
        {
          icon: FileText,
          title: 'E-Prescriptions',
          description: 'Create and send digital prescriptions instantly to patients'
        },
        {
          icon: TrendingUp,
          title: 'Grow Your Practice',
          description: 'Reach more patients and expand your medical practice'
        },
        {
          icon: Award,
          title: 'Professional Profile',
          description: 'Showcase your expertise, certifications, and patient reviews'
        }
      ]
    },
    ar: {
      title: 'نمِّ عيادتك رقمياً',
      subtitle: 'مساعدك الطبي الذكي لإدارة الممارسة الحديثة',
      cta: 'ابدأ كطبيب',
      features: [
        {
          icon: Calendar,
          title: 'إدارة المواعيد',
          description: 'أدر جدولك والحجوزات ومواعيد المرضى بكفاءة'
        },
        {
          icon: Users,
          title: 'إدارة المرضى',
          description: 'تتبع تاريخ المرضى والملاحظات والسجلات الطبية في مكان واحد'
        },
        {
          icon: BarChart3,
          title: 'التحليلات والرؤى',
          description: 'افهم أداء ممارستك مع تحليلات مفصلة'
        },
        {
          icon: FileText,
          title: 'الروشتات الإلكترونية',
          description: 'أنشئ وأرسل الروشتات الرقمية للمرضى فوراً'
        },
        {
          icon: TrendingUp,
          title: 'نمِّ ممارستك',
          description: 'وصّل لمزيد من المرضى ووسّع ممارستك الطبية'
        },
        {
          icon: Award,
          title: 'الملف المهني',
          description: 'اعرض خبرتك وشهاداتك وتقييمات المرضى'
        }
      ]
    }
  };

  return (
    <section id="for-doctors" className="py-20 bg-secondary/5 dark:bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#10B981]/10 border border-[#10B981]/20 mb-4">
            <Sparkles className="w-5 h-5 text-[#10B981]" />
            <span className="font-semibold text-[#10B981]">
              {language === 'ar' ? 'للأطباء' : 'For Doctors'}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t[language].title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            {t[language].subtitle}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#10B981] to-[#008080] text-white font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            {t[language].cta}
          </motion.button>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: language === 'ar' ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758691461888-b74515208d7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxkb2N0b3IlMjBwYXRpZW50JTIwY29uc3VsdGF0aW9uJTIwaGVhbHRoY2FyZSUyMG1vZGVybnxlbnwxfHx8fDE3NzgyNDM5OTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Doctor Dashboard"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />

              {/* Floating Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-4"
              >
                {[
                  { label: language === 'ar' ? 'مرضى' : 'Patients', value: '234' },
                  { label: language === 'ar' ? 'مواعيد' : 'Appointments', value: '45' },
                  { label: language === 'ar' ? 'تقييم' : 'Rating', value: '4.9' }
                ].map((stat, i) => (
                  <div key={i} className="bg-card/90 backdrop-blur-xl rounded-xl p-4 border border-border">
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Features List */}
          <div className="space-y-6">
            {t[language].features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: language === 'ar' ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-[#10B981]/20 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-[#10B981]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
