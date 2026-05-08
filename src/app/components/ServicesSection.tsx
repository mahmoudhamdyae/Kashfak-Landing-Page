import { motion } from 'motion/react';
import { Calendar, Video, Home, Wallet, FileText, Users, Clock, BarChart3 } from 'lucide-react';

interface ServicesSectionProps {
  language: 'en' | 'ar';
}

export function ServicesSection({ language }: ServicesSectionProps) {
  const t = {
    en: {
      title: 'Complete Healthcare Solutions',
      subtitle: 'Everything you need for your medical journey in one platform',
      services: [
        {
          icon: Calendar,
          title: 'Clinic Booking',
          description: 'Book appointments with trusted doctors in seconds. Choose your preferred time and clinic.',
          color: '#008080'
        },
        {
          icon: Home,
          title: 'Home Visits',
          description: 'Request doctor visits at your home for elderly care, children, or emergencies.',
          color: '#10B981'
        },
        {
          icon: Video,
          title: 'Video Consultation',
          description: 'Connect with doctors remotely through secure video calls. Get care from anywhere.',
          color: '#F59E0B'
        },
        {
          icon: Wallet,
          title: 'Medical Wallet',
          description: 'Store all your prescriptions, analyses, and medical history securely in one place.',
          color: '#EF4444'
        },
        {
          icon: FileText,
          title: 'E-Prescriptions',
          description: 'Receive digital prescriptions directly from your doctor. Never lose a prescription again.',
          color: '#008080'
        },
        {
          icon: Users,
          title: 'Family Profiles',
          description: 'Manage healthcare for your entire family. Book for children, parents, or spouse.',
          color: '#10B981'
        },
        {
          icon: Clock,
          title: 'Queue Tracking',
          description: 'Track your position in real-time. Know exactly when to arrive at the clinic.',
          color: '#F59E0B'
        },
        {
          icon: BarChart3,
          title: 'Doctor Management',
          description: 'Comprehensive tools for doctors to manage appointments, patients, and clinic operations.',
          color: '#EF4444'
        }
      ]
    },
    ar: {
      title: 'حلول رعاية صحية متكاملة',
      subtitle: 'كل ما تحتاجه لرحلتك الطبية في منصة واحدة',
      services: [
        {
          icon: Calendar,
          title: 'حجز العيادات',
          description: 'احجز موعد مع أطباء موثوقين في ثوانٍ. اختر الوقت والعيادة المفضلة.',
          color: '#008080'
        },
        {
          icon: Home,
          title: 'الزيارات المنزلية',
          description: 'اطلب زيارة طبيب لمنزلك لرعاية المسنين أو الأطفال أو الحالات الطارئة.',
          color: '#10B981'
        },
        {
          icon: Video,
          title: 'استشارة فيديو',
          description: 'تواصل مع الأطباء عن بُعد من خلال مكالمات فيديو آمنة. احصل على الرعاية من أي مكان.',
          color: '#F59E0B'
        },
        {
          icon: Wallet,
          title: 'المحفظة الطبية',
          description: 'احفظ جميع الروشتات والتحاليل والتاريخ الطبي بأمان في مكان واحد.',
          color: '#EF4444'
        },
        {
          icon: FileText,
          title: 'الروشتات الإلكترونية',
          description: 'استقبل الروشتات الرقمية مباشرة من طبيبك. لن تفقد روشتة بعد الآن.',
          color: '#008080'
        },
        {
          icon: Users,
          title: 'ملفات العائلة',
          description: 'أدر الرعاية الصحية لعائلتك بأكملها. احجز للأطفال أو الوالدين أو الزوج.',
          color: '#10B981'
        },
        {
          icon: Clock,
          title: 'تتبع الدور',
          description: 'تتبع موضعك في الوقت الفعلي. اعرف بالضبط متى تصل للعيادة.',
          color: '#F59E0B'
        },
        {
          icon: BarChart3,
          title: 'إدارة الأطباء',
          description: 'أدوات شاملة للأطباء لإدارة المواعيد والمرضى وعمليات العيادة.',
          color: '#EF4444'
        }
      ]
    }
  };

  return (
    <section id="services" className="py-20 bg-secondary/5 dark:bg-secondary/10">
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t[language].services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group relative bg-card rounded-2xl p-6 shadow-lg border border-border hover:shadow-2xl transition-all cursor-pointer overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"
                style={{ background: `${service.color}10` }}
              />

              <div className="relative z-10">
                <div
                  className="w-14 h-14 rounded-xl mb-4 flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${service.color}20` }}
                >
                  <service.icon className="w-7 h-7" style={{ color: service.color }} />
                </div>

                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
