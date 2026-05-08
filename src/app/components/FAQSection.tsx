import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface FAQSectionProps {
  language: 'en' | 'ar';
}

export function FAQSection({ language }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const t = {
    en: {
      title: 'Frequently Asked Questions',
      subtitle: 'Everything you need to know about Kashfak',
      faqs: [
        {
          question: 'How do I book an appointment?',
          answer: 'Simply download the app, search for a doctor by specialty or location, select your preferred time slot, and confirm your booking. The entire process takes less than 60 seconds.'
        },
        {
          question: 'Are all doctors verified?',
          answer: 'Yes, all doctors on Kashfak are fully verified. We check their medical licenses, certifications, and professional credentials before they can join the platform.'
        },
        {
          question: 'Is online consultation secure?',
          answer: 'Absolutely. We use end-to-end encryption for all video consultations. Your medical data is protected with bank-level security and complies with international healthcare privacy standards.'
        },
        {
          question: 'Can I book appointments for my family?',
          answer: 'Yes! You can create profiles for your entire family and manage their appointments, prescriptions, and medical records all in one place.'
        },
        {
          question: 'How does the home visit service work?',
          answer: 'Select a doctor who offers home visits, choose your preferred time, and provide your address. The doctor will confirm the visit, and you can track their location in real-time as they travel to your home.'
        },
        {
          question: 'Is my medical data safe?',
          answer: 'Yes. Your medical records are encrypted and stored securely in our digital medical wallet. Only you and your authorized doctors can access your information.'
        }
      ]
    },
    ar: {
      title: 'الأسئلة الشائعة',
      subtitle: 'كل ما تحتاج معرفته عن كشفك',
      faqs: [
        {
          question: 'كيف أحجز موعد؟',
          answer: 'فقط حمّل التطبيق، ابحث عن طبيب حسب التخصص أو الموقع، اختر الوقت المفضل، وأكد حجزك. العملية بأكملها تأخذ أقل من 60 ثانية.'
        },
        {
          question: 'هل جميع الأطباء موثقين؟',
          answer: 'نعم، جميع الأطباء على كشفك موثقين بالكامل. نتحقق من تراخيصهم الطبية وشهاداتهم ومؤهلاتهم المهنية قبل أن يتمكنوا من الانضمام للمنصة.'
        },
        {
          question: 'هل الاستشارة أونلاين آمنة؟',
          answer: 'تماماً. نستخدم تشفير من طرف لطرف لجميع استشارات الفيديو. بياناتك الطبية محمية بأمان بمستوى البنوك وتتوافق مع معايير خصوصية الرعاية الصحية الدولية.'
        },
        {
          question: 'هل يمكنني حجز مواعيد لعائلتي؟',
          answer: 'نعم! يمكنك إنشاء ملفات لعائلتك بأكملها وإدارة مواعيدهم وروشتاتهم وسجلاتهم الطبية كلها في مكان واحد.'
        },
        {
          question: 'كيف تعمل خدمة الزيارة المنزلية؟',
          answer: 'اختر طبيباً يوفر زيارات منزلية، اختر الوقت المفضل، وقدم عنوانك. سيؤكد الطبيب الزيارة، ويمكنك تتبع موقعه في الوقت الفعلي أثناء توجهه لمنزلك.'
        },
        {
          question: 'هل بياناتي الطبية آمنة؟',
          answer: 'نعم. سجلاتك الطبية مشفرة ومخزنة بأمان في محفظتك الطبية الرقمية. فقط أنت والأطباء المصرح لهم يمكنهم الوصول لمعلوماتك.'
        }
      ]
    }
  };

  return (
    <section className="py-20 bg-secondary/5 dark:bg-secondary/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <p className="text-lg text-muted-foreground">
            {t[language].subtitle}
          </p>
        </motion.div>

        <div className="space-y-4">
          {t[language].faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-card rounded-2xl border border-border overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-secondary/5 transition-colors"
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-muted-foreground">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
