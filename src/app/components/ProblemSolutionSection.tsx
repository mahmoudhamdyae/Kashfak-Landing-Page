import { motion } from 'motion/react';
import { X, Check, Clock, Users, FileText, Heart, Sparkles } from 'lucide-react';

interface ProblemSolutionSectionProps {
  language: 'en' | 'ar';
}

export function ProblemSolutionSection({ language }: ProblemSolutionSectionProps) {
  const t = {
    en: {
      title: 'Healthcare Made Simple',
      subtitle: 'We solve the problems that make healthcare frustrating',
      problems: [
        { icon: Clock, text: 'Hours of waiting in crowded clinics' },
        { icon: Users, text: 'Difficulty finding trusted doctors' },
        { icon: FileText, text: 'Lost prescriptions and medical records' },
        { icon: Heart, text: 'Complex booking processes' }
      ],
      solutions: [
        { icon: Check, text: 'Book appointments in under 60 seconds' },
        { icon: Check, text: 'Access 500+ verified doctors instantly' },
        { icon: Check, text: 'Digital medical wallet for all records' },
        { icon: Check, text: 'Simple, intuitive booking experience' }
      ]
    },
    ar: {
      title: 'الرعاية الصحية أصبحت بسيطة',
      subtitle: 'نحل المشاكل التي تجعل الرعاية الصحية محبطة',
      problems: [
        { icon: Clock, text: 'ساعات من الانتظار في العيادات المزدحمة' },
        { icon: Users, text: 'صعوبة إيجاد أطباء موثوقين' },
        { icon: FileText, text: 'فقدان الروشتات والسجلات الطبية' },
        { icon: Heart, text: 'عمليات حجز معقدة' }
      ],
      solutions: [
        { icon: Check, text: 'احجز موعد في أقل من 60 ثانية' },
        { icon: Check, text: 'الوصول لأكثر من 500 طبيب موثق فوراً' },
        { icon: Check, text: 'محفظة طبية رقمية لجميع السجلات' },
        { icon: Check, text: 'تجربة حجز بسيطة وسهلة' }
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t[language].title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t[language].subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {/* Problems */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-[#EF4444]/20 flex items-center justify-center">
                <X className="w-6 h-6 text-[#EF4444]" />
              </div>
              <h3 className="text-2xl font-bold">
                {language === 'ar' ? 'المشاكل' : 'Problems'}
              </h3>
            </div>

            {t[language].problems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-[#EF4444]/5 border border-[#EF4444]/20"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EF4444]/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <problem.icon className="w-5 h-5 text-[#EF4444]" />
                </div>
                <p className="text-lg pt-2">{problem.text}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Solutions */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-[#10B981]/20 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-[#10B981]" />
              </div>
              <h3 className="text-2xl font-bold">
                {language === 'ar' ? 'الحلول' : 'Solutions'}
              </h3>
            </div>

            {t[language].solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-[#10B981]/5 border border-[#10B981]/20"
              >
                <div className="w-10 h-10 rounded-lg bg-[#10B981]/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <solution.icon className="w-5 h-5 text-[#10B981]" />
                </div>
                <p className="text-lg pt-2">{solution.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
