import React from "react";
import { ArrowRight, Star, Heart, Calendar, ShieldCheck, MapPin } from "lucide-react";
import { motion } from "motion/react";
import heroImg from "../assets/images/baby_massage_hero_1781362334391.jpg";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-gradient-to-b from-amber-50 to-orange-50/40">
      {/* Decorative Orbs */}
      <div className="absolute top-20 -left-20 w-72 h-72 rounded-full bg-rose-200/40 blur-3xl pointer-events-none" />
      <div className="absolute right-0 top-1/3 w-80 h-80 rounded-full bg-amber-200/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Description & Copy */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-rose-100/60 border border-rose-200/50 text-rose-700 text-xs font-semibold tracking-wide shadow-sm mx-auto lg:mx-0"
            >
              <Heart className="w-3.5 h-3.5 fill-rose-600 text-rose-500 animate-pulse" />
              <span>Бережный массаж с первых дней жизни малыша</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 tracking-tight leading-[1.1]"
              >
                Профессиональный{" "}
                <span className="bg-gradient-to-r from-rose-500 via-amber-500 to-rose-600 bg-clip-text text-transparent">
                  детский массаж
                </span>{" "}
                и ЛФК в Бишкеке
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-stone-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal"
              >
                Сертифицированный специалист{" "}
                <strong className="text-stone-800 font-semibold">Альбина Мусурупбекова</strong>. 
                Помогаю вашему малышу расти здоровым, крепким и счастливым. Укрепление мышц, исправление тонуса, ЛФК. С выездом на дом или в уютном кабинете.
              </motion.p>
            </div>

            {/* Quick Badges Grid */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0 text-left"
            >
              <div className="flex items-center space-x-2 bg-white/70 backdrop-blur-sm p-3 rounded-2xl border border-stone-100 shadow-sm">
                <div className="p-1.5 rounded-lg bg-orange-100 text-orange-600">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-800">Сертификация</h4>
                  <p className="text-[10px] text-stone-500">Медицинский подход</p>
                </div>
              </div>

              <div className="flex items-center space-x-2 bg-white/70 backdrop-blur-sm p-3 rounded-2xl border border-stone-100 shadow-sm">
                <div className="p-1.5 rounded-lg bg-amber-100 text-amber-600">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-800">Тунгуч 40</h4>
                  <p className="text-[10px] text-stone-500">Прием в кабинете</p>
                </div>
              </div>

              <div className="flex items-center space-x-2 bg-white/70 backdrop-blur-sm p-3 rounded-2xl border border-stone-100 shadow-sm col-span-2 sm:col-span-1">
                <div className="p-1.5 rounded-lg bg-rose-100 text-rose-600">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-800">На дом</h4>
                  <p className="text-[10px] text-stone-500">У вас дома</p>
                </div>
              </div>
            </motion.div>

            {/* CTA Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => scrollToSection("booking-wizard")}
                className="flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-bold shadow-lg shadow-rose-200 hover:shadow-xl hover:shadow-rose-200 hover:opacity-95 transition-all text-sm group"
              >
                <span>Подобрать курс массажа</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="https://wa.me/996507077708?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%90%D0%BB%D1%8C%D0%B1%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BF%D1%80%D0%BE%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BF%D0%BE%20%D0%B4%D0%B5%D1%82%D1%81%D0%BA%D0%BE%D0%BC%D1%83%20%D0%BC%D0%B0%D1%81%D1%81%D0%B0%D0%B6%D1%83."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl bg-white text-stone-700 font-bold border border-stone-200 hover:bg-stone-50 transition-colors text-sm"
              >
                <span>Консультация в WhatsApp</span>
              </a>
            </motion.div>

            {/* Testimonials snippet */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center justify-center lg:justify-start space-x-3 text-stone-500 text-xs"
            >
              <div className="flex -space-x-1">
                <span className="w-7 h-7 rounded-full bg-rose-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-rose-700">А</span>
                <span className="w-7 h-7 rounded-full bg-amber-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-amber-700">М</span>
                <span className="w-7 h-7 rounded-full bg-orange-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-orange-700">Н</span>
              </div>
              <div className="flex flex-col items-start">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-1.5 font-bold text-stone-800">4.9</span>
                </div>
                <span className="text-[10px]">Более 200+ счастливых малышей в мкр. Тунгуч и Бишкеке</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hero Image with frames */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative w-full aspect-square max-w-[400px] sm:max-w-[450px] mx-auto"
            >
              {/* Back decorative shapes */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-amber-200 to-rose-200 rotate-3 opacity-60 filter blur-[1px] pointer-events-none" />
              <div className="absolute inset-0 rounded-3xl bg-amber-100 -rotate-3 opacity-40 pointer-events-none" />

              {/* Main Image */}
              <div className="relative h-full w-full rounded-2xl overflow-hidden shadow-xl shadow-stone-200/80 border-4 border-white">
                <img
                  src={heroImg}
                  alt="Детский оздоровительный массаж в Бишкеке"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Float Widget 1 */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg border border-stone-100 flex items-center space-x-3 max-w-[210px]">
                <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-500">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-800">Индивидуально</h4>
                  <p className="text-[10px] text-stone-500">Учитываю характер и сон ребенка</p>
                </div>
              </div>

              {/* Float Widget 2 */}
              <div className="absolute -top-6 -right-6 bg-white p-3 rounded-2xl shadow-lg border border-stone-100 flex items-center space-x-2 max-w-[160px]">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500 text-xs font-extrabold">
                  +
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-800">ЛФК бесплатно</h4>
                  <p className="text-[10px] text-stone-500">В каждом сеансе</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
