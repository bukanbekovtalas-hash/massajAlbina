import React, { useState, useEffect } from "react";
import { Phone, Heart, Menu, X, MessageSquare, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-amber-50/90 backdrop-blur-md shadow-sm border-b border-rose-100/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="bg-gradient-to-tr from-rose-400 to-amber-400 p-2 rounded-full text-white shadow-md shadow-rose-200/50">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div>
              <span className="text-lg font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent tracking-tight block leading-tight">
                Детский Массаж
              </span>
              <span className="text-xs text-stone-600 block tracking-tight -mt-0.5 font-medium">
                Альбина Мусурупбекова
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-stone-700">
            <button
              onClick={() => scrollToSection("about")}
              className="hover:text-rose-500 transition-colors cursor-pointer"
            >
              О специалисте
            </button>
            <button
              onClick={() => scrollToSection("benefits")}
              className="hover:text-rose-500 transition-colors cursor-pointer"
            >
              Кому полезно
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="hover:text-rose-500 transition-colors cursor-pointer"
            >
              Услуги и цены
            </button>
            <button
              onClick={() => scrollToSection("booking-wizard")}
              className="hover:text-rose-500 transition-colors cursor-pointer"
            >
              Подбор курса
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="hover:text-rose-500 transition-colors cursor-pointer"
            >
              Вопросы
            </button>
            <button
              onClick={() => scrollToSection("contacts")}
              className="hover:text-rose-500 transition-colors cursor-pointer"
            >
              Контакты
            </button>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              href="https://wa.me/996507077708"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-sm font-semibold hover:bg-emerald-100 transition-all shadow-sm"
            >
              <MessageSquare className="w-4 h-4 fill-emerald-700/10" />
              <span>WhatsApp</span>
            </a>
            <a
              href="tel:+996507077708"
              className="flex items-center space-x-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 text-white text-sm font-semibold shadow-md shadow-rose-200 hover:opacity-95 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-4 h-4 animate-pulse" />
              <span>+996 (507) 07-77-08</span>
            </a>
          </div>

          {/* Small Device Call Actions */}
          <div className="flex items-center space-x-2 lg:hidden">
            <a
              href="tel:+996507077708"
              className="bg-rose-500 text-white p-2 rounded-full shadow hover:bg-rose-600 transition-colors md:hidden"
              title="Позвонить"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-stone-700 hover:text-stone-900 p-1.5 rounded-md focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-amber-50 border-b border-rose-100 overflow-hidden shadow-inner"
          >
            <div className="px-4 pt-3 pb-6 space-y-4 text-base font-semibold text-stone-800">
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left py-2 hover:text-rose-500 transition-colors border-b border-stone-200/40"
              >
                О специалисте
              </button>
              <button
                onClick={() => scrollToSection("benefits")}
                className="block w-full text-left py-2 hover:text-rose-500 transition-colors border-b border-stone-200/40"
              >
                Кому полезно
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left py-2 hover:text-rose-500 transition-colors border-b border-stone-200/40"
              >
                Услуги и цены
              </button>
              <button
                onClick={() => scrollToSection("booking-wizard")}
                className="block w-full text-left py-2 hover:text-rose-500 transition-colors border-b border-stone-200/40"
              >
                Подбор курса
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="block w-full text-left py-2 hover:text-rose-500 transition-colors border-b border-stone-200/40"
              >
                Вопросы
              </button>
              <button
                onClick={() => scrollToSection("contacts")}
                className="block w-full text-left py-2 hover:text-rose-500 transition-colors"
              >
                Контакты
              </button>

              <div className="pt-4 grid grid-cols-2 gap-3">
                <a
                  href="https://wa.me/996507077708"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 py-3 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors text-sm"
                >
                  <MessageSquare className="w-4 h-4 fill-emerald-700/10" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="tel:+996507077708"
                  className="flex items-center justify-center space-x-2 py-3 rounded-xl bg-rose-500 text-white shadow-md shadow-rose-200 hover:bg-rose-600 transition-colors text-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Позвонить</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
