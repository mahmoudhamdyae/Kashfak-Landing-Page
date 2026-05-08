import { motion } from 'motion/react';
import { Play, Download, Star, Users, Calendar, Award, ArrowRight, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  language: 'en' | 'ar';
}

export function HeroSection({ language }: HeroSectionProps) {
  const t = {
    en: {
      headline: 'Healthcare Without Waiting',
      subheadline: 'Find trusted doctors in seconds. Book clinic visits, video consultations, home visits, and track your medical journey — all in one place.',
      bookAppointment: 'Book Appointment',
      watchDemo: 'Watch Demo',
      stats: {
        doctors: '500+ Verified Doctors',
        appointments: '10,000+ Appointments',
        rating: '4.9 Rating',
        specialties: '30+ Specialties'
      },
      madeIn: 'Made with care in Mansoura, Egypt'
    },
    ar: {
      headline: 'الرعاية الطبية بدون انتظار',
      subheadline: 'احجز دكتورك في ثواني. احجز كشف، استشارة فيديو، زيارة منزلية، وتابع رحلتك الطبية — كل شيء في مكان واحد.',
      bookAppointment: 'احجز موعد',
      watchDemo: 'شاهد العرض',
      stats: {
        doctors: '+500 طبيب موثق',
        appointments: '+10,000 حجز',
        rating: '4.9 تقييم',
        specialties: '+30 تخصص'
      },
      madeIn: 'صنع بعناية في المنصورة، مصر'
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-20 md:pt-32 pb-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#008080]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#10B981]/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#008080]/5 to-[#10B981]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E6F2F2] dark:bg-[#008080]/20 border border-[#008080]/20"
              >
                <Sparkles className="w-4 h-4 text-[#008080]" />
                <span className="text-sm text-[#008080]">
                  {language === 'ar' ? 'الجيل الجديد من الرعاية الطبية' : 'Next Generation Healthcare'}
                </span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-[#008080] to-[#10B981] bg-clip-text text-transparent">
                  {t[language].headline}
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl">
                {t[language].subheadline}
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 rounded-xl bg-gradient-to-r from-[#008080] to-[#10B981] text-white shadow-lg hover:shadow-2xl transition-all flex items-center gap-2"
              >
                {t[language].bookAppointment}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl border-2 border-border hover:bg-secondary/10 transition-all flex items-center gap-2"
              >
                <Play className="w-5 h-5" />
                {t[language].watchDemo}
              </motion.button>
            </motion.div>

            {/* Trust Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8"
            >
              {Object.entries(t[language].stats).map(([key, value], index) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="space-y-1"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#008080]" />
                    <span className="text-2xl font-bold">{value.split(' ')[0]}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{value.split(' ').slice(1).join(' ')}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Made in Mansoura Badge */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <Award className="w-4 h-4 text-[#008080]" />
              {t[language].madeIn}
            </motion.div>
          </div>

          {/* Right Content - Hero Visual */}
          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <div className="relative">
              {/* Main Hero Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative rounded-3xl overflow-hidden shadow-2xl"
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758691462749-a95ce1bd7f96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwYXRpZW50JTIwY29uc3VsdGF0aW9uJTIwaGVhbHRoY2FyZSUyMG1vZGVybnxlbnwxfHx8fDE3NzgyNDM5OTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Doctor consultation"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </motion.div>

              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute -left-4 top-20 bg-card/90 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-border max-w-[200px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#10B981]/20 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-[#10B981]" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {language === 'ar' ? 'حجز سريع' : 'Quick Booking'}
                    </p>
                    <p className="font-semibold">
                      {language === 'ar' ? '< 60 ثانية' : '< 60 seconds'}
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute -right-4 bottom-20 bg-card/90 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-border max-w-[200px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#008080]/20 flex items-center justify-center">
                    <Star className="w-6 h-6 text-[#F59E0B] fill-[#F59E0B]" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {language === 'ar' ? 'تقييم' : 'Rating'}
                    </p>
                    <p className="font-semibold">4.9/5.0</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
