import { motion } from 'motion/react';
import { Star, MapPin, Clock, Award, Video, Home, Calendar } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

interface DoctorDiscoverySectionProps {
  language: 'en' | 'ar';
}

export function DoctorDiscoverySection({ language }: DoctorDiscoverySectionProps) {
  const t = {
    en: {
      title: 'Discover Top Doctors',
      subtitle: 'Browse through our network of verified healthcare professionals',
      available: 'Available Today',
      nextSlot: 'Next slot',
      bookNow: 'Book Now',
      doctors: [
        {
          name: 'Dr. Ahmed Hassan',
          specialty: 'Cardiology',
          rating: 4.9,
          reviews: 245,
          price: 'EGP 300',
          location: 'Mansoura',
          nextSlot: '2:30 PM',
          badges: ['Video', 'Home Visit']
        },
        {
          name: 'Dr. Mona Ibrahim',
          specialty: 'Pediatrics',
          rating: 5.0,
          reviews: 189,
          price: 'EGP 250',
          location: 'Cairo',
          nextSlot: '4:00 PM',
          badges: ['Video']
        },
        {
          name: 'Dr. Khaled Mahmoud',
          specialty: 'Dermatology',
          rating: 4.8,
          reviews: 312,
          price: 'EGP 350',
          location: 'Alexandria',
          nextSlot: '1:15 PM',
          badges: ['Home Visit']
        }
      ]
    },
    ar: {
      title: 'اكتشف أفضل الأطباء',
      subtitle: 'تصفح شبكتنا من المتخصصين الصحيين الموثقين',
      available: 'متاح اليوم',
      nextSlot: 'الموعد التالي',
      bookNow: 'احجز الآن',
      doctors: [
        {
          name: 'د. أحمد حسن',
          specialty: 'قلب',
          rating: 4.9,
          reviews: 245,
          price: '300 جنيه',
          location: 'المنصورة',
          nextSlot: '2:30 مساءً',
          badges: ['فيديو', 'زيارة منزلية']
        },
        {
          name: 'د. منى إبراهيم',
          specialty: 'أطفال',
          rating: 5.0,
          reviews: 189,
          price: '250 جنيه',
          location: 'القاهرة',
          nextSlot: '4:00 مساءً',
          badges: ['فيديو']
        },
        {
          name: 'د. خالد محمود',
          specialty: 'جلدية',
          rating: 4.8,
          reviews: 312,
          price: '350 جنيه',
          location: 'الإسكندرية',
          nextSlot: '1:15 مساءً',
          badges: ['زيارة منزلية']
        }
      ]
    }
  };

  return (
    <section id="doctors" className="py-20 bg-secondary/5 dark:bg-secondary/10">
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {t[language].doctors.map((doctor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group bg-card rounded-3xl overflow-hidden shadow-lg border border-border hover:shadow-2xl transition-all"
            >
              {/* Doctor Image */}
              <div className="relative h-64 bg-gradient-to-br from-[#008080]/20 to-[#10B981]/20 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758691462858-f1286e5daf40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxkb2N0b3IlMjBwYXRpZW50JTIwY29uc3VsdGF0aW9uJTIwaGVhbHRoY2FyZSUyMG1vZGVybnxlbnwxfHx8fDE3NzgyNDM5OTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt={doctor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#10B981] text-white text-sm font-semibold">
                  {t[language].available}
                </div>
              </div>

              {/* Doctor Info */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold mb-1">{doctor.name}</h3>
                  <p className="text-[#008080] font-semibold">{doctor.specialty}</p>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-[#F59E0B] fill-[#F59E0B]" />
                    <span className="font-bold">{doctor.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({doctor.reviews} {language === 'ar' ? 'تقييم' : 'reviews'})
                  </span>
                </div>

                {/* Location & Time */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {doctor.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-[#008080]" />
                    <span className="text-muted-foreground">{t[language].nextSlot}:</span>
                    <span className="font-semibold text-[#008080]">{doctor.nextSlot}</span>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                  {doctor.badges.map((badge, i) => (
                    <div
                      key={i}
                      className="px-3 py-1 rounded-full bg-[#008080]/10 text-[#008080] text-xs font-semibold"
                    >
                      {badge}
                    </div>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {language === 'ar' ? 'سعر الكشف' : 'Consultation'}
                    </p>
                    <p className="text-xl font-bold">{doctor.price}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#008080] to-[#10B981] text-white font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    {t[language].bookNow}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
