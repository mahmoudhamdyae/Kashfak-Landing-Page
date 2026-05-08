import { motion } from 'motion/react';
import { Home, MapPin, Clock, Heart, User, Baby } from 'lucide-react';

interface HomeVisitsSectionProps {
  language: 'en' | 'ar';
}

export function HomeVisitsSection({ language }: HomeVisitsSectionProps) {
  const t = {
    en: {
      title: 'Home Visits',
      subtitle: 'Professional medical care in the comfort of your home',
      features: [
        {
          icon: User,
          title: 'Elderly Care',
          description: 'Specialized care for seniors who need medical attention at home'
        },
        {
          icon: Baby,
          title: 'Children Care',
          description: 'Pediatric home visits for your little ones'
        },
        {
          icon: Heart,
          title: 'Emergency Care',
          description: 'Urgent medical assistance when you need it most'
        },
        {
          icon: Clock,
          title: 'Scheduled Visits',
          description: 'Book regular check-ups and follow-up visits'
        }
      ],
      howItWorks: [
        'Request a home visit',
        'Doctor accepts & confirms',
        'Track doctor location',
        'Receive care at home'
      ]
    },
    ar: {
      title: 'الزيارات المنزلية',
      subtitle: 'رعاية طبية احترافية في راحة منزلك',
      features: [
        {
          icon: User,
          title: 'رعاية المسنين',
          description: 'رعاية متخصصة لكبار السن الذين يحتاجون رعاية طبية في المنزل'
        },
        {
          icon: Baby,
          title: 'رعاية الأطفال',
          description: 'زيارات منزلية للأطفال لصغارك'
        },
        {
          icon: Heart,
          title: 'رعاية طارئة',
          description: 'مساعدة طبية عاجلة عندما تحتاجها'
        },
        {
          icon: Clock,
          title: 'زيارات مجدولة',
          description: 'احجز فحوصات دورية وزيارات متابعة'
        }
      ],
      howItWorks: [
        'اطلب زيارة منزلية',
        'الطبيب يقبل ويؤكد',
        'تتبع موقع الطبيب',
        'احصل على الرعاية في المنزل'
      ]
    }
  };

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EF4444]/10 border border-[#EF4444]/20 mb-4">
            <Home className="w-5 h-5 text-[#EF4444]" />
            <span className="font-semibold text-[#EF4444]">
              {language === 'ar' ? 'رعاية منزلية' : 'Home Care'}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t[language].title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t[language].subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {t[language].features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-card rounded-2xl p-6 shadow-lg border border-border hover:shadow-2xl transition-all text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#EF4444]/20 flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-[#EF4444]" />
              </div>
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* How It Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            {language === 'ar' ? 'كيف يعمل' : 'How It Works'}
          </h3>

          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-[#EF4444]/20 via-[#EF4444] to-[#EF4444]/20 hidden md:block" />

            <div className="grid md:grid-cols-4 gap-6">
              {t[language].howItWorks.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className="relative text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#EF4444] to-[#F59E0B] text-white flex items-center justify-center mx-auto mb-4 shadow-lg z-10 relative">
                    <span className="text-2xl font-bold">{index + 1}</span>
                  </div>
                  <p className="font-semibold">{step}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Map Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 max-w-3xl mx-auto bg-gradient-to-br from-[#EF4444]/10 to-[#F59E0B]/10 rounded-3xl p-8 md:p-12 border border-[#EF4444]/20"
        >
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <MapPin className="w-8 h-8 text-[#EF4444]" />
            <p className="text-xl font-bold text-center">
              {language === 'ar'
                ? 'تتبع موقع الطبيب في الوقت الفعلي'
                : 'Track doctor location in real-time'}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
