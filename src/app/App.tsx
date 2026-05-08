import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  Stethoscope, Video, Home as HomeIcon, Wallet, FileText, Users,
  Clock, BarChart3, Calendar, Star, Check, Play, Download, Menu,
  X, Moon, Sun, Globe, Heart, Shield, Sparkles, ArrowRight,
  Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin,
  ChevronDown, Activity, Award, TrendingUp, User, Search, Filter,
  CheckCircle2
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustSection } from './components/TrustSection';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { DoctorDiscoverySection } from './components/DoctorDiscoverySection';
import { MobileAppSection } from './components/MobileAppSection';
import { ForDoctorsSection } from './components/ForDoctorsSection';
import { MedicalWalletSection } from './components/MedicalWalletSection';
import { TelemedicineSection } from './components/TelemedicineSection';
import { HomeVisitsSection } from './components/HomeVisitsSection';
import { FAQSection } from './components/FAQSection';
import { FinalCTASection } from './components/FinalCTASection';
import { Footer } from './components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [language, setLanguage] = useState<'en' | 'ar'>('en');

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    if (language === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
      document.documentElement.style.fontFamily = "'Almarai', sans-serif";
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = 'en';
      document.documentElement.style.fontFamily = "'Inter', sans-serif";
    }
  }, [language]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar
        isDark={isDark}
        setIsDark={setIsDark}
        language={language}
        setLanguage={setLanguage}
      />

      <main>
        <HeroSection language={language} />
        <TrustSection language={language} />
        <ProblemSolutionSection language={language} />
        <ServicesSection language={language} />
        <HowItWorksSection language={language} />
        <DoctorDiscoverySection language={language} />
        <MobileAppSection language={language} />
        <ForDoctorsSection language={language} />
        <MedicalWalletSection language={language} />
        <TelemedicineSection language={language} />
        <HomeVisitsSection language={language} />
        <FAQSection language={language} />
        <FinalCTASection language={language} />
      </main>

      <Footer language={language} />
    </div>
  );
}
