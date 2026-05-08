import { motion } from 'motion/react';
import { Shield, Lock, FileText, Activity, Clock, QrCode, Users } from 'lucide-react';

interface MedicalWalletSectionProps {
  language: 'en' | 'ar';
}

export function MedicalWalletSection({ language }: MedicalWalletSectionProps) {
  const t = {
    en: {
      title: 'Your Digital Medical Wallet',
      subtitle: 'No more lost prescriptions. Your complete medical history, securely stored.',
      tagline: 'Never lose a prescription again',
      features: [
        {
          icon: FileText,
          title: 'E-Prescriptions',
          description: 'All your prescriptions stored digitally and accessible anytime'
        },
        {
          icon: Activity,
          title: 'Medical History',
          description: 'Complete timeline of your health records and visits'
        },
        {
          icon: Shield,
          title: 'Secure Storage',
          description: 'Bank-level encryption to protect your sensitive data'
        },
        {
          icon: Users,
          title: 'Family Records',
          description: 'Manage medical records for your entire family'
        },
        {
          icon: QrCode,
          title: 'QR Verification',
          description: 'Quick verification of prescriptions at pharmacies'
        },
        {
          icon: Clock,
          title: 'Lifetime Access',
          description: 'Your medical data is always available when you need it'
        }
      ]
    },
    ar: {
      title: 'محفظتك الطبية الرقمية',
      subtitle: 'لا مزيد من الروشتات المفقودة. تاريخك الطبي الكامل، محفوظ بأمان.',
      tagline: 'لن تفقد روشتة بعد الآن',
      features: [
        {
          icon: FileText,
          title: 'الروشتات الإلكترونية',
          description: 'جميع روشتاتك محفوظة رقمياً ومتاحة في أي وقت'
        },
        {
          icon: Activity,
          title: 'التاريخ الطبي',
          description: 'جدول زمني كامل لسجلاتك الصحية وزياراتك'
        },
        {
          icon: Shield,
          title: 'تخزين آمن',
          description: 'تشفير بمستوى البنوك لحماية بياناتك الحساسة'
        },
        {
          icon: Users,
          title: 'سجلات العائلة',
          description: 'أدر السجلات الطبية لعائلتك بأكملها'
        },
        {
          icon: QrCode,
          title: 'التحقق بـ QR',
          description: 'تحقق سريع من الروشتات في الصيدليات'
        },
        {
          icon: Clock,
          title: 'وصول مدى الحياة',
          description: 'بياناتك الطبية متاحة دائماً عندما تحتاجها'
        }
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#008080]/10 border border-[#008080]/20 mb-4">
            <Shield className="w-5 h-5 text-[#008080]" />
            <span className="font-semibold text-[#008080]">
              {language === 'ar' ? 'آمن ومشفر' : 'Secure & Encrypted'}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t[language].title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            {t[language].subtitle}
          </p>
          <p className="text-2xl font-bold bg-gradient-to-r from-[#008080] to-[#10B981] bg-clip-text text-transparent">
            {t[language].tagline}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t[language].features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="group relative bg-card rounded-2xl p-6 shadow-lg border border-border hover:shadow-2xl transition-all overflow-hidden"
            >
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#008080]/5 to-[#10B981]/5 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-[#008080]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-[#008080]" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Security Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 max-w-2xl mx-auto bg-gradient-to-r from-[#008080]/10 to-[#10B981]/10 rounded-3xl p-8 border border-[#008080]/20"
        >
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Lock className="w-6 h-6 text-[#008080]" />
              <span className="font-semibold">
                {language === 'ar' ? 'تشفير 256-بت' : '256-bit Encryption'}
              </span>
            </div>
            <div className="w-2 h-2 rounded-full bg-[#008080]/30" />
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-[#10B981]" />
              <span className="font-semibold">
                {language === 'ar' ? 'متوافق مع HIPAA' : 'HIPAA Compliant'}
              </span>
            </div>
            <div className="w-2 h-2 rounded-full bg-[#008080]/30" />
            <div className="flex items-center gap-2">
              <Activity className="w-6 h-6 text-[#008080]" />
              <span className="font-semibold">
                {language === 'ar' ? 'نسخ احتياطي تلقائي' : 'Auto Backup'}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
