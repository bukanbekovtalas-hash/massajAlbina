import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Benefits from "./components/Benefits";
import Services from "./components/Services";
import InteractiveForm from "./components/InteractiveForm";
import FAQ from "./components/FAQ";
import ContactSection from "./components/ContactSection";
import { MessageSquare, Heart, ChevronUp, Clock, Phone, MapPin } from "lucide-react";
import { motion } from "motion/react";

export default function App() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div id="massage-app-root" className="min-h-screen bg-stone-50 select-none antialiased flex flex-col justify-between">
      
      {/* Navigation Header */}
      <Header />

      {/* Main Single Page Sections */}
      <main className="flex-grow">
        
        {/* Hero Area */}
        <Hero />

        {/* Section about the Specialist Albina */}
        <About />

        {/* Diagnostic list and why baby massage is crucial */}
        <Benefits />

        {/* Interactive service list & Cost Calculator */}
        <Services />

        {/* Course wizard / Parent Assistant questionnaire */}
        <InteractiveForm />

        {/* FAQ list */}
        <FAQ />

        {/* Feedback, Reviews, Map, Working Hours and Call CTA */}
        <ContactSection />

      </main>

      {/* -------------------- Footer -------------------- */}
      <footer className="bg-stone-900 text-stone-300 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-center md:text-left">
            
            {/* Logo/Name Column (4 cols) */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <div className="bg-rose-500 text-white p-2 rounded-full">
                  <Heart className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <span className="text-lg font-bold text-white block leading-tight font-display tracking-tight">
                    Детский Массаж
                  </span>
                  <span className="text-xs text-stone-400 block tracking-tight -mt-0.5">
                    Альбина Мусурупбекова
                  </span>
                </div>
              </div>
              <p className="text-xs text-stone-400 leading-relaxed font-normal max-w-sm">
                Профессиональный оздоровительный и лечебный детский массаж в Бишкеке. Личное участие, медицинский подход и искренняя любовь к каждому ребенку.
              </p>
            </div>

            {/* Quick Links Column (3 cols) */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Навигация по сайту
              </h4>
              <ul className="space-y-2 text-xs text-stone-400">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">О специалисте</a>
                </li>
                <li>
                  <a href="#benefits" className="hover:text-white transition-colors">Полезные эффекты</a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">Услуги и калькулятор</a>
                </li>
                <li>
                  <a href="#booking-wizard" className="hover:text-white transition-colors">Подбор курса занятий</a>
                </li>
                <li>
                  <a href="#contacts" className="hover:text-white transition-colors">Отзывы родителей</a>
                </li>
              </ul>
            </div>

            {/* Quick Details Column (5 cols) */}
            <div className="md:col-span-5 space-y-4 text-xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Контакты и расположение
              </h4>
              <div className="space-y-2.5 text-stone-400">
                <p className="flex items-center justify-center md:justify-start space-x-2">
                  <MapPin className="w-4 h-4 text-rose-500 mr-2 flex-shrink-0" />
                  <span>Кыргызстан, г. Бишкек, микрорайон Тунгуч, д. 40</span>
                </p>
                <p className="flex items-center justify-center md:justify-start space-x-2">
                  <Phone className="w-4 h-4 text-amber-500 mr-2 flex-shrink-0" />
                  <a href="tel:+996507077708" className="hover:text-white transition-colors font-bold text-stone-300">
                    +996 (507) 07-77-08
                  </a>
                </p>
                <p className="flex items-center justify-center md:justify-start space-x-2">
                  <Clock className="w-4 h-4 text-stone-500 mr-2 flex-shrink-0" />
                  <span>Понедельник — Суббота: 08:00 – 18:00 (по записи)</span>
                </p>
              </div>
            </div>

          </div>

          {/* Underfooter credit and copyrights */}
          <div className="mt-12 pt-8 border-t border-stone-850 flex flex-col sm:flex-row items-center justify-between gap-4 text-center text-[11px] text-stone-500">
            <div>
              © 2026 Детский массажист Альбина Мусурупбекова. Все права защищены.
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={scrollToTop}
                className="hover:text-white transition-colors flex items-center space-x-1 font-bold"
              >
                <span>Наверх</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Action WhatsApp button for Mobile/Sticky */}
      <a
        href="https://wa.me/996507077708?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%90%D0%BB%D1%8C%D0%B1%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%B4%D0%B5%D1%82%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BC%D0%B0%D1%81%D1%81%D0%B0%D0%B6."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 font-bold text-white p-3.5 rounded-full shadow-lg shadow-emerald-250 hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer animate-bounce"
        style={{ animationDuration: "3s" }}
        title="Записаться в WhatsApp"
      >
        <MessageSquare className="w-5 h-5 fill-white/10" />
      </a>

    </div>
  );
}
