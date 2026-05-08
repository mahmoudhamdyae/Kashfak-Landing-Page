import { motion } from 'motion/react';
import { Star, Users, Calendar, Award, TrendingUp, Heart } from 'lucide-react';

interface TrustSectionProps {
  language: 'en' | 'ar';
}

export function TrustSection({ language }: TrustSectionProps) {
  const t = {
    en: {
      title: 'Trusted by Thousands',
      subtitle: 'Join the growing community of patients and doctors who trust Kashfak',
      stats: [
        { icon: Users, value: '10,000+', label: 'Happy Patients', color: '#008080' },
        { icon: Award, value: '500+', label: 'Verified Doctors', color: '#10B981' },
        { icon: Calendar, value: '15,000+', label: 'Appointments', color: '#F59E0B' },
        { icon: Star, value: '4.9', label: 'Average Rating', color: '#EF4444' },
        { icon: TrendingUp, value: '98%', label: 'Success Rate', color: '#008080' },
        { icon: Heart, value: '30+', label: 'Specialties', color: '#10B981' }
      ],
      testimonial: {
        quote: 'Kashfak made finding a trusted doctor so easy. I booked my appointment in under a minute!',
        author: 'Sarah Ahmed',
        role: 'Patient'
      }
    },
    ar: {
      title: 'موثوق به من الآلاف',
      subtitle: 'انضم إلى المجتمع المتنامي من المرضى والأطباء الذين يثقون بكشفك',
      stats: [
        { icon: Users, value: '+10,000', label: 'مريض سعيد', color: '#008080' },
        { icon: Award, value: '+500', label: 'طبيب موثق', color: '#10B981' },
        { icon: Calendar, value: '+15,000', label: 'حجز', color: '#F59E0B' },
        { icon: Star, value: '4.9', label: 'متوسط التقييم', color: '#EF4444' },
        { icon: TrendingUp, value: '98%', label: 'معدل النجاح', color: '#008080' },
        { icon: Heart, value: '+30', label: 'تخصص', color: '#10B981' }
      ],
      testimonial: {
        quote: 'كشفك جعل إيجاد طبيب موثوق سهل جداً. حجزت موعدي في أقل من دقيقة!',
        author: 'سارة أحمد',
        role: 'مريضة'
      }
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t[language].title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t[language].subtitle}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
          {t[language].stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="bg-card rounded-2xl p-6 text-center shadow-lg border border-border hover:shadow-xl transition-all"
            >
              <div
                className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}20` }}
              >
                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.3 }}
                className="text-2xl md:text-3xl font-bold mb-1"
              >
                {stat.value}
              </motion.div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto bg-gradient-to-br from-[#008080]/10 to-[#10B981]/10 rounded-3xl p-8 md:p-12 border border-[#008080]/20"
        >
          <div className="flex gap-1 mb-6 justify-center">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-[#F59E0B] fill-[#F59E0B]" />
            ))}
          </div>
          <p className="text-xl md:text-2xl text-center mb-6 italic">
            "{t[language].testimonial.quote}"
          </p>
          <div className="text-center">
            <p className="font-semibold">{t[language].testimonial.author}</p>
            <p className="text-sm text-muted-foreground">{t[language].testimonial.role}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
