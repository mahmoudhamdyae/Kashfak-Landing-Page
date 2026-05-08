import { motion } from 'motion/react';
import { Search, Calendar, CheckCircle2, Heart, UserCheck, TrendingUp } from 'lucide-react';

interface HowItWorksSectionProps {
  language: 'en' | 'ar';
}

export function HowItWorksSection({ language }: HowItWorksSectionProps) {
  const t = {
    en: {
      title: 'How It Works',
      subtitle: 'Get started in minutes with our simple process',
      patientTitle: 'For Patients',
      doctorTitle: 'For Doctors',
      patientSteps: [
        { icon: Search, title: 'Search Doctor', description: 'Find the perfect doctor by specialty, location, or rating' },
        { icon: Calendar, title: 'Select Time', description: 'Choose your preferred date and time slot' },
        { icon: CheckCircle2, title: 'Book Instantly', description: 'Confirm your appointment in seconds' },
        { icon: Heart, title: 'Receive Care', description: 'Visit the clinic or connect online' }
      ],
      doctorSteps: [
        { icon: UserCheck, title: 'Register', description: 'Create your professional account' },
        { icon: CheckCircle2, title: 'Verify Account', description: 'Complete medical license verification' },
        { icon: Calendar, title: 'Manage Clinic', description: 'Set your schedule and availability' },
        { icon: TrendingUp, title: 'Grow Digitally', description: 'Reach more patients and grow your practice' }
      ]
    },
    ar: {
      title: 'كيف يعمل',
      subtitle: 'ابدأ في دقائق مع عمليتنا البسيطة',
      patientTitle: 'للمرضى',
      doctorTitle: 'للأطباء',
      patientSteps: [
        { icon: Search, title: 'ابحث عن طبيب', description: 'اعثر على الطبيب المثالي حسب التخصص أو الموقع أو التقييم' },
        { icon: Calendar, title: 'اختر الوقت', description: 'اختر التاريخ والوقت المفضل' },
        { icon: CheckCircle2, title: 'احجز فوراً', description: 'أكد موعدك في ثوانٍ' },
        { icon: Heart, title: 'احصل على الرعاية', description: 'زر العيادة أو تواصل أونلاين' }
      ],
      doctorSteps: [
        { icon: UserCheck, title: 'سجل', description: 'أنشئ حسابك المهني' },
        { icon: CheckCircle2, title: 'وثّق الحساب', description: 'أكمل التحقق من الترخيص الطبي' },
        { icon: Calendar, title: 'أدر العيادة', description: 'حدد جدولك وتوافرك' },
        { icon: TrendingUp, title: 'انمُ رقمياً', description: 'وصّل لمزيد من المرضى ونمِّ ممارستك' }
      ]
    }
  };

  const renderSteps = (steps: typeof t.en.patientSteps, color: string) => (
    <div className="relative">
      {/* Connection Line */}
      <div
        className="absolute top-12 left-6 md:left-12 bottom-12 w-0.5 opacity-30"
        style={{ backgroundColor: color }}
      />

      <div className="space-y-8">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: language === 'ar' ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className="relative flex gap-6 items-start"
          >
            <div
              className="w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center flex-shrink-0 z-10 shadow-lg"
              style={{ backgroundColor: `${color}20`, border: `2px solid ${color}` }}
            >
              <step.icon className="w-6 h-6 md:w-8 md:h-8" style={{ color }} />
            </div>

            <div className="flex-1 pt-2">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-bold">{step.title}</h3>
                <div
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: `${color}20`, color }}
                >
                  {index + 1}
                </div>
              </div>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="features" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t[language].title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t[language].subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Patient Journey */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#008080]/10 border border-[#008080]/20 mb-4">
                <Heart className="w-5 h-5 text-[#008080]" />
                <span className="font-semibold text-[#008080]">{t[language].patientTitle}</span>
              </div>
            </motion.div>
            {renderSteps(t[language].patientSteps, '#008080')}
          </div>

          {/* Doctor Journey */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#10B981]/10 border border-[#10B981]/20 mb-4">
                <UserCheck className="w-5 h-5 text-[#10B981]" />
                <span className="font-semibold text-[#10B981]">{t[language].doctorTitle}</span>
              </div>
            </motion.div>
            {renderSteps(t[language].doctorSteps, '#10B981')}
          </div>
        </div>
      </div>
    </section>
  );
}
